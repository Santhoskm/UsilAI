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
        <h1 class="tool-page-title">
          <span class="title-primary">OCR Text</span>
          <span class="title-gradient">Extraction</span>
        </h1>
        <p class="tool-page-subtitle">
          Extract Tamil and multilingual text from images, documents, newspaper clippings, and book pages with high-fidelity Claude AI Vision.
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

.back-arrow {
  font-size: 15px;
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
}

.title-primary {
  color: var(--text-main);
  margin-right: 10px;
}

.title-gradient {
  background: linear-gradient(135deg, #818cf8, #c084fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.tool-page-subtitle {
  font-size: 15.5px;
  color: var(--text-sub);
  margin: 0;
  max-width: 650px;
  line-height: 1.5;
}

.tool-page-body {
  width: 100%;
}

@media (max-width: 768px) {
  .tool-page-container {
    padding: 16px 14px 40px 14px;
  }
  .tool-page-title {
    font-size: 28px;
  }
  .tool-page-subtitle {
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .tool-page-container {
    padding: 12px 10px 32px 10px;
  }
  .tool-page-title {
    font-size: 24px;
  }
  .back-pill-btn {
    padding: 6px 12px;
    font-size: 12.5px;
    margin-bottom: 14px;
  }
}
</style>