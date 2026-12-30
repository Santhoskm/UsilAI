<template>
  <div class="info-page-container">
    <!-- Minimalist Editorial Header (matching BlogPage) -->
    <header class="info-header">
      <div class="info-eyebrow">{{ pageData.eyebrow }}</div>
      <h1 class="info-title">{{ pageData.title }}</h1>
      <p class="info-subtitle">{{ pageData.subtitle }}</p>
      <div v-if="pageData.metaLine" class="info-meta-line">{{ pageData.metaLine }}</div>

      <!-- Clean Tab Navigation -->
      <nav class="info-tabs" aria-label="Information pages">
        <router-link to="/about/" class="info-tab" active-class="active">About</router-link>
        <router-link to="/blog/" class="info-tab" active-class="active">Blog</router-link>
        <router-link to="/contact/" class="info-tab" active-class="active">Contact</router-link>
        <router-link to="/privacy/" class="info-tab" active-class="active">Privacy</router-link>
        <router-link to="/terms/" class="info-tab" active-class="active">Terms</router-link>
      </nav>
    </header>

    <!-- Editorial Feed Layout (No Boxes, matching BlogPage) -->
    <div class="editorial-feed">
      <section
        v-for="(section, idx) in pageData.sections"
        :key="idx"
        class="editorial-row"
      >
        <div class="row-meta-col">
          <span class="row-number">{{ String(idx + 1).padStart(2, '0') }}</span>
          <span v-if="section.tag" class="row-tag">{{ section.tag }}</span>
          <span v-else class="row-tag">{{ pageData.eyebrow }}</span>
        </div>

        <div class="row-content-col">
          <h2 class="row-heading">{{ section.heading }}</h2>

          <p v-for="(para, pIdx) in section.paragraphs" :key="pIdx" class="row-para">
            {{ para }}
          </p>

          <ul v-if="section.bullets && section.bullets.length" class="editorial-list">
            <li v-for="(item, bIdx) in section.bullets" :key="bIdx">{{ item }}</li>
          </ul>

          <div v-if="section.email" class="row-link-wrap">
            <a :href="`mailto:${section.email}`" class="editorial-link">
              {{ section.email }} →
            </a>
          </div>

          <div v-if="section.actionTo" class="row-link-wrap">
            <router-link :to="section.actionTo" class="editorial-link">
              {{ section.actionLabel }} →
            </router-link>
          </div>
        </div>
      </section>
    </div>

    <!-- Clean Bottom Callout -->
    <footer class="info-footer-callout">
      <div>
        <h3>Usil AI Tamil Productivity Suite</h3>
        <p>Start typing Tanglish to Tamil or explore our OCR, voice typing, and subtitle tools.</p>
      </div>
      <div class="cta-buttons">
        <router-link to="/" class="cta-btn-primary">Open Tanglish Editor</router-link>
        <router-link to="/tamil-ai-tools/" class="cta-btn-secondary">All Tamil AI Tools</router-link>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const pages = {
  about: {
    eyebrow: 'Company',
    title: 'About Usil AI',
    subtitle: 'A dedicated Tamil language technology platform built for fast, accurate Tanglish transliteration, OCR, speech-to-text, and publishing.',
    sections: [
      {
        tag: 'Mission',
        heading: 'Built for Modern Tamil Workflows',
        paragraphs: [
          'Usil AI enables writers, students, journalists, and businesses to compose, digitize, and publish Tamil content without friction.',
          'Our transliteration engine combines a 63,000+ Tamil vocabulary with transformer-based reranking so phonetic English input converts into accurate, natural Tamil Unicode script.'
        ]
      },
      {
        tag: 'Capabilities',
        heading: 'Core Platform Tools',
        paragraphs: [
          'Every tool in the Usil AI suite is engineered around Tamil linguistics, sandhi rules, and everyday publishing requirements:'
        ],
        bullets: [
          'Real-time Tanglish to Tamil transliteration and cloud document editor',
          'Dual-engine Tamil OCR for photographs, books, and scanned PDFs',
          'Tamil speech-to-text audio transcription and live voice typing',
          'Tamil video subtitle generation (SRT and VTT) and AI grammar checking'
        ]
      }
    ]
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Get in Touch',
    subtitle: 'Reach our team for product support, language accuracy feedback, or business and API inquiries.',
    sections: [
      {
        tag: 'Support',
        heading: 'Technical Support & Feedback',
        paragraphs: [
          'For assistance with Tanglish transliteration, OCR extraction, audio transcription, or your cloud documents, contact our support team.'
        ],
        email: 'support@usilai.com'
      },
      {
        tag: 'Business',
        heading: 'Partnerships & Enterprise Inquiries',
        paragraphs: [
          'For institutional access, custom Tamil AI integrations, or partnership discussions, reach out to our business team directly.'
        ],
        email: 'contact@usilai.com'
      }
    ]
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    subtitle: 'How Usil AI collects, processes, and protects your text, uploaded media, and account information.',
    metaLine: 'Last updated: December 1, 2026',
    sections: [
      {
        tag: 'Data Handling',
        heading: 'Information We Process',
        paragraphs: [
          'Usil AI processes the Tanglish text, images, PDFs, and audio files you submit solely to perform the requested transliteration, OCR extraction, transcription, or grammar check.',
          'When you sign in with Google and save cloud documents, your document content is stored securely and associated exclusively with your account.'
        ]
      },
      {
        tag: 'Security',
        heading: 'Authentication & Browser Storage',
        paragraphs: [
          'We use Google Identity Services for authentication and local browser storage to maintain your active session, interface preferences, and usage credit balance.'
        ],
        bullets: [
          'We do not sell or rent your personal data or document content to third parties.',
          'Google Sign-In is used strictly to authenticate your account.',
          'You may log out or delete your saved documents at any time.'
        ]
      },
      {
        tag: 'Inquiries',
        heading: 'Contact Regarding Privacy',
        paragraphs: [
          'If you have questions about data handling or account deletion, please contact us directly.'
        ],
        email: 'support@usilai.com'
      }
    ]
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    subtitle: 'The terms and conditions governing your access to and use of Usil AI.',
    metaLine: 'Last updated: December 1, 2026',
    sections: [
      {
        tag: 'Usage',
        heading: 'Acceptable Use & Content Ownership',
        paragraphs: [
          'Usil AI is provided for personal, academic, and commercial Tamil content creation. You retain full ownership and rights to all text, documents, and subtitles you create using the platform.',
          'You agree not to use automated scraping, attempt to bypass rate limits, or interfere with the stability and security of the service.'
        ]
      },
      {
        tag: 'Accuracy',
        heading: 'AI Output & Service Availability',
        paragraphs: [
          'Automated transliteration, OCR, grammar checking, and speech-to-text outputs are provided on an as-is basis to assist your workflow. Please review critical legal, academic, or official publications prior to release.'
        ]
      },
      {
        tag: 'Revisions',
        heading: 'Updates to Terms',
        paragraphs: [
          'We may update these terms periodically to reflect new features or legal requirements. Continued use of Usil AI constitutes acceptance of the updated terms.'
        ]
      }
    ]
  }
}

const pageData = computed(() => {
  const key = route.meta?.pageKey || 'about'
  return pages[key] || pages.about
})
</script>

<style scoped>
.info-page-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 48px 24px 88px 24px;
}

.info-header {
  padding-bottom: 32px;
  border-bottom: 1px solid #e2e8f0;
}

.info-eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #4f46e5;
  margin-bottom: 10px;
}

.info-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: #0f172a;
  margin: 0 0 12px 0;
}

.info-subtitle {
  font-size: 17px;
  line-height: 1.65;
  color: #475569;
  max-width: 660px;
  margin: 0;
}

.info-meta-line {
  margin-top: 12px;
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
}

.info-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
}

.info-tab {
  padding: 7px 16px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #475569;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s ease;
}

.info-tab:hover {
  border-color: #cbd5e1;
  color: #0f172a;
}

.info-tab.active {
  background: #0f172a;
  border-color: #0f172a;
  color: #ffffff;
}

/* Editorial Feed (No Boxes) */
.editorial-feed {
  display: flex;
  flex-direction: column;
}

.editorial-row {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 32px;
  padding: 36px 0;
  border-bottom: 1px solid #e2e8f0;
}

.editorial-row:last-child {
  border-bottom: none;
}

.row-meta-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 4px;
}

.row-number {
  font-size: 13px;
  font-weight: 700;
  color: #94a3b8;
  font-variant-numeric: tabular-nums;
}

.row-tag {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #4f46e5;
}

.row-heading {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: #0f172a;
  margin: 0 0 12px 0;
}

.row-para {
  font-size: 15.5px;
  line-height: 1.75;
  color: #475569;
  margin: 0 0 14px 0;
}

.row-para:last-child {
  margin-bottom: 0;
}

.editorial-list {
  margin: 10px 0 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 15.5px;
  line-height: 1.7;
  color: #334155;
}

.row-link-wrap {
  margin-top: 14px;
}

.editorial-link {
  font-size: 14.5px;
  font-weight: 700;
  color: #4f46e5;
  text-decoration: none;
}

.editorial-link:hover {
  text-decoration: underline;
}

/* Bottom Callout matching BlogPage reader-tool-callout */
.info-footer-callout {
  margin-top: 24px;
  padding: 24px 28px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.info-footer-callout h3 {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
}

.info-footer-callout p {
  font-size: 14.5px;
  color: #475569;
  margin: 0;
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cta-btn-primary {
  padding: 10px 20px;
  border-radius: 8px;
  background: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.cta-btn-primary:hover {
  background: #4338ca;
}

.cta-btn-secondary {
  padding: 10px 20px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f172a;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.cta-btn-secondary:hover {
  border-color: #94a3b8;
}

@media (max-width: 720px) {
  .info-page-container {
    padding: 32px 18px 64px 18px;
  }
  .info-title {
    font-size: 30px;
  }
  .editorial-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 28px 0;
  }
}
</style>
