<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill grammar-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 11l3 3L22 4"/>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
          </svg>
          <span>AI Proofreading</span>
        </div>
        <h1 class="tool-page-title">
          <span class="title-primary">Tamil Grammar and</span>
          <span class="title-gradient">Spell Checker</span>
        </h1>
        <p class="tool-page-subtitle">
          Check Tamil spelling and grammar in seconds. Fix ல, ழ, ள mix-ups, sandhi (புணர்ச்சி), and verb agreement errors with clear suggestions.
        </p>
      </div>
    </div>

    <div class="tool-page-body">
      <div class="grammar-card-shell">
        <ClaudeGrammarChecker @apply-correction="handleApplyCorrection" />
      </div>
    </div>

    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>Free Online Tamil Grammar &amp; Spell Checker</h2>
        <p>
          Writing accurate Tamil is challenging because similar-sounding letters (<strong>ல / ழ / ள</strong>, <strong>ன / ண / ந</strong>, <strong>ர / ற</strong>) and sandhi rules (<strong>புணர்ச்சி / ஒற்று மிகுதல்</strong>) can completely change a word's meaning. Paste your Tamil or Tanglish text into the box above and click check to get instant corrections with clear explanations.
        </p>
      </section>

      <section class="guide-block">
        <h2>What the Tamil Grammar Checker Catches</h2>
        <ul class="tips-list">
          <li><strong>ல, ழ, ள &amp; ன, ண, ந Spelling Mix-ups:</strong> Detects commonly confused retroflex and alveolar consonants based on sentence context (for example, <em>வழி</em> vs <em>வலி</em>, <em>பழம்</em> vs <em>பலம்</em>, <em>மணம்</em> vs <em>மனம்</em>).</li>
          <li><strong>Sandhi &amp; Vallinam Doubling (ஒற்று மிகுதல்):</strong> Fixes missing or extra hard consonants (<em>க், ச், த், ப்</em>) between joined words and case markers, such as <code>அந்த பக்கம்</code> → <code>அந்தப் பக்கம்</code>.</li>
          <li><strong>Verb Agreement (திணை, பால், எண், இடம்):</strong> Checks subject-verb agreement for singular/plural, human/non-human, gender, and tense endings so sentences read naturally.</li>
          <li><strong>Word Spacing &amp; Readability:</strong> Flags awkward compound splits, missing punctuation, and mixed Tanglish-Tamil phrasing before you publish or share.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Before &amp; After Examples</h2>
        <div class="examples-table-wrap">
          <table class="examples-table">
            <thead>
              <tr>
                <th>Issue Type</th>
                <th>Before (Incorrect)</th>
                <th>After (Corrected)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ல / ழ / ள Spelling</td>
                <td>நான் இன்று <strong>வலி</strong> தெரியாமல் நின்றேன்.</td>
                <td>நான் இன்று <strong>வழி</strong> தெரியாமல் நின்றேன்.</td>
              </tr>
              <tr>
                <td>Sandhi (ஒற்று மிகுதல்)</td>
                <td><strong>அந்த புத்தகம்</strong> மேசையில் உள்ளது.</td>
                <td><strong>அந்தப் புத்தகம்</strong> மேசையில் உள்ளது.</td>
              </tr>
              <tr>
                <td>ன / ண Spelling</td>
                <td>அவன் நல்ல <strong>மனது</strong> கொண்டவன் / மலரின் <strong>மனம்</strong>.</td>
                <td>மலரின் <strong>மணம்</strong> மிகவும் நன்றாக உள்ளது.</td>
              </tr>
              <tr>
                <td>Verb Agreement</td>
                <td>மாணவர்கள் பள்ளிக்கு <strong>சென்றான்</strong>.</td>
                <td>மாணவர்கள் பள்ளிக்குச் <strong>சென்றார்கள்</strong>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>Does the Tamil grammar checker fix ல, ழ, ள and ன, ண, ந mistakes?</h3>
            <p>
              Yes. It analyzes the surrounding sentence context to catch confused Tamil letters like ல/ழ/ள, ன/ண/ந, and ர/ற and suggests the right word.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does it check Tamil sandhi (புணர்ச்சி / ஒற்று மிகுதல்) rules?</h3>
            <p>
              Yes. It checks where hard consonants (க், ச், த், ப்) should be added or removed between words and explains each correction.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I paste Tanglish text into the grammar checker?</h3>
            <p>
              Yes. You can paste either Tamil Unicode text or Tanglish text, or convert Tanglish first using our <router-link to="/tanglish-to-tamil/">Tanglish to Tamil Converter</router-link>.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is the Tamil grammar and spell checker free?</h3>
            <p>
              Yes. You can check Tamil spelling and grammar online for free directly in your browser without installing any software.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I apply the corrected Tamil text directly to the editor?</h3>
            <p>
              Yes. Once the suggestions appear, you can copy the corrected Tamil text or apply it straight into the Usil AI editor.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import ClaudeGrammarChecker from '@/components/ClaudeGrammarChecker.vue'

const router = useRouter()

const handleApplyCorrection = (correctedText) => {
  if (correctedText) {
    sessionStorage.setItem('usil_imported_text', correctedText)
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

.grammar-badge {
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
}

.title-primary {
  color: var(--text-main);
  margin-right: 10px;
}

.title-gradient {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.tool-page-subtitle {
  color: var(--text-sub);
  font-size: 16px;
  line-height: 1.5;
  max-width: 720px;
  margin: 0;
}

.grammar-card-shell {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e2e8f0);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 12px 30px -10px rgba(15, 23, 42, 0.08);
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

.tips-list a,
.faq-item a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
}

.tips-list a:hover,
.faq-item a:hover {
  text-decoration: underline;
}

.tips-list code {
  background: #f1f5f9;
  color: #4338ca;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 13.5px;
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
  line-height: 1.6;
}

.examples-table th {
  background: #f8fafc;
  color: #0f172a;
  font-weight: 700;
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
