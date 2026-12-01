<template>
  <div id="app" class="light-mode">
    <NavBar v-if="!route.meta.hideNavBar" />
    <main class="app-main-content">
      <router-view />
    </main>
    <footer v-if="!route.meta.hideNavBar" class="site-seo-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <router-link to="/" class="footer-logo-link">Usil AI</router-link>
          <p class="footer-tagline">Write naturally. Create in Tamil.</p>
        </div>
        <div class="footer-links-group">
          <div class="footer-col">
            <h4 class="footer-col-title">Tamil Tools</h4>
            <router-link to="/tanglish-to-tamil">Tanglish to Tamil</router-link>
            <router-link to="/tamil-ocr">Tamil OCR</router-link>
            <router-link to="/tamil-pdf-to-text">Tamil PDF to Text</router-link>
            <router-link to="/tamil-audio-to-text">Tamil Audio to Text</router-link>
            <router-link to="/tamil-voice-typing">Tamil Voice Typing</router-link>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Productivity</h4>
            <router-link to="/tamil-subtitle-generator">Tamil Subtitle Generator</router-link>
            <router-link to="/tamil-grammar-checker">Tamil Grammar Checker</router-link>
            <router-link to="/tamil-documents">Tamil Documents</router-link>
            <router-link to="/tamil-ai-tools">All Tamil AI Tools</router-link>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Company</h4>
            <router-link to="/about">About</router-link>
            <router-link to="/blog">Blog</router-link>
            <router-link to="/contact">Contact</router-link>
            <router-link to="/privacy">Privacy</router-link>
            <router-link to="/terms">Terms</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { theme } = useTheme()
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800;900&display=swap');

:root, :root.light, [data-theme="light"] {
  --app-bg: #f8fafc;
  --app-bg-radial: radial-gradient(circle at 85% 15%, rgba(99, 102, 241, 0.08), transparent 45%), radial-gradient(circle at 10% 85%, rgba(147, 197, 253, 0.08), transparent 45%);
  --nav-bg: rgba(255, 255, 255, 0.85);
  --nav-border: #e2e8f0;
  --card-bg: #ffffff;
  --card-border: #e2e8f0;
  --card-hover-border: #c7d2fe;
  --card-inner-bg: #ffffff;
  --card-inner-border: #e2e8f0;
  --toolbar-bg: #f8fafc;
  --toolbar-btn-bg: #ffffff;
  --toolbar-btn-hover: #f1f5f9;
  --toolbar-btn-active: #e0e7ff;
  --toolbar-border: #e2e8f0;
  --text-main: #0f172a;
  --text-sub: #475569;
  --text-muted: #94a3b8;
  --accent-purple: #8b5cf6;
  --accent-indigo: #4f46e5;
  --credits-bg: #f5f3ff;
  --credits-border: #e0e7ff;
  --credits-text: #4f46e5;
  --btn-primary-bg: #4f46e5;
  --btn-primary-hover: #4338ca;
  --scrollbar-track: #f1f5f9;
  --scrollbar-thumb: #cbd5e1;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  overflow-x: hidden;
  background-color: var(--app-bg);
  color: var(--text-main);
  transition: background-color 0.25s ease, color 0.25s ease;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-image: var(--app-bg-radial);
  background-attachment: fixed;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Global scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--scrollbar-track);
}

::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* Global utility classes */
.text-center {
  text-align: center;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 16px;
  }
}

.app-main-content {
  flex: 1;
}

.site-seo-footer {
  background: #ffffff;
  border-top: 1px solid var(--nav-border, #e2e8f0);
  padding: 36px 24px;
  margin-top: 40px;
}

.footer-inner {
  max-width: 1320px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 32px;
}

.footer-brand {
  max-width: 260px;
}

.footer-logo-link {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-main, #0f172a);
  text-decoration: none;
}

.footer-tagline {
  margin-top: 6px;
  font-size: 13.5px;
  color: var(--text-sub, #475569);
}

.footer-links-group {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-col-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-main, #0f172a);
  margin-bottom: 4px;
}

.footer-col a {
  font-size: 13.5px;
  color: var(--text-sub, #475569);
  text-decoration: none;
  transition: color 0.15s ease;
}

.footer-col a:hover {
  color: var(--accent-indigo, #4f46e5);
}
</style>