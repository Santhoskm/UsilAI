<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill converter-badge">
          <span class="badge-icon">அA</span>
          <span>Phonetic Transliteration</span>
        </div>
        <h1 class="tool-page-title">Tanglish to Tamil Converter</h1>
        <p class="tool-page-subtitle">
          Type Tamil in English letters and get pure Tamil Unicode script as you type. Free online Tanglish and Thanglish typing with voice typing, smart suggestions, copy, and download.
        </p>
      </div>
    </div>

    <!-- Interactive Editor at the Top -->
    <div class="tool-page-body">
      <div class="editor-card-shell">
        <TanglishEditor :enableSidebar="false" />
      </div>
    </div>

    <!-- Comprehensive SEO Guide & FAQ Below Editor (700+ words) -->
    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>How the Tanglish to Tamil Converter Works</h2>
        <p>
          Typing Tamil using traditional keyboard layouts like Tamil99 or Inscript requires memorizing dozens of unfamiliar key positions. Our free online Tanglish to Tamil converter solves this by letting you type Tamil words phonetically using your regular English QWERTY keyboard. Simply write words the way you naturally pronounce them in English—often called Tanglish or Thanglish—and press the Space bar or any punctuation key.
        </p>
        <p>
          Behind the scenes, Usil AI combines a 63,000+ Tamil dictionary with contextual transformer reranking and dynamic Tamil word formation rules. Even if you type a compound word, plural noun, or colloquial spoken phrase, the engine predicts the most accurate Tamil Unicode spelling. If a word has multiple valid phonetic matches, you can click the word to pick an alternative suggestion in one tap.
        </p>
      </section>

      <section class="guide-block">
        <h2>10 Common Tanglish to Tamil Example Words</h2>
        <p>
          Here are 10 everyday examples showing how English phonetic typing converts directly into clean Tamil script:
        </p>
        <div class="examples-table-wrap">
          <table class="examples-table">
            <thead>
              <tr>
                <th>Tanglish (You Type)</th>
                <th>Tamil Output</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>vanakkam</td><td>வணக்கம்</td><td>Hello / Greetings</td></tr>
              <tr><td>tamil</td><td>தமிழ்</td><td>Tamil language</td></tr>
              <tr><td>nandri</td><td>நன்றி</td><td>Thank you</td></tr>
              <tr><td>kaalai</td><td>காலை</td><td>Morning</td></tr>
              <tr><td>naadu</td><td>நாடு</td><td>Country / Nation</td></tr>
              <tr><td>pazham</td><td>பழம்</td><td>Fruit</td></tr>
              <tr><td>mazhai</td><td>மழை</td><td>Rain</td></tr>
              <tr><td>amma</td><td>அம்மா</td><td>Mother</td></tr>
              <tr><td>vaazhga</td><td>வாழ்க</td><td>May it prosper / Long live</td></tr>
              <tr><td>santhosham</td><td>சந்தோஷம்</td><td>Happiness</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-block">
        <h2>Typing Tips for ல / ழ / ள and ன / ண / ந</h2>
        <p>
          Getting Tamil's three "L" sounds and three "N" sounds right is the secret to error-free Tamil typing. Use these simple phonetic shortcuts whenever you type in Tanglish:
        </p>
        <ul class="tips-list">
          <li>
            <strong>ல (la), ழ (zha), ள (La):</strong> Use lowercase <code>l</code> for normal <strong>ல</strong> (<em>kadal</em> → கடல்), use <code>zh</code> for the unique retroflex <strong>ழ</strong> (<em>thamizh</em> → தமிழ், <em>pazham</em> → பழம், <em>mazhai</em> → மழை), and use capital <code>L</code> or contextual double letters for hard <strong>ள</strong> (<em>paLLi</em> → பள்ளி, <em>veLLi</em> → வெள்ளி).
          </li>
          <li>
            <strong>ன (na), ண (Na), ந (na / nha):</strong> Use lowercase <code>n</code> at the middle or end of words for <strong>ன</strong> (<em>avan</em> → அவன், <em>manam</em> → மனம்). Use capital <code>N</code> for retroflex <strong>ண</strong> (<em>kaN</em> → கண், <em>vaNakkam</em> → வணக்கம்). At the start of words or in <code>ndh</code>/<code>nth</code> clusters, <code>n</code> naturally maps to <strong>ந</strong> (<em>nandri</em> → நன்றி, <em>naan</em> → நான்).
          </li>
          <li>
            <strong>Long Vowels:</strong> Double the vowel letter for long Tamil vowel sounds—such as <code>aa</code> for ஆ (<em>kaalai</em> → காலை), <code>ee</code> or <code>ii</code> for ஈ (<em>neer</em> → நீர்), and <code>oo</code> or <code>uu</code> for ஊ (<em>oor</em> → ஊர்).
          </li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Where You Can Paste Your Tamil Text</h2>
        <p>
          Every character generated by Usil AI is 100% standard <strong>UTF-8 Tamil Unicode</strong>—not a legacy font like Bamini or TAB. That means you can click <strong>Copy</strong> and paste your Tamil text anywhere without garbled symbols or missing fonts:
        </p>
        <ul class="tips-list">
          <li><strong>WhatsApp &amp; Telegram:</strong> Send clear Tamil messages, festival wishes, and group announcements from your phone or WhatsApp Web.</li>
          <li><strong>Microsoft Word &amp; Google Docs:</strong> Draft official letters, school assignments, Tamil essays, and printable PDF documents.</li>
          <li><strong>Facebook, Instagram &amp; YouTube:</strong> Write engaging Tamil captions, video titles, descriptions, and comments that render cleanly on every device.</li>
          <li><strong>Gmail &amp; Blogs:</strong> Compose Tamil emails, newsletters, and blog posts directly in your browser with zero software installation.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>How do I type Tamil using English letters?</h3>
            <p>
              Simply type Tamil words phonetically using English letters in the editor box above (for example, type <code>vanakkam</code> or <code>tamil</code>) and press the Space bar. Usil AI automatically converts your English letters into pure Tamil script as you type.
            </p>
          </div>
          <div class="faq-item">
            <h3>How do I type ழ (zha), ள and ல correctly?</h3>
            <p>
              Type <code>zh</code> for <strong>ழ</strong> (e.g., <code>mazhai</code> → மழை, <code>pazham</code> → பழம்), lowercase <code>l</code> for <strong>ல</strong> (e.g., <code>malar</code> → மலர்), and capital <code>L</code> for <strong>ள</strong> (e.g., <code>veLLam</code> → வெள்ளம்). You can also click any word to pick alternate suggestions.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I paste the Tamil text into WhatsApp or MS Word?</h3>
            <p>
              Yes. Usil AI outputs standard Tamil Unicode text, which works natively in WhatsApp, Microsoft Word, Google Docs, Facebook, Instagram, YouTube, Gmail, and all modern smartphones and computers.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is the Tanglish to Tamil converter free?</h3>
            <p>
              Yes, the Tanglish to Tamil converter is completely free to use online with no software download or registration required. You can type, voice-type, copy, and download your Tamil text right away.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does it work on mobile?</h3>
            <p>
              Yes. Usil AI works smoothly in Chrome, Safari, and other mobile browsers on both Android and iPhone, letting you type Tanglish, use voice typing, and copy Tamil text on any screen size.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I switch back to English while typing?</h3>
            <p>
              Yes. Use the <strong>தமிழ் / English</strong> toggle pill at the bottom of the editor (or press the keyboard shortcut) anytime to type English words without converting them, then switch right back to Tamil.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import TanglishEditor from '@/components/TanglishEditor.vue'
</script>

<style scoped>
.tool-page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 72px 24px;
}

.tool-page-header {
  margin-bottom: 24px;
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
  margin-bottom: 18px;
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
  line-height: 1.55;
  max-width: 760px;
  margin: 0;
}

.editor-card-shell {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e2e8f0);
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.08);
}

/* SEO Guide Below Editor */
.seo-guide-section {
  margin-top: 48px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 36px 40px;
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

.examples-table-wrap {
  overflow-x: auto;
  margin-top: 12px;
}

.examples-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
}

.examples-table th,
.examples-table td {
  text-align: left;
  padding: 11px 16px;
  border-bottom: 1px solid #e2e8f0;
}

.examples-table th {
  background: #f8fafc;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
}

.examples-table td {
  color: #1e293b;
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

.faq-item code {
  background: #f1f5f9;
  color: #4338ca;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 13.5px;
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
