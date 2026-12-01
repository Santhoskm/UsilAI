<template>
  <div class="info-page-container">
    <div class="info-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="info-badge">{{ pageData.badge }}</div>
      <h1 class="info-title">{{ pageData.title }}</h1>
      <p class="info-subtitle">{{ pageData.subtitle }}</p>
    </div>

    <div class="info-card">
      <section v-for="(section, idx) in pageData.sections" :key="idx" class="info-section">
        <h2>{{ section.heading }}</h2>
        <p v-for="(para, pIdx) in section.paragraphs" :key="pIdx">{{ para }}</p>
        <ul v-if="section.bullets && section.bullets.length" class="info-list">
          <li v-for="(item, bIdx) in section.bullets" :key="bIdx">{{ item }}</li>
        </ul>
      </section>

      <div class="info-footer-links">
        <router-link to="/tamil-ai-tools" class="cta-link">Explore All Tamil AI Tools →</router-link>
        <router-link to="/tanglish-to-tamil" class="secondary-link">Open Tanglish Converter</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const pages = {
  about: {
    badge: 'About Usil AI',
    title: 'About Usil AI',
    subtitle: 'Next-generation Tamil AI language tools for instant Tanglish typing, OCR, speech-to-text, and content creation.',
    sections: [
      {
        heading: 'Our Mission',
        paragraphs: [
          'Usil AI makes writing, digitizing, and publishing in Tamil effortless for creators, students, journalists, and businesses worldwide.',
          'Our phonetic transliteration engine combines a 63,000+ Tamil vocabulary with transformer-based reranking so you can type naturally in English (Tanglish) and produce accurate Tamil script.'
        ]
      },
      {
        heading: 'Core Capabilities',
        bullets: [
          'Real-time Tanglish to Tamil transliteration and document editing',
          'Dual-engine Tamil OCR for images, book pages, and scanned PDFs',
          'Tamil speech-to-text audio transcription and live voice typing',
          'Tamil video subtitle generation (SRT and VTT) and AI grammar checking'
        ]
      }
    ]
  },
  contact: {
    badge: 'Contact Us',
    title: 'Contact Usil AI',
    subtitle: 'Have feedback, feature requests, or partnership inquiries? Reach out to the Usil AI team.',
    sections: [
      {
        heading: 'Support & Feedback',
        paragraphs: [
          'For technical support, bug reports, or Tamil language accuracy feedback, email us at support@usilai.com.',
          'For enterprise API access or custom Tamil AI workflows, reach out via contact@usilai.com.'
        ]
      },
      {
        heading: 'Quick Links',
        bullets: [
          'Website: https://usilai.com',
          'All Tamil AI Tools: https://usilai.com/tamil-ai-tools',
          'Blog & Guides: https://usilai.com/blog'
        ]
      }
    ]
  },
  privacy: {
    badge: 'Privacy Policy',
    title: 'Privacy Policy',
    subtitle: 'How Usil AI handles your text, images, audio, and account information.',
    sections: [
      {
        heading: 'Data Handling',
        paragraphs: [
          'Usil AI processes your Tanglish typing, OCR images, and audio recordings solely to deliver the requested conversion or transcription output.',
          'Saved cloud documents are linked to your authenticated Google account so you can access your drafts securely.'
        ]
      },
      {
        heading: 'Cookies & Authentication',
        paragraphs: [
          'We use local browser storage and Google Identity Services solely for session authentication, theme preferences, and daily usage credit tracking.'
        ]
      }
    ]
  },
  terms: {
    badge: 'Terms of Service',
    title: 'Terms of Service',
    subtitle: 'Terms governing the use of Usil AI tools and services.',
    sections: [
      {
        heading: 'Acceptable Use',
        paragraphs: [
          'Usil AI is provided for personal, educational, and commercial Tamil content creation. You retain ownership of all documents, subtitles, and text you create using Usil AI.',
          'Automated scraping, abuse of API rate limits, or unauthorized attempts to disrupt service availability are prohibited.'
        ]
      },
      {
        heading: 'Service Availability',
        paragraphs: [
          'AI-assisted OCR, grammar checking, and transcription are provided on an as-is basis. Always review critical documents before official publication.'
        ]
      }
    ]
  },
  blog: {
    badge: 'Usil AI Blog',
    title: 'Tamil Typing & AI Guides',
    subtitle: 'Tips, tutorials, and updates on Tanglish to Tamil typing, Tamil OCR, voice typing, and subtitle workflows.',
    sections: [
      {
        heading: 'How to Type Tamil Fast Using Tanglish',
        paragraphs: [
          'Typing Tamil with a traditional Tamil99 or Inscript keyboard takes practice. With Tanglish phonetic typing, you simply type words the way they sound in English—like "vanakkam" or "tamil nadu"—and press space to convert them into pure Tamil Unicode.',
          'Use the Tanglish to Tamil Converter on Usil AI to switch between suggestions and check grammar automatically.'
        ]
      },
      {
        heading: 'Digitizing Old Tamil Books & PDFs with OCR',
        paragraphs: [
          'Scanned Tamil books and newspaper clippings often contain non-editable text. Upload your image or PDF page to the Tamil OCR tool to extract clean Unicode Tamil ready for editing or sharing.'
        ]
      },
      {
        heading: 'Creating Tamil Video Subtitles (SRT & VTT)',
        paragraphs: [
          'Adding accurate Tamil captions improves watch time and accessibility on YouTube, Instagram Reels, and educational courses. Use the Tamil Subtitle Generator to craft synced SRT and VTT files.'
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
  max-width: 920px;
  margin: 0 auto;
  padding: 36px 24px 72px;
}

.info-header {
  margin-bottom: 28px;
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

.info-badge {
  display: inline-flex;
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

.info-title {
  font-size: 38px;
  font-weight: 800;
  color: var(--text-main, #0f172a);
  margin: 0 0 10px 0;
  letter-spacing: -0.02em;
}

.info-subtitle {
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-sub, #475569);
  margin: 0;
}

.info-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e2e8f0);
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-section h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-main, #0f172a);
  margin: 0 0 10px 0;
}

.info-section p {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-sub, #475569);
  margin: 0 0 10px 0;
}

.info-list {
  margin: 0;
  padding-left: 20px;
  color: var(--text-sub, #475569);
  font-size: 15px;
  line-height: 1.7;
}

.info-footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--card-border, #e2e8f0);
}

.cta-link,
.secondary-link {
  display: inline-flex;
  align-items: center;
  padding: 10px 18px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.cta-link {
  background: #4f46e5;
  color: #ffffff;
}

.secondary-link {
  background: #f1f5f9;
  color: #1e293b;
}
</style>
