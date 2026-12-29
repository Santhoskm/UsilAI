import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const homeSeoRoute = {
  route: '/',
  title: 'Tamil AI Tools – Tanglish to Tamil, OCR, Voice | Usil AI',
  description: 'Free Tamil AI tools: type Tanglish and get Tamil, convert Tamil images and PDFs to text, transcribe Tamil audio and make subtitles. No install.',
  keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish converter, tamil ocr, tamil speech to text, tamil voice typing',
  h1: 'Write naturally. Create in Tamil.',
  intro: 'Free Tanglish to Tamil typing, Tamil OCR, voice typing, audio to text and subtitles – all in one place. Type in Tamil online using Thanglish or English to Tamil typing and convert automatically when you press space.',
  features: [
    'Instant Tanglish to Tamil and Thanglish to Tamil phonetic typing with 63,000+ Tamil words',
    'Tamil OCR to extract Tamil text from images, newspaper clippings, and scanned PDFs',
    'Tamil voice typing and audio-to-text transcription with English translation',
    'Tamil subtitle generator with SRT and VTT exports and AI grammar checking'
  ]
}

const seoRoutes = [
  {
    route: '/tanglish-to-tamil',
    title: 'Tanglish to Tamil Converter Online — Instant Tamil Typing | Usil AI',
    description: 'Free online Tanglish to Tamil converter. Type naturally in English phonetics and get accurate Unicode Tamil text instantly with AI transliteration.',
    keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish to tamil converter, tamil phonetic keyboard',
    h1: 'Tanglish to Tamil Converter',
    intro: 'Type naturally in English (Tanglish or Thanglish) and convert into accurate Tamil Unicode script instantly with AI-powered phonetic transliteration and grammar suggestions.',
    features: [
      'Real-time English to Tamil typing on space or punctuation',
      'Smart word suggestions powered by 63,000+ Tamil dictionary words and transformer reranking',
      'One-click copy and export for social media, emails, and documents'
    ]
  },
  {
    route: '/tamil-documents',
    title: 'Tamil Document Editor & Word Processor | Usil AI',
    description: 'Compose, format, and save rich Tamil documents online. Real-time Tanglish transliteration, grammar checking, and PDF export with Usil AI.',
    keywords: 'tamil documents, tamil editor, online tamil document writer, tanglish word processor, export tamil to pdf',
    h1: 'Tamil Document Editor',
    intro: 'Compose, format, and manage rich Tamil documents online with real-time Tanglish typing, AI grammar checking, print preview, PDF export, and cloud saving.',
    features: [
      'Multi-file Tamil document workspace with rich text formatting',
      'Real-time Tanglish to Tamil typing and AI grammar assistance',
      'Save documents to the cloud with Google Sign-In or export as PDF'
    ]
  },
  {
    route: '/tamil-ocr',
    title: 'Tamil OCR — Extract Tamil Text from Images & Scans | Usil AI',
    description: 'Free online Tamil OCR tool. Extract printed Tamil script from photos, documents, book pages, and newspaper clippings with high accuracy.',
    keywords: 'tamil ocr, extract tamil text from image, tamil image to text, scanned tamil to unicode',
    h1: 'Tamil OCR Text Extraction',
    intro: 'Extract Tamil and multilingual text from photos, scanned documents, newspaper clippings, and book pages with dual-engine AI Vision OCR and local Tesseract.',
    features: [
      'Supports JPG, PNG, WEBP, and BMP images up to 15MB',
      'High-accuracy AI Vision OCR plus offline-capable Tesseract engine',
      'Copy extracted Tamil Unicode text or open it directly in the Tamil editor'
    ]
  },
  {
    route: '/tamil-pdf-to-text',
    title: 'Tamil PDF to Text Converter — Scanned PDF OCR | Usil AI',
    description: 'Convert scanned Tamil PDF pages and document images into editable Unicode Tamil text with AI Vision OCR.',
    keywords: 'tamil pdf to text, extract tamil text from pdf, tamil pdf ocr, scanned tamil pdf converter',
    h1: 'Tamil PDF to Text',
    intro: 'Extract editable Unicode Tamil text from scanned PDF pages, book screenshots, and printed documents using AI Vision and Tamil OCR.',
    features: [
      'Convert scanned Tamil book pages and circulars into editable Unicode text',
      'Copy extracted Tamil text or edit it immediately in the Tanglish editor',
      'Supports batch multi-image extraction'
    ]
  },
  {
    route: '/tamil-audio-to-text',
    title: 'Tamil Audio to Text & Speech Recognition (குரல்வழி தட்டச்சு) | Usil AI',
    description: 'Convert spoken Tamil audio into accurate Tamil text in real time. Supports live microphone voice typing, audio file transcription, and English translation.',
    keywords: 'tamil audio to text, tamil speech to text, transcribe tamil audio, tamil dictation',
    h1: 'Tamil Audio to Text',
    intro: 'Record spoken Tamil live or upload audio files (MP3, WAV, M4A, OGG) to convert Tamil speech into accurate Unicode Tamil text with instant English translation.',
    features: [
      'Real-time Tamil speech recognition (ta-IN) via microphone',
      'Upload audio files for accurate Tamil transcription',
      'Instant English translation alongside your Tamil transcript'
    ]
  },
  {
    route: '/tamil-voice-typing',
    title: 'Tamil Voice Typing Online — Speak in Tamil to Type | Usil AI',
    description: 'Free online Tamil voice typing tool. Speak into your microphone to type accurate Tamil Unicode text hands-free.',
    keywords: 'tamil voice typing, speak in tamil to type, tamil speech typing online, tamil dictation',
    h1: 'Tamil Voice Typing',
    intro: 'Speak naturally in Tamil using your microphone to type accurate Tamil Unicode text in real time with instant editing, copying, and export.',
    features: [
      'Hands-free live Tamil dictation right in your browser',
      'Real-time Tamil transcript with instant English translation option',
      'One-click copy or handover to the Tamil document editor'
    ]
  },
  {
    route: '/tamil-subtitle-generator',
    title: 'Tamil Subtitle Generator (SRT & VTT) | Usil AI',
    description: 'Generate accurate Tamil subtitles and captions for videos with AI. Export to SRT, VTT, and styled text formats.',
    keywords: 'tamil subtitle generator, auto subtitles for tamil video, tamil srt generator, tamil captions',
    h1: 'Tamil Subtitle Generator',
    intro: 'Create, edit, and sync professional Tamil video subtitles with AI grammar checks and instant SRT, VTT, and ASS exports for YouTube, Reels, and courses.',
    features: [
      'Generate timed Tamil subtitle cues with custom start and end durations',
      'Export standards-compliant SRT, VTT, and ASS subtitle files',
      'Built-in Tamil grammar verification before download'
    ]
  },
  {
    route: '/tamil-grammar-checker',
    title: 'Tamil Grammar & Spell Checker Online | Usil AI',
    description: 'Check Tamil spelling, sandhi rules, and sentence grammar online with AI-powered corrections and suggestions.',
    keywords: 'tamil grammar checker, tamil spell checker, tamil sandhi checker, tamil proofreading',
    h1: 'Tamil Grammar & Spell Checker',
    intro: 'Check Tamil spelling, sandhi (புணர்ச்சி), and sentence grammar online with AI-powered corrections, explanations, and clear suggestions.',
    features: [
      'Detect Tamil spelling, sandhi, tense, and word-order issues',
      'View clear before-and-after corrections in both Tanglish and Tamil',
      'Copy corrected Tamil text or apply directly to the editor'
    ]
  },
  {
    route: '/tamil-ai-tools',
    title: 'All Tamil AI Tools — Typing, OCR, Audio, Subtitles & Grammar | Usil AI',
    description: 'Browse all Usil AI Tamil productivity tools: Tanglish to Tamil converter, Tamil OCR, PDF to text, audio transcription, voice typing, subtitle generator, and grammar checker.',
    keywords: 'tamil ai tools, tamil typing tools, tamil ocr online, tamil voice typing, tamil subtitle generator',
    h1: 'All Tamil AI Tools',
    intro: 'Explore every Usil AI tool for Tanglish typing, Tamil OCR, PDF text extraction, speech-to-text, voice typing, subtitles, grammar checking, and cloud documents.',
    features: [
      'Tanglish to Tamil Converter and Tamil Document Editor',
      'Tamil OCR Image to Text and Tamil PDF to Text',
      'Tamil Audio to Text, Voice Typing, Subtitles, and Grammar Checker'
    ]
  },
  {
    route: '/about',
    title: 'About Usil AI — Tamil Language & AI Productivity Suite',
    description: 'Learn about Usil AI, our Tanglish to Tamil transliteration engine, Tamil OCR, speech-to-text, and content tools.',
    keywords: 'about usil ai, tamil ai platform, tanglish converter team',
    h1: 'About Usil AI',
    intro: 'A dedicated Tamil language technology platform built for fast, accurate Tanglish transliteration, OCR, speech-to-text, subtitles, and publishing.',
    features: [
      '63,000+ Tamil vocabulary with transformer-based reranking',
      'Dual-engine Tamil OCR for images, books, and scanned PDFs',
      'Built for Tamil writers, students, journalists, and video creators'
    ]
  },
  {
    route: '/blog',
    title: 'Usil AI Blog — Tamil Typing, OCR & Subtitle Guides',
    description: 'Tutorials and guides on Tanglish to Tamil typing, Tamil OCR digitization, voice typing, and video subtitles.',
    keywords: 'tamil typing guide, tanglish tips, tamil ocr guide, tamil subtitle tutorial',
    h1: 'Tamil Typing, OCR & AI Guides',
    intro: 'In-depth tutorials and practical workflows for Tanglish to Tamil typing, Tamil OCR, voice dictation, and video subtitling.',
    features: [
      'How to Type Tamil Fast Using Tanglish (English to Tamil Typing Guide)',
      'Digitizing Printed Tamil Books, Newspapers & PDFs with AI OCR',
      'Tamil Voice Typing, Audio Transcription, and SRT/VTT Subtitle Workflows'
    ]
  },
  {
    route: '/contact',
    title: 'Contact Usil AI — Support & Feedback',
    description: 'Contact the Usil AI team for support, feedback, bug reports, or API and partnership inquiries.',
    keywords: 'contact usil ai, usil ai support, tamil ai feedback',
    h1: 'Get in Touch',
    intro: 'Reach our team for product support, Tamil language accuracy feedback, or business and API inquiries at support@usilai.com and contact@usilai.com.',
    features: [
      'Technical Support & Feedback: support@usilai.com',
      'Business & Partnerships: contact@usilai.com'
    ]
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | Usil AI',
    description: 'Read the Usil AI Privacy Policy regarding text, image OCR, audio transcription, and account data handling.',
    keywords: 'usil ai privacy policy, tamil ai privacy',
    h1: 'Privacy Policy',
    intro: 'How Usil AI collects, processes, and protects your Tanglish text, uploaded images, audio recordings, and Google account information.',
    features: [
      'Submitted text, images, and audio are processed solely to deliver tool outputs',
      'Google Sign-In is used strictly for account authentication and cloud document sync',
      'We never sell or rent user content or personal data'
    ]
  },
  {
    route: '/terms',
    title: 'Terms of Service | Usil AI',
    description: 'Read the Usil AI Terms of Service governing the use of our Tanglish converter, OCR, audio, and document tools.',
    keywords: 'usil ai terms of service, terms and conditions',
    h1: 'Terms of Service',
    intro: 'The terms and conditions governing your access to and use of Usil AI tools, cloud documents, and AI-powered services.',
    features: [
      'You retain full ownership and rights to all text and documents you create',
      'Provided for personal, academic, and commercial Tamil content creation',
      'Automated scraping and abuse of rate limits are prohibited'
    ]
  }
]

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderPrerenderedBody(item) {
  const featureItems = (item.features || [])
    .map((f) => `          <li>${escapeHtml(f)}</li>`)
    .join('\n')

  return `
  <div id="app">
    <header style="border-bottom:1px solid #e2e8f0;background:#ffffff;padding:14px 24px;">
      <nav aria-label="Primary navigation" style="max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;font-family:Inter,'Noto Sans Tamil',sans-serif;">
        <a href="/" style="font-weight:800;font-size:18px;color:#0f172a;text-decoration:none;">Usil AI</a>
        <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:14px;">
          <a href="/tanglish-to-tamil/" style="color:#334155;text-decoration:none;">Tanglish to Tamil</a>
          <a href="/tamil-ocr/" style="color:#334155;text-decoration:none;">Tamil OCR</a>
          <a href="/tamil-pdf-to-text/" style="color:#334155;text-decoration:none;">Tamil PDF to Text</a>
          <a href="/tamil-audio-to-text/" style="color:#334155;text-decoration:none;">Tamil Audio to Text</a>
          <a href="/tamil-voice-typing/" style="color:#334155;text-decoration:none;">Tamil Voice Typing</a>
          <a href="/tamil-subtitle-generator/" style="color:#334155;text-decoration:none;">Subtitles</a>
          <a href="/tamil-grammar-checker/" style="color:#334155;text-decoration:none;">Grammar Checker</a>
          <a href="/tamil-documents/" style="color:#334155;text-decoration:none;">Documents</a>
          <a href="/tamil-ai-tools/" style="color:#334155;text-decoration:none;">All Tools</a>
          <a href="/about/" style="color:#334155;text-decoration:none;">About</a>
          <a href="/blog/" style="color:#334155;text-decoration:none;">Blog</a>
          <a href="/contact/" style="color:#334155;text-decoration:none;">Contact</a>
        </div>
      </nav>
    </header>
    <main style="max-width:1080px;margin:0 auto;padding:40px 24px;font-family:Inter,'Noto Sans Tamil',sans-serif;color:#0f172a;">
      <h1 style="font-size:36px;font-weight:800;margin:0 0 14px 0;">${escapeHtml(item.h1)}</h1>
      <p style="font-size:17px;line-height:1.65;color:#475569;margin:0 0 24px 0;">${escapeHtml(item.intro)}</p>
      <section aria-label="Key features" style="margin-bottom:28px;">
        <h2 style="font-size:20px;font-weight:700;margin:0 0 12px 0;">Key Features</h2>
        <ul style="line-height:1.7;color:#334155;padding-left:20px;">
${featureItems}
        </ul>
      </section>
      <section aria-label="Frequently Asked Questions">
        <h2 style="font-size:20px;font-weight:700;margin:0 0 12px 0;">Frequently Asked Questions</h2>
        <h3 style="font-size:16px;font-weight:600;margin:0 0 6px 0;">How does Usil AI convert Tanglish to Tamil?</h3>
        <p style="font-size:15px;line-height:1.6;color:#475569;margin:0 0 14px 0;">Usil AI uses an AI-powered phonetic transliteration engine backed by 63,000+ Tamil dictionary words and transformer reranking to convert phonetic English into grammatically accurate Tamil script in real time.</p>
        <h3 style="font-size:16px;font-weight:600;margin:0 0 6px 0;">Is Usil AI free to use online?</h3>
        <p style="font-size:15px;line-height:1.6;color:#475569;margin:0;">Yes, Usil AI is free to use online for Tanglish to Tamil typing, Tamil OCR image extraction, speech-to-text transcription, and subtitle generation.</p>
      </section>
    </main>
    <footer style="border-top:1px solid #e2e8f0;padding:24px;text-align:center;font-size:13px;color:#64748b;font-family:Inter,'Noto Sans Tamil',sans-serif;">
      <a href="/about/" style="color:#475569;margin:0 8px;">About</a>
      <a href="/blog/" style="color:#475569;margin:0 8px;">Blog</a>
      <a href="/contact/" style="color:#475569;margin:0 8px;">Contact</a>
      <a href="/privacy/" style="color:#475569;margin:0 8px;">Privacy</a>
      <a href="/terms/" style="color:#475569;margin:0 8px;">Terms</a>
    </footer>
  </div>`
}

function seoStaticRoutesPlugin() {
  return {
    name: 'seo-static-routes',
    closeBundle() {
      const distDir = fileURLToPath(new URL('./dist', import.meta.url))
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8')

      // 1. Pre-render Home (/) into dist/index.html
      const homeHtml = baseHtml.replace('<div id="app"></div>', renderPrerenderedBody(homeSeoRoute))
      fs.writeFileSync(indexHtmlPath, homeHtml, 'utf-8')

      // 2. Pre-render every tool and info route into dist/<route>/index.html
      for (const item of seoRoutes) {
        const canonicalUrl = `https://usilai.com${item.route}/`
        let html = baseHtml
          .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(item.title)}</title>`)
          .replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${escapeHtml(item.title)}" />`)
          .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escapeHtml(item.description)}" />`)
          .replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${escapeHtml(item.keywords)}" />`)
          .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
          .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
          .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${escapeHtml(item.title)}" />`)
          .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${escapeHtml(item.description)}" />`)
          .replace(/<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)
          .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${escapeHtml(item.title)}" />`)
          .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${escapeHtml(item.description)}" />`)
          .replace('<div id="app"></div>', renderPrerenderedBody(item))

        const routeDir = path.join(distDir, item.route.replace(/^\//, ''))
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8')
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    seoStaticRoutesPlugin(),
  ],
  build: {
    cssCodeSplit: false,
  },
  server: {
    host: '0.0.0.0',   // allow access from your IP (192.168.1.8)
    port: 5173,
    proxy: {
      // Claude API proxy (existing)
      '/api/claude': {
        target: 'https://api.anthropic.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/claude/, '')
      },
      // Usil backend API proxy → FastAPI on port 8000
      '/api/usil': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/usil/, '/api/v1')
      },
      // SQLAdmin Portal proxy
      '/sqladmin': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
