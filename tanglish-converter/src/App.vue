<template>
  <div id="app" class="light-mode">
    <NavBar v-if="!route.meta.hideNavBar" />
    <main class="app-main-content">
      <router-view />
    </main>
    <footer v-if="!route.meta.hideNavBar" class="site-seo-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <router-link to="/" class="footer-logo-link">
            <span class="footer-logo-mark">
              <svg viewBox="0 0 32 32" fill="none" class="footer-logo-svg">
                <rect width="32" height="32" rx="10" fill="url(#footer-logo-grad)"/>
                <path d="M10 9V17C10 20.3137 12.6863 23 16 23C19.3137 23 22 20.3137 22 17V9" stroke="white" stroke-width="3" stroke-linecap="round"/>
                <defs>
                  <linearGradient id="footer-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#6366F1"/>
                    <stop offset="1" stop-color="#A855F7"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span class="footer-logo-text">Usil AI</span>
          </router-link>
          <p class="footer-tagline">Write naturally. Create in Tamil.</p>
          <p class="footer-subtext">
            AI-powered Tanglish typing, Tamil OCR, speech-to-text, subtitles, and cloud Tamil documents.
          </p>
        </div>

        <div class="footer-links-group">
          <div class="footer-col">
            <h4 class="footer-col-title">Tamil Tools</h4>
            <router-link to="/tanglish-to-tamil/">Tanglish to Tamil</router-link>
            <router-link to="/tamil-to-tanglish/">Tamil to Tanglish</router-link>
            <router-link to="/tamil-typewriter-keyboard/">Tamil Typewriter Keyboard</router-link>
            <router-link to="/tamil-ocr/">Tamil OCR</router-link>
            <router-link to="/tamil-pdf-to-text/">Tamil PDF to Text</router-link>
            <router-link to="/tamil-audio-to-text/">Tamil Audio to Text</router-link>
            <router-link to="/tamil-voice-typing/">Tamil Voice Typing</router-link>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Productivity</h4>
            <router-link to="/tamil-subtitle-generator/">Tamil Subtitle Generator</router-link>
            <router-link to="/tamil-grammar-checker/">Tamil Grammar Checker</router-link>
            <router-link to="/tamil-documents/">Tamil Documents</router-link>
            <router-link to="/tamil-ai-tools/">All Tamil AI Tools</router-link>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Company</h4>
            <router-link to="/about/">About</router-link>
            <router-link to="/blog/">Blog</router-link>
            <router-link to="/contact/">Contact</router-link>
            <router-link to="/privacy/">Privacy</router-link>
            <router-link to="/terms/">Terms</router-link>
          </div>
        </div>
      </div>

      <div class="footer-bottom-bar">
        <span>© {{ new Date().getFullYear() }} Usil AI. All rights reserved.</span>
        <span class="footer-pill-note">Built for Tamil Writers &amp; Creators</span>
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
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border-top: 1px solid var(--nav-border, #e2e8f0);
  padding: 48px 24px 28px;
  margin-top: 56px;
}

.footer-inner {
  max-width: 1320px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(220px, 1.15fr) 2fr;
  gap: 48px;
  align-items: start;
}

.footer-brand {
  max-width: 320px;
}

.footer-logo-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.footer-logo-svg {
  width: 30px;
  height: 30px;
  display: block;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25);
  border-radius: 9px;
}

.footer-logo-text {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #0f172a 0%, #4f46e5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer-tagline {
  margin-top: 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main, #0f172a);
}

.footer-subtext {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-sub, #475569);
}

.footer-links-group {
  display: grid;
  grid-template-columns: repeat(3, minmax(140px, 1fr));
  gap: 32px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-col-title {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-main, #0f172a);
  margin-bottom: 4px;
}

.footer-col a {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-sub, #475569);
  text-decoration: none;
  transition: color 0.15s ease, transform 0.15s ease;
  width: fit-content;
}

.footer-col a:hover {
  color: var(--accent-indigo, #4f46e5);
  transform: translateX(2px);
}

.footer-bottom-bar {
  max-width: 1320px;
  margin: 36px auto 0;
  padding-top: 20px;
  border-top: 1px solid var(--nav-border, #e2e8f0);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  color: var(--text-muted, #64748b);
}

.footer-pill-note {
  background: #eef2ff;
  color: #4338ca;
  border: 1px solid #e0e7ff;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

@media (max-width: 900px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 600px) {
  .footer-links-group {
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
}
</style>