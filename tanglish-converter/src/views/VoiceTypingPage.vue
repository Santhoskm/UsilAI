<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill voice-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="22"/>
          </svg>
          <span>Live Tamil Dictation</span>
        </div>
        <h1 class="tool-page-title">
          <span class="title-primary">Tamil Voice</span>
          <span class="title-gradient">Typing</span>
        </h1>
        <p class="tool-page-subtitle">
          Speak in Tamil and see it typed instantly. Free Tamil voice typing in your browser – copy to WhatsApp, Word, or email.
        </p>
      </div>
    </div>

    <div class="tool-page-body">
      <TamilAudioToText tool-name="voice" @text-extracted="handleAudioText" />
    </div>

    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>Speak in Tamil &amp; Type Hands-Free Online</h2>
        <p>
          Usil AI's Tamil Voice Typing lets you dictate messages, essays, emails, and social media posts simply by speaking into your microphone. Click the large microphone button above, allow microphone access, and watch your spoken Tamil turn into clean Tamil Unicode text in real time—no Tamil keyboard layout or app download required.
        </p>
      </section>

      <section class="guide-block">
        <h2>Browser Microphone Permissions &amp; Compatibility</h2>
        <ul class="tips-list">
          <li><strong>How to Allow Microphone Access:</strong> When you click the microphone button, your browser will ask for permission to use your mic. Click <strong>Allow</strong>. If you blocked it earlier, click the lock/tune icon in your browser address bar, set <strong>Microphone</strong> to <strong>Allow</strong>, and reload the page.</li>
          <li><strong>Works on Chrome &amp; Android:</strong> Live Tamil speech recognition works best in <strong>Google Chrome</strong> on desktop (Windows, Mac, Linux) and <strong>Chrome on Android</strong> phones, as well as Microsoft Edge.</li>
          <li><strong>Copy Anywhere:</strong> Once you finish speaking, click <strong>Copy</strong> to paste your Tamil text directly into WhatsApp, MS Word, Google Docs, Gmail, or Facebook.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Tips for Accurate Tamil Voice Typing</h2>
        <ul class="tips-list">
          <li><strong>Speak Clearly at a Natural Pace:</strong> Keep a steady speaking speed and pause briefly between sentences for cleaner phrasing.</li>
          <li><strong>Reduce Background Noise:</strong> Use a headset or sit in a quiet room so fans, traffic, or TV audio do not interfere with Tamil recognition.</li>
          <li><strong>Need to Transcribe a Recorded File?</strong> If you already have a voice note or MP3/WAV recording, use our <router-link to="/tamil-audio-to-text/">Tamil Audio to Text</router-link> tool, or polish your dictated text with the <router-link to="/tamil-grammar-checker/">Tamil Grammar Checker</router-link>.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>Does Tamil voice typing work on Android phones?</h3>
            <p>
              Yes. Open this page in Google Chrome on Android, tap the microphone button, allow mic permission, and speak in Tamil. You can copy the text straight into WhatsApp or any app.
            </p>
          </div>
          <div class="faq-item">
            <h3>Which browser works best for Tamil voice typing?</h3>
            <p>
              Google Chrome (desktop and Android) and Microsoft Edge provide the most reliable live Tamil (ta-IN) speech recognition in the browser.
            </p>
          </div>
          <div class="faq-item">
            <h3>What should I do if the microphone button says permission denied?</h3>
            <p>
              Click the site settings icon next to the URL in your browser's address bar, change Microphone permission from Block to Allow, and refresh the page.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is Tamil voice typing free to use?</h3>
            <p>
              Yes. Live Tamil voice typing in your browser is free to use with no software installation.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I copy the typed Tamil text to WhatsApp or MS Word?</h3>
            <p>
              Yes. The output is standard UTF-8 Tamil Unicode text, so you can copy and paste it into WhatsApp, MS Word, Google Docs, email, or social media.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import TamilAudioToText from '@/components/TamilAudioToText.vue'

const router = useRouter()

const handleAudioText = (text) => {
  if (text) {
    sessionStorage.setItem('usil_imported_text', text)
    router.push('/')
  }
}
</script>

<style scoped>
.tool-page-container {
  max-width: 1200px;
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

.voice-badge {
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #047857;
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
  background: linear-gradient(135deg, #10b981, #2563eb);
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

.tips-list a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
}

.tips-list a:hover {
  text-decoration: underline;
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
