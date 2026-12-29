<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill keyboard-badge">
          <span>Tamil Keyboard Suite</span>
        </div>
        <h1 class="tool-page-title">Tamil Typewriter Keyboard Online</h1>
        <p class="tool-page-subtitle">
          Type Tamil online with the Tamil typewriter, Tamil99, Bamini, or phonetic layout. On-screen keyboard, no install. Free.
        </p>
      </div>
    </div>

    <!-- Interactive Typewriter Keyboard & Editor -->
    <div class="tool-page-body">
      <div class="keyboard-card-shell">
        <!-- Layout Switcher & Actions -->
        <div class="keyboard-toolbar">
          <div class="layout-tabs" role="tablist" aria-label="Tamil keyboard layouts">
            <button
              v-for="layout in LAYOUT_OPTIONS"
              :key="layout.id"
              type="button"
              role="tab"
              :aria-selected="activeLayout === layout.id"
              class="layout-tab-btn"
              :class="{ active: activeLayout === layout.id }"
              @click="selectLayout(layout.id)"
            >
              {{ layout.label }}
            </button>
          </div>

          <div class="editor-actions">
            <button
              type="button"
              class="action-pill-btn"
              :class="{ 'mapping-paused': !mappingEnabled }"
              @click="mappingEnabled = !mappingEnabled"
              title="Temporarily type English letters without switching layouts"
            >
              {{ mappingEnabled ? 'Tamil Mapping: ON' : 'English Mode: ON' }}
            </button>
            <button
              type="button"
              class="action-pill-btn primary"
              :disabled="!outputText"
              @click="copyOutput"
            >
              {{ copied ? 'Copied' : 'Copy' }}
            </button>
            <button
              type="button"
              class="action-pill-btn"
              :disabled="!outputText"
              @click="downloadTxt"
            >
              Download .txt
            </button>
            <button
              type="button"
              class="action-pill-btn danger"
              :disabled="!outputText"
              @click="clearText"
            >
              Clear
            </button>
          </div>
        </div>

        <p class="layout-hint">
          <strong>{{ currentLayoutMeta.label }}:</strong> {{ currentLayoutMeta.shortDesc }} — type on your physical keyboard or click the keys below.
        </p>

        <!-- Textarea -->
        <div class="editor-box">
          <textarea
            ref="textareaRef"
            v-model="outputText"
            class="tamil-textarea"
            rows="6"
            placeholder="இங்கே தட்டச்சு செய்யவும்... (Start typing on your physical keyboard or click the on-screen keys below)"
            @keydown="handleKeydown"
          ></textarea>
          <div class="editor-stats">
            <span>{{ outputText.length }} characters</span>
            <span>{{ wordCount }} words</span>
          </div>
        </div>

        <!-- On-Screen Keyboard -->
        <div class="onscreen-keyboard" aria-label="On-screen Tamil keyboard">
          <div v-for="(row, rowIdx) in KEYBOARD_ROWS" :key="rowIdx" class="kb-row">
            <button
              v-if="rowIdx === 3"
              type="button"
              class="kb-key kb-wide"
              :class="{ active: shiftActive }"
              @click="shiftActive = !shiftActive"
            >
              <span class="kb-special">Shift</span>
            </button>

            <button
              v-for="rawKey in row"
              :key="rawKey"
              type="button"
              class="kb-key"
              :class="{ pressed: pressedKey === rawKey }"
              @mousedown.prevent="pressVirtualKey(rawKey)"
            >
              <span class="kb-tamil">{{ displayTamilCap(rawKey) }}</span>
              <span class="kb-latin">{{ displayLatinCap(rawKey) }}</span>
            </button>

            <button
              v-if="rowIdx === 0"
              type="button"
              class="kb-key kb-wide"
              @mousedown.prevent="handleVirtualBackspace"
            >
              <span class="kb-special">Backspace</span>
            </button>
          </div>

          <div class="kb-row kb-bottom-row">
            <button
              type="button"
              class="kb-key kb-wide"
              :class="{ active: shiftActive }"
              @click="shiftActive = !shiftActive"
            >
              <span class="kb-special">Shift</span>
            </button>
            <button
              type="button"
              class="kb-key kb-space"
              @mousedown.prevent="insertDirect(' ')"
            >
              <span class="kb-special">Space</span>
            </button>
            <button
              type="button"
              class="kb-key kb-wide"
              @mousedown.prevent="insertDirect('\n')"
            >
              <span class="kb-special">Enter</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- SEO Guide & FAQ -->
    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>Four Tamil Keyboard Layouts in One Online Tool</h2>
        <p>
          Different typists learn different Tamil keyboard standards. Government office staff and TNPSC/DOTE typewriting exam students use the <strong>Tamil New Typewriter</strong> layout, software and government portals use <strong>Tamil99</strong>, DTP designers and traditional publishers use <strong>Bamini</strong>, and everyday users prefer <strong>Phonetic</strong> typing. Usil AI puts all four layouts on a single interactive on-screen keyboard that also maps your physical keyboard automatically—no software installation required.
        </p>
      </section>

      <section class="guide-block">
        <h2>Supported Tamil Keyboard Layouts</h2>
        <ul class="tips-list">
          <li><strong>Typewriter (New):</strong> Matches the standard Tamil typewriter key positions used in government offices and typewriting exams. Visual pre-base vowel signs (<code>ெ</code>, <code>ே</code>, <code>ை</code>) typed before a consonant automatically reorder into clean Tamil Unicode.</li>
          <li><strong>Tamil99:</strong> Official Tamil Nadu Government standard. Type a consonant followed by a vowel key to attach the vowel sign automatically, or press <code>f</code> for the pulli (<code>்</code>).</li>
          <li><strong>Bamini:</strong> Familiar Bamini key positions outputting modern UTF-8 Tamil Unicode text so you can paste directly into WhatsApp, MS Word, or browsers without font issues.</li>
          <li><strong>Phonetic:</strong> Maps English letters directly to matching Tamil sounds for quick single-character typing. For full word-level Tanglish prediction, try our <router-link to="/tanglish-to-tamil/">Tanglish to Tamil Converter</router-link>.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>How to Use the Online Tamil Typewriter</h2>
        <ul class="tips-list">
          <li><strong>1. Choose Your Layout:</strong> Click <strong>Typewriter (New)</strong>, <strong>Tamil99</strong>, <strong>Bamini</strong>, or <strong>Phonetic</strong> at the top.</li>
          <li><strong>2. Type Anywhere:</strong> Click inside the text box and type with your physical keyboard, or tap the on-screen keys with your mouse or touch screen.</li>
          <li><strong>3. Copy or Download:</strong> Click <strong>Copy</strong> to paste into MS Word, Google Docs, email, or government portals, or click <strong>Download .txt</strong> to save your work.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>Do I need to install Bamini or Tamil99 software on my computer?</h3>
            <p>
              No. The keyboard runs 100% in your browser and outputs standard UTF-8 Tamil Unicode text, so you do not need to install Keyman, NHM Writer, or Bamini fonts.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does this support the Tamil New Typewriter layout for exam practice?</h3>
            <p>
              Yes. Select the Typewriter (New) tab to practice with the standard Tamil typewriter key layout and visual vowel-sign ordering.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I switch between Tamil and English while typing?</h3>
            <p>
              Yes. Click the Tamil Mapping toggle button above the text box at any time to pause Tamil mapping and type English characters directly.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is the Tamil text compatible with MS Word and WhatsApp?</h3>
            <p>
              Yes. All four layouts produce standard Tamil Unicode text that pastes cleanly into MS Word, Google Docs, WhatsApp, email, and websites.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is the Tamil typewriter keyboard free?</h3>
            <p>
              Yes. All four layouts, on-screen typing, copy, and .txt download are completely free with no sign-up required.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import {
  LAYOUT_OPTIONS,
  KEYBOARD_ROWS,
  toShiftedKey,
  getKeyOutput,
  applyTamilKey,
  applyBackspace
} from '@/utils/tamilKeyboardLayouts'
import { trackEvent } from '@/utils/analytics'

const activeLayout = ref('typewriter')
const outputText = ref('')
const shiftActive = ref(false)
const mappingEnabled = ref(true)
const pressedKey = ref('')
const copied = ref(false)
const textareaRef = ref(null)
let trackedOnce = false

const currentLayoutMeta = computed(() => {
  return LAYOUT_OPTIONS.find((l) => l.id === activeLayout.value) || LAYOUT_OPTIONS[0]
})

const wordCount = computed(() => {
  const trimmed = outputText.value.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
})

const displayTamilCap = (rawKey) => {
  return getKeyOutput(activeLayout.value, rawKey, shiftActive.value) || rawKey
}

const displayLatinCap = (rawKey) => {
  return shiftActive.value ? toShiftedKey(rawKey) : rawKey
}

const markUsed = () => {
  if (!trackedOnce && outputText.value.trim()) {
    trackEvent('tool_used', { tool: 'tamil_typewriter', layout: activeLayout.value })
    trackedOnce = true
  }
}

const selectLayout = (layoutId) => {
  activeLayout.value = layoutId
  trackEvent('tool_used', { tool: 'tamil_typewriter', layout: layoutId })
  textareaRef.value?.focus()
}

const setCursor = (pos) => {
  nextTick(() => {
    const el = textareaRef.value
    if (el) {
      el.focus()
      el.setSelectionRange(pos, pos)
    }
  })
}

const flashKey = (rawKey) => {
  pressedKey.value = rawKey.toLowerCase()
  setTimeout(() => {
    if (pressedKey.value === rawKey.toLowerCase()) pressedKey.value = ''
  }, 140)
}

const handleKeydown = (e) => {
  if (!mappingEnabled.value) return
  if (e.ctrlKey || e.metaKey || e.altKey) return

  const key = e.key
  if (key.length !== 1) return

  const el = textareaRef.value
  const start = el ? el.selectionStart : outputText.value.length
  const end = el ? el.selectionEnd : outputText.value.length

  const baseText = start !== end
    ? outputText.value.slice(0, start) + outputText.value.slice(end)
    : outputText.value

  const isShift = e.shiftKey || (key >= 'A' && key <= 'Z')
  const normalizedRaw = key.length === 1 && key >= 'A' && key <= 'Z' ? key.toLowerCase() : key

  const result = applyTamilKey(baseText, start, activeLayout.value, isShift ? key : normalizedRaw, isShift)
  if (result) {
    e.preventDefault()
    outputText.value = result.text
    setCursor(result.cursor)
    flashKey(normalizedRaw)
    markUsed()
  }
}

const pressVirtualKey = (rawKey) => {
  const el = textareaRef.value
  const start = el ? el.selectionStart : outputText.value.length
  const end = el ? el.selectionEnd : outputText.value.length
  const baseText = start !== end
    ? outputText.value.slice(0, start) + outputText.value.slice(end)
    : outputText.value

  const result = applyTamilKey(baseText, start, activeLayout.value, rawKey, shiftActive.value)
  if (result) {
    outputText.value = result.text
    setCursor(result.cursor)
    flashKey(rawKey)
    markUsed()
  }
}

const insertDirect = (ch) => {
  const el = textareaRef.value
  const start = el ? el.selectionStart : outputText.value.length
  const end = el ? el.selectionEnd : outputText.value.length
  outputText.value = outputText.value.slice(0, start) + ch + outputText.value.slice(end)
  setCursor(start + ch.length)
}

const handleVirtualBackspace = () => {
  const el = textareaRef.value
  const start = el ? el.selectionStart : outputText.value.length
  const end = el ? el.selectionEnd : outputText.value.length
  const res = applyBackspace(outputText.value, start, end)
  outputText.value = res.text
  setCursor(res.cursor)
}

const clearText = () => {
  outputText.value = ''
  copied.value = false
  textareaRef.value?.focus()
}

const copyOutput = async () => {
  if (!outputText.value) return
  try {
    await navigator.clipboard.writeText(outputText.value)
    copied.value = true
    trackEvent('copy_output', { tool: 'tamil_typewriter', layout: activeLayout.value })
    setTimeout(() => { copied.value = false }, 2000)
  } catch (err) {
    console.error('Copy failed:', err)
  }
}

const downloadTxt = () => {
  if (!outputText.value) return
  const blob = new Blob([outputText.value], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `tamil-${activeLayout.value}.txt`
  a.click()
  URL.revokeObjectURL(url)
  trackEvent('download', { tool: 'tamil_typewriter', format: 'txt' })
}
</script>

<style scoped>
.tool-page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 72px 24px;
}

.tool-page-header {
  margin-bottom: 28px;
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

.keyboard-badge {
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  color: #4338ca;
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
  line-height: 1.5;
  max-width: 720px;
  margin: 0;
}

.keyboard-card-shell {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e2e8f0);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.08);
}

.keyboard-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.layout-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  background: #f1f5f9;
  padding: 4px;
  border-radius: 12px;
  gap: 4px;
}

.layout-tab-btn {
  border: none;
  background: transparent;
  padding: 8px 14px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
}

.layout-tab-btn.active {
  background: #ffffff;
  color: #4338ca;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.1);
}

.editor-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.action-pill-btn {
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #334155;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.action-pill-btn.primary {
  background: #4f46e5;
  border-color: #4f46e5;
  color: #ffffff;
}

.action-pill-btn.mapping-paused {
  background: #fef3c7;
  border-color: #fcd34d;
  color: #92400e;
}

.action-pill-btn.danger:hover:not(:disabled) {
  color: #dc2626;
  border-color: #fecaca;
}

.action-pill-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.layout-hint {
  font-size: 13.5px;
  color: #475569;
  margin: 0 0 14px 0;
}

.editor-box {
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  background: #f8fafc;
  overflow: hidden;
  margin-bottom: 18px;
}

.tamil-textarea {
  width: 100%;
  border: none;
  outline: none;
  resize: vertical;
  padding: 16px;
  font-size: 18px;
  line-height: 1.75;
  color: #0f172a;
  background: #ffffff;
  box-sizing: border-box;
  font-family: 'Noto Sans Tamil', sans-serif;
}

.editor-stats {
  display: flex;
  justify-content: space-between;
  padding: 8px 16px;
  font-size: 12px;
  color: #64748b;
  border-top: 1px solid #e2e8f0;
}

.onscreen-keyboard {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  user-select: none;
}

.kb-row {
  display: flex;
  justify-content: center;
  gap: 6px;
  flex-wrap: nowrap;
}

.kb-key {
  position: relative;
  flex: 1;
  min-width: 40px;
  max-width: 68px;
  height: 52px;
  border: 1px solid #cbd5e1;
  border-bottom-width: 3px;
  border-radius: 9px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.08s, background 0.1s, border-color 0.1s;
  padding: 4px;
}

.kb-key:hover {
  background: #eef2ff;
  border-color: #818cf8;
}

.kb-key.pressed,
.kb-key:active {
  transform: translateY(1px);
  background: #4f46e5;
  border-color: #4338ca;
}

.kb-key.pressed .kb-tamil,
.kb-key.pressed .kb-latin,
.kb-key:active .kb-tamil,
.kb-key:active .kb-latin {
  color: #ffffff;
}

.kb-key.active {
  background: #4f46e5;
  border-color: #4338ca;
  color: #ffffff;
}

.kb-key.active .kb-special {
  color: #ffffff;
}

.kb-tamil {
  font-family: 'Noto Sans Tamil', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.1;
}

.kb-latin {
  font-size: 10.5px;
  font-weight: 600;
  color: #64748b;
  margin-top: 2px;
}

.kb-wide {
  max-width: 110px;
  flex: 1.6;
  background: #e2e8f0;
}

.kb-space {
  max-width: 340px;
  flex: 5;
}

.kb-special {
  font-size: 12.5px;
  font-weight: 700;
  color: #334155;
}

.seo-guide-section {
  margin-top: 48px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 36px 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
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

.guide-block a,
.tips-list a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
}

.guide-block a:hover,
.tips-list a:hover {
  text-decoration: underline;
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

.tips-list code {
  background: #f1f5f9;
  color: #4338ca;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 13.5px;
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
  .onscreen-keyboard {
    padding: 8px;
    overflow-x: auto;
  }
  .kb-key {
    min-width: 28px;
    height: 44px;
  }
  .kb-tamil {
    font-size: 13px;
  }
  .seo-guide-section {
    padding: 24px 18px;
  }
}
</style>
