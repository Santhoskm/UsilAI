<template>
  <div class="info-page-container">
    <!-- Minimalist Editorial Header -->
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

    <!-- Legal / Document Layout (Privacy & Terms) -->
    <div v-if="isLegal" class="legal-document-card">
      <section
        v-for="(section, idx) in pageData.sections"
        :key="idx"
        class="legal-section"
      >
        <div class="legal-section-num">{{ String(idx + 1).padStart(2, '0') }}</div>
        <div class="legal-section-body">
          <h2 class="section-heading">{{ section.heading }}</h2>
          <p v-for="(para, pIdx) in section.paragraphs" :key="pIdx" class="section-para">
            {{ para }}
          </p>
          <ul v-if="section.bullets && section.bullets.length" class="legal-list">
            <li v-for="(item, bIdx) in section.bullets" :key="bIdx">{{ item }}</li>
          </ul>
        </div>
      </section>
    </div>

    <!-- Editorial Card Grid (About, Blog, Contact) -->
    <div v-else class="info-sections-grid">
      <article
        v-for="(section, idx) in pageData.sections"
        :key="idx"
        class="info-section-card"
      >
        <div v-if="section.tag" class="section-tag">{{ section.tag }}</div>
        <h2 class="section-heading">{{ section.heading }}</h2>

        <p v-for="(para, pIdx) in section.paragraphs" :key="pIdx" class="section-para">
          {{ para }}
        </p>

        <ul v-if="section.bullets && section.bullets.length" class="editorial-list">
          <li v-for="(item, bIdx) in section.bullets" :key="bIdx">{{ item }}</li>
        </ul>

        <div v-if="section.email" class="section-email-box">
          <a :href="`mailto:${section.email}`" class="email-link">
            {{ section.email }}
          </a>
        </div>

        <div v-if="section.actionTo" class="section-action">
          <router-link :to="section.actionTo" class="section-action-link">
            {{ section.actionLabel }}
          </router-link>
        </div>
      </article>
    </div>

    <!-- Clean Bottom CTA Bar -->
    <div class="info-cta-bar">
      <div class="cta-text-block">
        <h3>Usil AI Tamil Productivity Suite</h3>
        <p>Start typing Tanglish to Tamil or explore our OCR, voice typing, and subtitle tools.</p>
      </div>
      <div class="cta-buttons">
        <router-link to="/" class="cta-btn-primary">Open Tanglish Editor</router-link>
        <router-link to="/tamil-ai-tools/" class="cta-btn-secondary">All Tamil AI Tools</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isLegal = computed(() => {
  const key = route.meta?.pageKey
  return key === 'privacy' || key === 'terms'
})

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
  blog: {
    eyebrow: 'Resources',
    title: 'Guides & Articles',
    subtitle: 'Practical documentation and workflows for Tanglish typing, Tamil OCR digitization, voice dictation, and video subtitling.',
    sections: [
      {
        tag: 'Typing Guide · 3 min read',
        heading: 'How to Type Tamil Fast Using Tanglish',
        paragraphs: [
          'Traditional Tamil keyboard layouts require memorizing key positions. With phonetic Tanglish typing, you write words as they sound in English—such as "vanakkam" or "tamil nadu"—and convert them into pure Tamil Unicode on space.',
          'Use the Tanglish editor to review contextual word suggestions and apply grammar checks automatically.'
        ],
        actionTo: '/tanglish-to-tamil',
        actionLabel: 'Open Tanglish Converter'
      },
      {
        tag: 'OCR Workflow · 4 min read',
        heading: 'Digitizing Printed Tamil Books & PDFs',
        paragraphs: [
          'Scanned Tamil books, archival documents, and newspaper clippings cannot be edited directly. Upload your image or PDF page to extract clean Unicode Tamil text ready for editing, quoting, or archiving.'
        ],
        actionTo: '/tamil-ocr',
        actionLabel: 'Open Tamil OCR'
      },
      {
        tag: 'Video Production · 3 min read',
        heading: 'Creating Synced Tamil Subtitles (SRT & VTT)',
        paragraphs: [
          'Accurate Tamil captions improve viewer retention and accessibility across YouTube, educational courses, and social video. Generate, edit, and export standards-compliant SRT and VTT subtitle files.'
        ],
        actionTo: '/tamil-subtitle-generator',
        actionLabel: 'Open Subtitle Generator'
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
        heading: 'Information We Process',
        paragraphs: [
          'Usil AI processes the Tanglish text, images, PDFs, and audio files you submit solely to perform the requested transliteration, OCR extraction, transcription, or grammar check.',
          'When you sign in with Google and save cloud documents, your document content is stored securely and associated exclusively with your account.'
        ]
      },
      {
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
        heading: 'Contact Regarding Privacy',
        paragraphs: [
          'If you have questions about data handling or account deletion, please contact us at support@usilai.com.'
        ]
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
        heading: 'Acceptable Use & Content Ownership',
        paragraphs: [
          'Usil AI is provided for personal, academic, and commercial Tamil content creation. You retain full ownership and rights to all text, documents, and subtitles you create using the platform.',
          'You agree not to use automated scraping, attempt to bypass rate limits, or interfere with the stability and security of the service.'
        ]
      },
      {
        heading: 'AI Output & Service Availability',
        paragraphs: [
          'Automated transliteration, OCR, grammar checking, and speech-to-text outputs are provided on an as-is basis to assist your workflow. Please review critical legal, academic, or official publications prior to release.'
        ]
      },
      {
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
  max-width: 1080px;
  margin: 0 auto;
  padding: 48px 24px 72px;
}

.info-header {
  padding-bottom: 24px;
  margin-bottom: 32px;
  border-bottom: 1px solid #e2e8f0;
}

.info-eyebrow {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #4f46e5;
  margin-bottom: 10px;
}

.info-title {
  font-size: 38px;
  font-weight: 800;
  color: var(--text-main, #0f172a);
  margin: 0 0 12px 0;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.info-subtitle {
  font-size: 16.5px;
  line-height: 1.65;
  color: var(--text-sub, #475569);
  max-width: 700px;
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
  padding: 7px 15px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  color: #475569;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  transition: all 0.15s ease;
}

.info-tab:hover {
  border-color: #cbd5e1;
  color: #0f172a;
}

.info-tab.active {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}

/* Editorial Grid */
.info-sections-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 36px;
}

.info-section-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.info-section-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.05);
}

.section-tag {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #4f46e5;
}

.section-heading {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
  letter-spacing: -0.01em;
}

.section-para {
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
  margin: 0;
}

.editorial-list {
  margin: 4px 0 0 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #475569;
  font-size: 14.5px;
  line-height: 1.6;
}

.section-email-box {
  margin-top: 6px;
}

.email-link {
  display: inline-block;
  padding: 9px 16px;
  border-radius: 8px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #0f172a;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.email-link:hover {
  border-color: #4f46e5;
  color: #4f46e5;
}

.section-action {
  margin-top: auto;
  padding-top: 10px;
}

.section-action-link {
  font-size: 14px;
  font-weight: 600;
  color: #4f46e5;
  text-decoration: none;
}

.section-action-link:hover {
  text-decoration: underline;
}

/* Legal Document Layout */
.legal-document-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 12px 32px;
  margin-bottom: 36px;
}

.legal-section {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 16px;
  padding: 24px 0;
  border-bottom: 1px solid #f1f5f9;
}

.legal-section:last-child {
  border-bottom: none;
}

.legal-section-num {
  font-size: 13px;
  font-weight: 700;
  color: #94a3b8;
  padding-top: 4px;
}

.legal-section-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.legal-list {
  margin: 4px 0 0 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #475569;
  font-size: 15px;
  line-height: 1.65;
}

/* Bottom CTA Bar */
.info-cta-bar {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 24px 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.cta-text-block h3 {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
}

.cta-text-block p {
  font-size: 14px;
  color: #475569;
  margin: 0;
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cta-btn-primary,
.cta-btn-secondary {
  padding: 9px 18px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s ease;
}

.cta-btn-primary {
  background: #4f46e5;
  color: #ffffff;
}

.cta-btn-primary:hover {
  background: #4338ca;
}

.cta-btn-secondary {
  background: #ffffff;
  color: #0f172a;
  border: 1px solid #cbd5e1;
}

.cta-btn-secondary:hover {
  border-color: #94a3b8;
}

@media (max-width: 768px) {
  .info-page-container {
    padding: 32px 16px 56px;
  }
  .info-title {
    font-size: 28px;
  }
  .legal-document-card {
    padding: 8px 20px;
  }
  .legal-section {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
