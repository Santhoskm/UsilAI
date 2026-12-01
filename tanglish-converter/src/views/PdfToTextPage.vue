<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill pdf-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="8" y1="13" x2="16" y2="13"/>
            <line x1="8" y1="17" x2="13" y2="17"/>
          </svg>
          <span>PDF &amp; Document OCR</span>
        </div>
        <h1 class="tool-page-title">
          <span class="title-primary">Tamil PDF</span>
          <span class="title-gradient">to Text</span>
        </h1>
        <p class="tool-page-subtitle">
          Extract editable Unicode Tamil text from scanned PDF pages, book screenshots, and printed documents using AI Vision &amp; Tamil OCR.
        </p>
      </div>
    </div>

    <div class="tool-page-body">
      <OCRTamilUploader @text-extracted="handleOCRText" />
    </div>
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
  padding: 36px 24px 60px 24px;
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

.pdf-badge {
  background: #e0e7ff;
  border: 1px solid #c7d2fe;
  color: #3730a3;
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
  background: linear-gradient(135deg, #4f46e5, #0ea5e9);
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

@media (max-width: 768px) {
  .tool-page-title {
    font-size: 28px;
  }
}
</style>
