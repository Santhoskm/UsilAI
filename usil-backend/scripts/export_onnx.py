import inspect
import os
import sys

if sys.stdout and hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if sys.stderr and hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

import numpy as np
import onnxruntime as ort
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model_dir = os.path.join(backend_dir, "reranker")
onnx_path = os.path.join(model_dir, "model_dynamic.onnx")
onnx_data_path = os.path.join(model_dir, "model_dynamic.onnx.data")

print(f"Loading model and tokenizer from {model_dir}...")
tokenizer = AutoTokenizer.from_pretrained(model_dir)
model = AutoModelForSequenceClassification.from_pretrained(model_dir)
model.eval()

# Remove any previous exported files so stale external data does not linger
for old_file in (onnx_path, onnx_data_path):
    if os.path.exists(old_file):
        os.remove(old_file)

print("Exporting to ONNX with true dynamic batch_size and sequence_length...")
dummy_input = tokenizer(
    ["tanglish 1", "tanglish 2", "tanglish 3"],
    ["tamil 1", "tamil 2", "tamil 3"],
    return_tensors="pt",
    max_length=32,
    padding="max_length",
    truncation=True,
)
input_ids = dummy_input["input_ids"]
attention_mask = dummy_input["attention_mask"]

export_kwargs = {
    "input_names": ["input_ids", "attention_mask"],
    "output_names": ["logits"],
    "dynamic_axes": {
        "input_ids": {0: "batch_size", 1: "sequence_length"},
        "attention_mask": {0: "batch_size", 1: "sequence_length"},
        "logits": {0: "batch_size"},
    },
    "opset_version": 14,
    "do_constant_folding": True,
}

# On PyTorch >= 2.5, force legacy TorchScript exporter so dynamic_axes is respected
if "dynamo" in inspect.signature(torch.onnx.export).parameters:
    export_kwargs["dynamo"] = False

with torch.no_grad():
    torch.onnx.export(
        model,
        (input_ids, attention_mask),
        onnx_path,
        **export_kwargs,
    )

print(f"Exported successfully to {onnx_path}")

# Verify dynamic batch sizes and numerical parity against PyTorch
print("Verifying ONNX model shapes and numerical parity...")
sess = ort.InferenceSession(onnx_path)
print("  Inputs: ", [(i.name, i.shape, i.type) for i in sess.get_inputs()])
print("  Outputs:", [(o.name, o.shape, o.type) for o in sess.get_outputs()])

for batch_size in (1, 2, 4, 6):
    for seq_len in (32, 64):
        enc_np = tokenizer(
            ["naan padikka pogiren"] * batch_size,
            ["நான் படிக்க போகிறேன்"] * batch_size,
            max_length=seq_len,
            padding="max_length",
            truncation=True,
            return_tensors="np",
        )
        ort_logits = sess.run(
            None,
            {
                "input_ids": enc_np["input_ids"],
                "attention_mask": enc_np["attention_mask"],
            },
        )[0]
        assert ort_logits.shape == (batch_size, 2), f"Unexpected shape: {ort_logits.shape}"

        if batch_size == 4 and seq_len == 32:
            with torch.no_grad():
                pt_logits = model(
                    input_ids=torch.tensor(enc_np["input_ids"]),
                    attention_mask=torch.tensor(enc_np["attention_mask"]),
                ).logits.numpy()
            max_diff = float(np.max(np.abs(ort_logits - pt_logits)))
            print(f"  Parity check (batch=4, len=32): max_abs_diff={max_diff:.6f}")
            assert max_diff < 1e-4, f"Logit mismatch too large: {max_diff}"

print("All dynamic batch verification checks passed!")