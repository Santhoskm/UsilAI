<template>
  <div class="hub-page-container">
    <header class="hub-header">
      <div class="hub-eyebrow">Tamil AI Suite</div>
      <h1 class="hub-title">All Tamil AI Tools</h1>
      <p class="hub-subtitle">
        Explore every Usil AI tool for Tanglish typing, Tamil OCR, PDF text extraction, speech-to-text, voice typing, subtitles, grammar checking, and cloud documents.
      </p>
    </header>

    <div class="tools-grid">
      <router-link v-for="tool in tools" :key="tool.to" :to="tool.to" class="hub-tool-card">
        <div class="hub-card-top">
          <div class="hub-card-icon" :style="{ background: tool.bg, color: tool.color }">
            <!-- Tanglish -->
            <span v-if="tool.kind === 'tanglish'" class="aa-glyph">அA</span>

            <!-- OCR -->
            <svg v-else-if="tool.kind === 'ocr'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2"/>
              <rect x="8" y="8" width="8" height="8" rx="2"/>
            </svg>

            <!-- PDF -->
            <svg v-else-if="tool.kind === 'pdf'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="8" y1="13" x2="16" y2="13"/>
              <line x1="8" y1="17" x2="13" y2="17"/>
            </svg>

            <!-- Audio / Voice -->
            <svg v-else-if="tool.kind === 'audio' || tool.kind === 'voice'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
            </svg>

            <!-- Subtitles -->
            <svg v-else-if="tool.kind === 'subtitle'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <line x1="6" y1="15" x2="10" y2="15"/>
              <line x1="14" y1="15" x2="18" y2="15"/>
              <line x1="6" y1="11" x2="18" y2="11"/>
            </svg>

            <!-- Grammar -->
            <svg v-else-if="tool.kind === 'grammar'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>

            <!-- Documents -->
            <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
          <span class="hub-card-category">{{ tool.category }}</span>
        </div>

        <div class="hub-card-body">
          <h2 class="hub-card-title">{{ tool.title }}</h2>
          <p class="hub-card-desc">{{ tool.description }}</p>
        </div>

        <div class="hub-card-footer">
          <span class="hub-card-cta">Open Tool</span>
          <span class="hub-card-arrow">→</span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
const tools = [
  {
    to: '/tanglish-to-tamil/',
    kind: 'tanglish',
    category: 'Transliteration',
    title: 'Tanglish to Tamil Converter',
    description: 'Type naturally in English phonetics and convert into accurate Tamil Unicode script in real time.',
    bg: '#eef2ff',
    color: '#4338ca'
  },
  {
    to: '/tamil-to-tanglish/',
    kind: 'tanglish',
    category: 'Romanization',
    title: 'Tamil to Tanglish Converter',
    description: 'Paste Tamil script and get readable English letters (Tanglish) or ISO 15919 transliteration.',
    bg: '#eef2ff',
    color: '#4338ca'
  },
  {
    to: '/tamil-typewriter-keyboard/',
    kind: 'tanglish',
    category: 'Keyboard',
    title: 'Tamil Typewriter Keyboard',
    description: 'Type Tamil online using Tamil New Typewriter, Tamil99, Bamini, or Phonetic layouts with an on-screen keyboard.',
    bg: '#eef2ff',
    color: '#4338ca'
  },
  {
    to: '/tamil-ocr/',
    kind: 'ocr',
    category: 'Vision OCR',
    title: 'Tamil OCR – Image to Text',
    description: 'Extract printed Tamil text from photos, book pages, and newspaper clippings with AI Vision and Tesseract.',
    bg: '#f3e8ff',
    color: '#7e22ce'
  },
  {
    to: '/tamil-pdf-to-text/',
    kind: 'pdf',
    category: 'Document OCR',
    title: 'Tamil PDF to Text',
    description: 'Convert scanned Tamil PDF pages and document screenshots into editable Unicode Tamil text.',
    bg: '#e0e7ff',
    color: '#3730a3'
  },
  {
    to: '/tamil-audio-to-text/',
    kind: 'audio',
    category: 'Speech Recognition',
    title: 'Tamil Audio to Text',
    description: 'Transcribe Tamil audio recordings and speech into accurate Tamil text with English translation.',
    bg: '#d1fae5',
    color: '#065f46'
  },
  {
    to: '/tamil-voice-typing/',
    kind: 'voice',
    category: 'Dictation',
    title: 'Tamil Voice Typing',
    description: 'Dictate Tamil live using your microphone for fast, hands-free Tamil typing in any browser.',
    bg: '#ecfdf5',
    color: '#047857'
  },
  {
    to: '/tamil-subtitle-generator/',
    kind: 'subtitle',
    category: 'Video Subtitles',
    title: 'Tamil Subtitle Generator',
    description: 'Create, sync, and export professional Tamil video subtitles in SRT and VTT formats.',
    bg: '#fce7f3',
    color: '#be185d'
  },
  {
    to: '/tamil-grammar-checker/',
    kind: 'grammar',
    category: 'Proofreading',
    title: 'Tamil Grammar & Spell Checker',
    description: 'Fix Tamil spelling, sandhi rules, and sentence grammar with AI-assisted proofreading.',
    bg: '#fef3c7',
    color: '#b45309'
  },
  {
    to: '/tamil-documents/',
    kind: 'docs',
    category: 'Workspace',
    title: 'Tamil Documents',
    description: 'Write, format, save, and export multi-file Tamil documents in your cloud workspace.',
    bg: '#e0f2fe',
    color: '#0369a1'
  }
]
</script>

<style scoped>
.hub-page-container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 48px 24px 72px;
}

.hub-header {
  padding-bottom: 28px;
  margin-bottom: 32px;
  border-bottom: 1px solid #e2e8f0;
}

.hub-eyebrow {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #4f46e5;
  margin-bottom: 10px;
}

.hub-title {
  font-size: 38px;
  font-weight: 800;
  color: var(--text-main, #0f172a);
  margin: 0 0 10px 0;
  letter-spacing: -0.025em;
}

.hub-subtitle {
  font-size: 16px;
  line-height: 1.65;
  color: var(--text-sub, #475569);
  max-width: 720px;
  margin: 0;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 20px;
}

.hub-tool-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  background: var(--card-bg, #ffffff);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  text-decoration: none;
  color: inherit;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.hub-tool-card:hover {
  transform: translateY(-2px);
  border-color: #cbd5e1;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.06);
}

.hub-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.hub-card-icon {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.aa-glyph {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.hub-card-category {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
}

.hub-card-body {
  flex: 1;
}

.hub-card-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-main, #0f172a);
  margin: 0 0 8px 0;
}

.hub-card-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-sub, #475569);
  margin: 0;
}

.hub-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
  font-size: 13.5px;
  font-weight: 600;
  color: #4f46e5;
}

.hub-tool-card:hover .hub-card-arrow {
  transform: translateX(3px);
}

.hub-card-arrow {
  transition: transform 0.18s ease;
}

@media (max-width: 768px) {
  .hub-page-container {
    padding: 32px 16px 56px;
  }
  .hub-title {
    font-size: 28px;
  }
}
</style>
