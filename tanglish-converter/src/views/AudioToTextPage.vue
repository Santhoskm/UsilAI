<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill audio-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="22"/>
          </svg>
          <span>Speech Recognition</span>
        </div>
        <h1 class="tool-page-title">Tamil Audio to Text</h1>
        <p class="tool-page-subtitle">
          Upload a Tamil recording or speak live to get accurate Tamil Unicode text. Free Tamil speech to text for interviews, classes, voice notes, and YouTube videos—with mixed Tamil-English support.
        </p>
      </div>
    </div>

    <!-- Upload / Record Box on Top -->
    <div class="tool-page-body">
      <TamilAudioToText @text-extracted="handleAudioText" />
    </div>

    <!-- Comprehensive SEO Guide & FAQ Below Tool -->
    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>Convert Spoken Tamil Audio into Editable Text</h2>
        <p>
          Whether you are a journalist transcribing an interview, a student turning recorded college lectures into study notes, or a YouTube creator converting voiceovers into Tamil captions, manual transcription takes hours. Usil AI's Tamil Audio to Text tool listens to Tamil speech and converts it directly into clean UTF-8 Tamil Unicode text—ready to copy, edit, translate into English, or export into your document editor.
        </p>
        <p>
          You can start transcribing immediately using either <strong>Live Microphone</strong> mode for real-time Tamil dictation or <strong>Audio File Upload</strong> for pre-recorded voice notes and audio clips.
        </p>
      </section>

      <section class="guide-block">
        <h2>Supported Audio File Types &amp; Daily Length Limits</h2>
        <ul class="tips-list">
          <li><strong>Supported Formats:</strong> Upload <code>MP3</code>, <code>WAV</code>, <code>M4A</code>, <code>OGG</code>, <code>WEBM</code>, and <code>AAC</code> audio files directly from your phone, laptop, or voice recorder.</li>
          <li><strong>Free Trial Without Login:</strong> Try up to <strong>2 minutes (120 seconds)</strong> of Tamil audio transcription or live voice recording every day with no sign-up required.</li>
          <li><strong>Signed-In Daily Allowance:</strong> Sign in with Google for free to unlock up to <strong>30 minutes</strong> of daily audio transcription.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Tips for High Tamil Speech-to-Text Accuracy</h2>
        <p>
          Speech recognition accuracy depends heavily on audio clarity. Follow these simple steps to get cleaner Tamil transcripts with fewer edits:
        </p>
        <ul class="tips-list">
          <li><strong>Use Clear, Close-Mic Audio:</strong> Record in a quiet room and keep the microphone 15–25 cm from the speaker to minimize echo and fan noise.</li>
          <li><strong>One Speaker at a Time:</strong> Avoid overlapping voices or group crosstalk during interviews and meetings so the Tamil speech engine can track each sentence cleanly.</li>
          <li><strong>Moderate Speaking Pace:</strong> Speaking clearly at a natural pace helps distinguish similar Tamil endings and retroflex sounds like ழ, ள, and ண.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Mixed Tamil-English Speech &amp; Instant Translation</h2>
        <p>
          Everyday spoken Tamil naturally mixes English words—from technical terms and place names to college subjects and business phrases. Usil AI handles mixed Tamil-English speech cleanly and also includes an optional <strong>English Translation</strong> output box, letting you generate both the Tamil transcript and an English summary from a single recording.
        </p>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>Can I try Tamil audio to text without creating an account?</h3>
            <p>
              Yes. You can record or transcribe up to 2 minutes of Tamil audio every day without logging in. Sign in with Google for free to unlock 30 minutes per day.
            </p>
          </div>
          <div class="faq-item">
            <h3>Which audio file formats are supported?</h3>
            <p>
              Usil AI supports MP3, WAV, M4A, OGG, WEBM, and AAC audio files, as well as live microphone recording in Chrome and modern browsers.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does it work for mixed Tamil and English (Tanglish) speech?</h3>
            <p>
              Yes. Natural Tamil speech that includes common English words, names, and technical terms is supported, and you can also generate an English translation alongside the Tamil text.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I edit or download the transcribed Tamil text?</h3>
            <p>
              Yes. You can edit the transcript directly on the page, copy it to your clipboard in one click, or click Open in Editor to format and export it as a document or PDF.
            </p>
          </div>
          <div class="faq-item">
            <h3>Does Tamil speech to text work on mobile phones?</h3>
            <p>
              Yes. You can upload WhatsApp voice notes or record directly from your Android or iPhone browser and copy the Tamil Unicode output immediately.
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

.audio-badge {
  background: #d1fae5;
  border: 1px solid #a7f3d0;
  color: #065f46;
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
  max-width: 740px;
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

.tips-list code {
  background: #f1f5f9;
  color: #065f46;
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
  .seo-guide-section {
    padding: 24px 18px;
  }
}
</style>
