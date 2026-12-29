<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill ocr-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2"/>
            <rect x="8" y="8" width="8" height="8" rx="2"/>
          </svg>
          <span>AI Vision OCR</span>
        </div>
        <h1 class="tool-page-title">Tamil OCR: Image to Text</h1>
        <p class="tool-page-subtitle">
          Extract Tamil text from photos, screenshots, newspaper clippings, and scanned pages in seconds. Free Tamil OCR online – copy the text or open it as a document.
        </p>
      </div>
    </div>

    <!-- Upload Box on Top -->
    <div class="tool-page-body">
      <OCRTamilUploader @text-extracted="handleOCRText" />
    </div>

    <!-- 600+ Words SEO Guide & FAQ Below Tool -->
    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>Convert Tamil Images to Editable Unicode Text</h2>
        <p>
          Whether you are a student digitizing study notes, a researcher quoting from an old Tamil book, or a DTP operator retyping printed circulars, retyping Tamil paragraphs by hand takes hours. Usil AI's free Tamil OCR (Optical Character Recognition) reads Tamil characters directly from your image and turns them into clean, editable UTF-8 Tamil Unicode text in seconds.
        </p>
        <p>
          You can try up to 3 image scans every day without creating an account, or sign in with Google for 30 free scans daily. Usil AI combines high-accuracy AI Vision OCR with a local Tesseract Tamil engine so mixed Tamil and English pages extract cleanly.
        </p>
      </section>

      <section class="guide-block">
        <h2>Supported File Formats</h2>
        <p>
          The Tamil image-to-text converter supports all common photo and screenshot formats up to 15 MB per image, and you can upload multiple images together:
        </p>
        <ul class="tips-list">
          <li><strong>JPG &amp; JPEG:</strong> Ideal for mobile camera photos of book pages, notice boards, and printed letters.</li>
          <li><strong>PNG:</strong> Best for crisp screenshots from WhatsApp, PDFs, websites, and presentations.</li>
          <li><strong>WEBP &amp; BMP:</strong> Supported directly with no need to convert your image format beforehand.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Tips for Clear Photos &amp; High Accuracy</h2>
        <p>
          Following a few simple camera habits dramatically improves Tamil character recognition—especially for compound letters (உயிர்மெய் எழுத்துக்கள்) and vowel markers like கொம்பு and துணைக்கால்:
        </p>
        <ul class="tips-list">
          <li><strong>Use Bright, Even Lighting:</strong> Avoid harsh flash glare or dark hand shadows falling across the Tamil lines.</li>
          <li><strong>Keep the Page Flat &amp; Straight:</strong> Hold your phone directly above the page rather than at an angle so lines stay horizontal.</li>
          <li><strong>Focus Sharp on the Text:</strong> Tap your phone screen to focus on the printed Tamil words before taking the photo so small dot marks (புள்ளி) remain crisp.</li>
          <li><strong>Crop Extra Borders:</strong> If a page has heavy background clutter, crop closely around the text area before uploading.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Handwritten vs. Printed Tamil Text</h2>
        <p>
          <strong>Printed Tamil text</strong>—including textbooks, Tamil newspapers, magazines, receipts, and typed office documents—achieves the highest accuracy because letter shapes are uniform and cleanly spaced. Both the AI Vision engine and Local Tesseract handle printed fonts reliably.
        </p>
        <p>
          <strong>Handwritten Tamil notes</strong> vary widely by handwriting style. Clear, neatly spaced block handwriting with distinct vowel strokes works best with the <strong>AI Vision (High Accuracy)</strong> mode selected, while rushed or overlapping cursive notes may need a quick review in the editor afterward.
        </p>
      </section>

      <section class="guide-block">
        <h2>How to Copy Extracted Tamil Text into MS Word or WhatsApp</h2>
        <p>
          Once extraction finishes, your Tamil text appears in an editable preview box. Click <strong>Copy Text</strong> to copy the standard Tamil Unicode text to your clipboard, then paste it directly into Microsoft Word, Google Docs, WhatsApp, or Gmail. You can also click <strong>Open in Tanglish Editor</strong> to format headings, fix spelling, or export as a printable PDF document.
        </p>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>Is Tamil OCR free to use without login?</h3>
            <p>
              Yes. You can scan up to 3 Tamil images every day without logging in. Sign in with Google anytime to unlock 30 free scans per day.
            </p>
          </div>
          <div class="faq-item">
            <h3>Which image formats does Usil AI Tamil OCR support?</h3>
            <p>
              You can upload JPG, JPEG, PNG, WEBP, and BMP images up to 15 MB each, including multiple images in one batch.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does it extract both Tamil and English from the same image?</h3>
            <p>
              Yes. Both AI Vision and our Tamil+English OCR engine recognize bilingual pages containing mixed Tamil and English words, numbers, and dates.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I paste the extracted Tamil text into MS Word?</h3>
            <p>
              Yes. Usil AI outputs standard UTF-8 Tamil Unicode text, so it pastes cleanly into Microsoft Word, Google Docs, WhatsApp, and any modern app without font issues.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can it read handwritten Tamil notes?</h3>
            <p>
              Neat, clearly written Tamil notes can be extracted using AI Vision mode, though printed Tamil books, newspapers, and PDFs always deliver the highest accuracy.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import OCRTamilUploader from '@/components/OCRTamilUploader.vue'

const router = useRouter()

const handleOCRText = (text) => {
  if (text) {
    sessionStorage.setItem('usil_imported_text', text)
    router.push('/')
  }
}
</script>

<style scoped>
.tool-page-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 36px 24px 72px 24px;
}

.tool-page-header {
  margin-bottom: 32px;
}

.back-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--toolbar-btn-bg);
  border: 1px solid var(--toolbar-border);
  color: var(--text-sub);
  padding: 8px 16px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  transition: all 0.2s;
  margin-bottom: 20px;
}

.back-pill-btn:hover {
  color: var(--text-main);
  background: var(--toolbar-btn-hover);
  transform: translateX(-2px);
}

.tool-header-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tool-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.ocr-badge {
  background: #f3e8ff;
  border: 1px solid #e9d5ff;
  color: #7e22ce;
}

.tool-page-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0;
  color: var(--text-main, #0f172a);
}

.tool-page-subtitle {
  color: var(--text-sub);
  font-size: 16px;
  line-height: 1.55;
  max-width: 720px;
  margin: 0;
}

.seo-guide-section {
  margin-top: 48px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.guide-block h2 {
  font-size: 24px;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 12px 0;
  letter-spacing: -0.015em;
}

.guide-block p {
  font-size: 15.5px;
  line-height: 1.75;
  color: #475569;
  margin: 0 0 12px 0;
}

.tips-list {
  margin: 8px 0 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: #475569;
  font-size: 15.5px;
  line-height: 1.7;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 12px;
}

.faq-item {
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.faq-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.faq-item h3 {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 6px 0;
}

.faq-item p {
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
}

@media (max-width: 768px) {
  .tool-page-title {
    font-size: 28px;
  }
  .seo-guide-section {
    padding: 24px 18px;
  }
}
</style>
