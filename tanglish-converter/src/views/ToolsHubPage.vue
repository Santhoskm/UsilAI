<template>
  <div class="hub-page-container">
    <div class="hub-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="hub-badge">✦ Complete Tamil AI Suite</div>
      <h1 class="hub-title">All Tamil AI Tools</h1>
      <p class="hub-subtitle">
        Explore every Usil AI tool for Tanglish typing, Tamil OCR, PDF text extraction, speech-to-text, voice typing, subtitles, grammar checking, and cloud documents.
      </p>
    </div>

    <div class="tools-grid">
      <router-link v-for="tool in tools" :key="tool.to" :to="tool.to" class="hub-tool-card">
        <div class="hub-card-icon" :style="{ background: tool.bg, color: tool.color }">
          {{ tool.icon }}
        </div>
        <div class="hub-card-body">
          <h2 class="hub-card-title">{{ tool.title }}</h2>
          <p class="hub-card-desc">{{ tool.description }}</p>
          <span class="hub-card-cta">Open Tool →</span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
const tools = [
  {
    to: '/tanglish-to-tamil',
    icon: 'அA',
    title: 'Tanglish to Tamil Converter',
    description: 'Type naturally in English phonetics and convert into accurate Tamil Unicode script in real time.',
    bg: '#eef2ff',
    color: '#4338ca'
  },
  {
    to: '/tamil-ocr',
    icon: '📷',
    title: 'Tamil OCR – Image to Text',
    description: 'Extract printed Tamil text from photos, book pages, and newspaper clippings with AI Vision & Tesseract.',
    bg: '#f3e8ff',
    color: '#7e22ce'
  },
  {
    to: '/tamil-pdf-to-text',
    icon: '📑',
    title: 'Tamil PDF to Text',
    description: 'Convert scanned Tamil PDF pages and document screenshots into editable Unicode Tamil text.',
    bg: '#e0e7ff',
    color: '#3730a3'
  },
  {
    to: '/tamil-audio-to-text',
    icon: '🎙️',
    title: 'Tamil Audio to Text',
    description: 'Transcribe Tamil audio recordings and speech into accurate Tamil text with English translation.',
    bg: '#d1fae5',
    color: '#065f46'
  },
  {
    to: '/tamil-voice-typing',
    icon: '🎤',
    title: 'Tamil Voice Typing',
    description: 'Dictate Tamil live using your microphone for fast, hands-free Tamil typing in any browser.',
    bg: '#ecfdf5',
    color: '#047857'
  },
  {
    to: '/tamil-subtitle-generator',
    icon: '🎬',
    title: 'Tamil Subtitle Generator',
    description: 'Create, sync, and export professional Tamil video subtitles in SRT and VTT formats.',
    bg: '#fce7f3',
    color: '#be185d'
  },
  {
    to: '/tamil-grammar-checker',
    icon: '✨',
    title: 'Tamil Grammar & Spell Checker',
    description: 'Fix Tamil spelling, sandhi rules, and sentence grammar with AI-assisted proofreading.',
    bg: '#fef3c7',
    color: '#b45309'
  },
  {
    to: '/tamil-documents',
    icon: '📄',
    title: 'Tamil Documents',
    description: 'Write, format, save, and export multi-file Tamil documents in your cloud workspace.',
    bg: '#e0f2fe',
    color: '#0369a1'
  }
]
</script>

<style scoped>
.hub-page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 72px;
}

.hub-header {
  margin-bottom: 36px;
}

.back-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--toolbar-btn-bg, #ffffff);
  border: 1px solid var(--toolbar-border, #e2e8f0);
  color: var(--text-sub, #475569);
  padding: 8px 16px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  transition: all 0.2s;
  margin-bottom: 20px;
}

.back-pill-btn:hover {
  color: var(--text-main, #0f172a);
  background: var(--toolbar-btn-hover, #f1f5f9);
}

.hub-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  color: #4338ca;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 12px;
}

.hub-title {
  font-size: 40px;
  font-weight: 800;
  color: var(--text-main, #0f172a);
  margin: 0 0 10px 0;
  letter-spacing: -0.02em;
}

.hub-subtitle {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-sub, #475569);
  max-width: 720px;
  margin: 0;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.hub-tool-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 22px;
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e2e8f0);
  border-radius: 18px;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
}

.hub-tool-card:hover {
  transform: translateY(-3px);
  border-color: #a5b4fc;
  box-shadow: 0 12px 24px rgba(79, 70, 229, 0.1);
}

.hub-card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
}

.hub-card-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main, #0f172a);
  margin: 0 0 8px 0;
}

.hub-card-desc {
  font-size: 14px;
  line-height: 1.55;
  color: var(--text-sub, #475569);
  margin: 0 0 14px 0;
}

.hub-card-cta {
  font-size: 13.5px;
  font-weight: 700;
  color: #4f46e5;
}
</style>
