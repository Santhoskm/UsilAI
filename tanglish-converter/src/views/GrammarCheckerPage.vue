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
          <span class="title-primary">Tamil Grammar &amp;</span>
          <span class="title-gradient">Spell Checker</span>
        </h1>
        <p class="tool-page-subtitle">
          Check Tamil spelling, sandhi (புணர்ச்சி), and sentence grammar with AI-powered corrections and clear explanations.
        </p>
      </div>
    </div>

    <div class="tool-page-body">
      <div class="grammar-card-shell">
        <ClaudeGrammarChecker @apply-correction="handleApplyCorrection" />
      </div>
    </div>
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

.grammar-badge {
  background: #fef3c7;
  border: 1px solid #fde68a;
  color: #b45309;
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
  background: linear-gradient(135deg, #f59e0b, #ef4444);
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

@media (max-width: 768px) {
  .tool-page-title {
    font-size: 28px;
  }
}
</style>
