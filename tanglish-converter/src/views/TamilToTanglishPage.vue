<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill converter-badge">
          <span class="badge-icon">அ→A</span>
          <span>Tamil Romanization</span>
        </div>
        <h1 class="tool-page-title">Tamil to Tanglish Converter</h1>
        <p class="tool-page-subtitle">
          Paste Tamil text and get it in English letters (Tanglish). Free Tamil to Tanglish converter for captions, chats, and pronunciation.
        </p>
      </div>
    </div>

    <!-- Interactive Converter Tool at the Top -->
    <div class="tool-page-body">
      <div class="converter-card-shell">
        <div class="converter-toolbar">
          <div class="style-toggle-group" role="group" aria-label="Transliteration style">
            <button
              type="button"
              class="style-btn"
              :class="{ active: styleMode === 'simple' }"
              @click="setStyle('simple')"
            >
              Simple (vanakkam)
            </button>
            <button
              type="button"
              class="style-btn"
              :class="{ active: styleMode === 'iso15919' }"
              @click="setStyle('iso15919')"
            >
              ISO 15919 (vaṇakkam)
            </button>
          </div>

          <div class="sample-pills">
            <span class="sample-label">Try:</span>
            <button
              v-for="sample in samples"
              :key="sample.tamil"
              type="button"
              class="sample-btn"
              @click="loadSample(sample.tamil)"
            >
              {{ sample.label }}
            </button>
          </div>
        </div>

        <div class="converter-grid">
          <div class="pane-box">
            <div class="pane-header">
              <label for="tamil-input" class="pane-title">Tamil Script Input (தமிழ்)</label>
              <button
                v-if="tamilInput"
                type="button"
                class="text-action-btn"
                @click="clearAll"
              >
                Clear
              </button>
            </div>
            <textarea
              id="tamil-input"
              v-model="tamilInput"
              class="converter-textarea tamil-font"
              rows="8"
              placeholder="தமிழ் உரையை இங்கே ஒட்டவும் அல்லது தட்டச்சு செய்யவும்... (e.g. வணக்கம் தமிழ்நாடு)"
              @input="handleInput"
            ></textarea>
            <div class="pane-footer">
              <span>{{ tamilInput.length }} characters</span>
            </div>
          </div>

          <div class="pane-box output-pane">
            <div class="pane-header">
              <label for="tanglish-output" class="pane-title">
                {{ styleMode === 'iso15919' ? 'ISO 15919 Output' : 'Tanglish Output (English Letters)' }}
              </label>
              <div class="output-actions">
                <button
                  type="button"
                  class="action-pill-btn primary"
                  :disabled="!tanglishOutput"
                  @click="copyOutput"
                >
                  {{ copied ? 'Copied' : 'Copy' }}
                </button>
                <button
                  type="button"
                  class="action-pill-btn"
                  :disabled="!tanglishOutput"
                  @click="downloadTxt"
                >
                  Download .txt
                </button>
              </div>
            </div>
            <textarea
              id="tanglish-output"
              :value="tanglishOutput"
              readonly
              class="converter-textarea"
              rows="8"
              placeholder="Your Tanglish text will appear here automatically..."
            ></textarea>
            <div class="pane-footer">
              <span>{{ wordCount }} words</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Comprehensive SEO Guide & FAQ Below Tool -->
    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>How the Tamil to Tanglish Converter Works</h2>
        <p>
          Need to read Tamil script aloud, write Tamil song lyrics in English letters, or add phonetic captions to a video? Standard translation tools turn Tamil into English meanings instead of preserving the Tamil words themselves. Our free Tamil to Tanglish converter reads Tamil Unicode characters directly and converts them into readable English-letter phonetics (Tanglish) in real time.
        </p>
        <p>
          Simply paste any Tamil sentence, WhatsApp message, Thirukkural couplet, or film lyric into the left box. The converter handles all Tamil vowels, consonants, pulli (மெய்) clusters, and Grantha letters instantaneously in your browser. If you need to go the other way—typing English letters to get Tamil script—use our <router-link to="/tanglish-to-tamil/">Tanglish to Tamil Converter</router-link>.
        </p>
      </section>

      <section class="guide-block">
        <h2>Simple Tanglish vs. ISO 15919 Style</h2>
        <ul class="tips-list">
          <li>
            <strong>Simple (vanakkam style):</strong> Best for WhatsApp chats, YouTube/Instagram captions, lyrics, and everyday reading. It writes natural phonetic spellings like <code>vanakkam</code>, <code>thamizh</code>, <code>nandri</code>, and <code>santhosham</code> without special accent marks.
          </li>
          <li>
            <strong>ISO 15919 (vaṇakkam style):</strong> Best for academic papers, dictionaries, linguistic research, and exact 1-to-1 reversibility. It preserves every distinction—such as <code>ṇ</code> vs <code>ṉ</code> vs <code>n</code> and <code>ḷ</code> vs <code>ḻ</code> vs <code>l</code>—using standard diacritics.
          </li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Tamil to Tanglish Example Words</h2>
        <div class="examples-table-wrap">
          <table class="examples-table">
            <thead>
              <tr>
                <th>Tamil Script</th>
                <th>Simple Tanglish</th>
                <th>ISO 15919</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>வணக்கம்</td><td>vanakkam</td><td>vaṇakkam</td></tr>
              <tr><td>தமிழ்</td><td>thamizh</td><td>tamiḻ</td></tr>
              <tr><td>நன்றி</td><td>nandri</td><td>naṉṟi</td></tr>
              <tr><td>காலை</td><td>kaalai</td><td>kālai</td></tr>
              <tr><td>நாடு</td><td>naadu</td><td>nāṭu</td></tr>
              <tr><td>பழம்</td><td>pazham</td><td>paḻam</td></tr>
              <tr><td>மழை</td><td>mazhai</td><td>maḻai</td></tr>
              <tr><td>சந்தோஷம்</td><td>santhosham</td><td>cantōṣam</td></tr>
              <tr><td>பள்ளி</td><td>palli</td><td>paḷḷi</td></tr>
              <tr><td>தண்ணீர்</td><td>thanneer</td><td>taṇṇīr</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-block">
        <h2>Where Tamil to Tanglish Is Most Useful</h2>
        <ul class="tips-list">
          <li><strong>Captions &amp; Lyrics:</strong> Share Tamil song lyrics, movie dialogues, and Reels captions in English letters so everyone can read and sing along.</li>
          <li><strong>Learning Tamil Pronunciation:</strong> Help Tamil learners and diaspora readers sound out unfamiliar Tamil words syllable by syllable.</li>
          <li><strong>Chats &amp; Notes:</strong> Convert copied Tamil articles or messages into readable Tanglish for quick reference on devices without Tamil font support.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>What is the difference between Tamil to English translation and Tamil to Tanglish?</h3>
            <p>
              Translation changes the language to English meaning (for example, வணக்கம் → Hello). Tamil to Tanglish keeps the exact Tamil words and writes their pronunciation in English letters (வணக்கம் → vanakkam).
            </p>
          </div>
          <div class="faq-item">
            <h3>Which style should I choose: Simple or ISO 15919?</h3>
            <p>
              Choose Simple for casual chats, captions, lyrics, and easy reading. Choose ISO 15919 when you need exact scholarly Romanization that distinguishes ல/ள/ழ and ன/ண/ந with diacritics.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is the Tamil to Tanglish converter free?</h3>
            <p>
              Yes. You can paste and convert unlimited Tamil text into Tanglish or ISO 15919 for free directly in your browser.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I convert Tanglish back into Tamil script?</h3>
            <p>
              Yes. Use our <router-link to="/tanglish-to-tamil/">Tanglish to Tamil Converter</router-link> to type English letters and get pure Tamil Unicode script.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does it work on mobile phones?</h3>
            <p>
              Yes. The converter runs 100% in your browser on Android, iPhone, tablet, and desktop with instant copy and .txt download.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { tamilToTanglish } from '@/utils/tamilToTanglish'
import { trackEvent } from '@/utils/analytics'

const tamilInput = ref('வணக்கம்! தமிழ் மொழி இனிமையானது.')
const styleMode = ref('simple')
const copied = ref(false)
let trackedOnce = false

const samples = [
  { label: 'வணக்கம்', tamil: 'வணக்கம்! நலமாக இருக்கிறீர்களா?' },
  { label: 'திருக்குறள்', tamil: 'அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு.' },
  { label: 'வாழ்த்து', tamil: 'இனிய காலை வணக்கம், நன்றி!' }
]

const tanglishOutput = computed(() => tamilToTanglish(tamilInput.value, styleMode.value))

const wordCount = computed(() => {
  const trimmed = tanglishOutput.value.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
})

const handleInput = () => {
  if (!trackedOnce && tamilInput.value.trim()) {
    trackEvent('tool_used', { tool: 'tamil_to_tanglish' })
    trackedOnce = true
  }
}

const setStyle = (mode) => {
  styleMode.value = mode
  if (tamilInput.value.trim()) {
    trackEvent('tool_used', { tool: 'tamil_to_tanglish', style: mode })
  }
}

const loadSample = (text) => {
  tamilInput.value = text
  trackEvent('tool_used', { tool: 'tamil_to_tanglish' })
}

const clearAll = () => {
  tamilInput.value = ''
  copied.value = false
}

const copyOutput = async () => {
  if (!tanglishOutput.value) return
  try {
    await navigator.clipboard.writeText(tanglishOutput.value)
    copied.value = true
    trackEvent('copy_output', { tool: 'tamil_to_tanglish' })
    setTimeout(() => { copied.value = false }, 2000)
  } catch (err) {
    console.error('Copy failed:', err)
  }
}

const downloadTxt = () => {
  if (!tanglishOutput.value) return
  const blob = new Blob([tanglishOutput.value], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'tamil-to-tanglish.txt'
  a.click()
  URL.revokeObjectURL(url)
  trackEvent('download', { tool: 'tamil_to_tanglish', format: 'txt' })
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

.converter-badge {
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

.converter-card-shell {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e2e8f0);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.08);
}

.converter-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.style-toggle-group {
  display: inline-flex;
  background: #f1f5f9;
  padding: 4px;
  border-radius: 12px;
  gap: 4px;
}

.style-btn {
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

.style-btn.active {
  background: #ffffff;
  color: #4338ca;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.1);
}

.sample-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.sample-label {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
}

.sample-btn {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s;
}

.sample-btn:hover {
  border-color: #6366f1;
  color: #4338ca;
}

.converter-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.pane-box {
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #f8fafc;
  overflow: hidden;
}

.output-pane {
  background: #ffffff;
}

.pane-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
  background: #ffffff;
}

.pane-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #334155;
}

.output-actions {
  display: flex;
  gap: 8px;
}

.action-pill-btn {
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #334155;
  padding: 5px 12px;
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

.action-pill-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.text-action-btn {
  background: none;
  border: none;
  color: #64748b;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.text-action-btn:hover {
  color: #ef4444;
}

.converter-textarea {
  width: 100%;
  border: none;
  outline: none;
  resize: vertical;
  padding: 16px;
  font-size: 16px;
  line-height: 1.7;
  color: #0f172a;
  background: transparent;
  box-sizing: border-box;
  font-family: inherit;
}

.tamil-font {
  font-family: 'Noto Sans Tamil', sans-serif;
}

.pane-footer {
  padding: 8px 16px;
  font-size: 12px;
  color: #64748b;
  border-top: 1px solid #f1f5f9;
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

.guide-block a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
}

.guide-block a:hover {
  text-decoration: underline;
}

.examples-table-wrap {
  overflow-x: auto;
  margin-top: 12px;
}

.examples-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
  text-align: left;
}

.examples-table th,
.examples-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #e2e8f0;
  color: #334155;
}

.examples-table th {
  background: #f8fafc;
  color: #0f172a;
  font-weight: 700;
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
  .converter-grid {
    grid-template-columns: 1fr;
  }
  .seo-guide-section {
    padding: 24px 18px;
  }
}
</style>
