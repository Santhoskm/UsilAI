import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const seoRoutes = [
  {
    route: '/tanglish-to-tamil',
    title: 'Tanglish to Tamil Converter Online — Instant Tamil Typing | Usil AI',
    description: 'Free online Tanglish to Tamil converter. Type naturally in English phonetics and get accurate Unicode Tamil text instantly with AI transliteration.',
    keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish to tamil converter, tamil phonetic keyboard'
  },
  {
    route: '/tamil-documents',
    title: 'Tamil Document Editor & Word Processor | Usil AI',
    description: 'Compose, format, and save rich Tamil documents online. Real-time Tanglish transliteration, grammar checking, and PDF export with Usil AI.',
    keywords: 'tamil documents, tamil editor, online tamil document writer, tanglish word processor, export tamil to pdf'
  },
  {
    route: '/tamil-ocr',
    title: 'Tamil OCR — Extract Tamil Text from Images & Scans | Usil AI',
    description: 'Free online Tamil OCR tool. Extract printed Tamil script from photos, documents, book pages, and newspaper clippings with high accuracy.',
    keywords: 'tamil ocr, extract tamil text from image, tamil image to text, scanned tamil to unicode'
  },
  {
    route: '/tamil-pdf-to-text',
    title: 'Tamil PDF to Text Converter — Scanned PDF OCR | Usil AI',
    description: 'Convert scanned Tamil PDF pages and document images into editable Unicode Tamil text with AI Vision OCR.',
    keywords: 'tamil pdf to text, extract tamil text from pdf, tamil pdf ocr, scanned tamil pdf converter'
  },
  {
    route: '/tamil-audio-to-text',
    title: 'Tamil Audio to Text & Speech Recognition (குரல்வழி தட்டச்சு) | Usil AI',
    description: 'Convert spoken Tamil audio into accurate Tamil text in real time. Supports live microphone voice typing, audio file transcription, and English translation.',
    keywords: 'tamil audio to text, tamil speech to text, transcribe tamil audio, tamil dictation'
  },
  {
    route: '/tamil-voice-typing',
    title: 'Tamil Voice Typing Online — Speak in Tamil to Type | Usil AI',
    description: 'Free online Tamil voice typing tool. Speak into your microphone to type accurate Tamil Unicode text hands-free.',
    keywords: 'tamil voice typing, speak in tamil to type, tamil speech typing online, tamil dictation'
  },
  {
    route: '/tamil-subtitle-generator',
    title: 'Tamil Subtitle Generator (SRT & VTT) | Usil AI',
    description: 'Generate accurate Tamil subtitles and captions for videos with AI. Export to SRT, VTT, and styled text formats.',
    keywords: 'tamil subtitle generator, auto subtitles for tamil video, tamil srt generator, tamil captions'
  },
  {
    route: '/tamil-grammar-checker',
    title: 'Tamil Grammar & Spell Checker Online | Usil AI',
    description: 'Check Tamil spelling, sandhi rules, and sentence grammar online with AI-powered corrections and suggestions.',
    keywords: 'tamil grammar checker, tamil spell checker, tamil sandhi checker, tamil proofreading'
  },
  {
    route: '/tamil-ai-tools',
    title: 'All Tamil AI Tools — Typing, OCR, Audio, Subtitles & Grammar | Usil AI',
    description: 'Browse all Usil AI Tamil productivity tools: Tanglish to Tamil converter, Tamil OCR, PDF to text, audio transcription, voice typing, subtitle generator, and grammar checker.',
    keywords: 'tamil ai tools, tamil typing tools, tamil ocr online, tamil voice typing, tamil subtitle generator'
  },
  {
    route: '/about',
    title: 'About Usil AI — Tamil Language & AI Productivity Suite',
    description: 'Learn about Usil AI, our Tanglish to Tamil transliteration engine, Tamil OCR, speech-to-text, and content tools.',
    keywords: 'about usil ai, tamil ai platform, tanglish converter team'
  },
  {
    route: '/blog',
    title: 'Usil AI Blog — Tamil Typing, OCR & Subtitle Guides',
    description: 'Tutorials and guides on Tanglish to Tamil typing, Tamil OCR digitization, voice typing, and video subtitles.',
    keywords: 'tamil typing guide, tanglish tips, tamil ocr guide, tamil subtitle tutorial'
  },
  {
    route: '/contact',
    title: 'Contact Usil AI — Support & Feedback',
    description: 'Contact the Usil AI team for support, feedback, bug reports, or API and partnership inquiries.',
    keywords: 'contact usil ai, usil ai support, tamil ai feedback'
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | Usil AI',
    description: 'Read the Usil AI Privacy Policy regarding text, image OCR, audio transcription, and account data handling.',
    keywords: 'usil ai privacy policy, tamil ai privacy'
  },
  {
    route: '/terms',
    title: 'Terms of Service | Usil AI',
    description: 'Read the Usil AI Terms of Service governing the use of our Tanglish converter, OCR, audio, and document tools.',
    keywords: 'usil ai terms of service, terms and conditions'
  }
]

function seoStaticRoutesPlugin() {
  return {
    name: 'seo-static-routes',
    closeBundle() {
      const distDir = fileURLToPath(new URL('./dist', import.meta.url))
      const indexHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8')
      for (const item of seoRoutes) {
        const canonicalUrl = `https://www.usilai.com${item.route}`
        let html = baseHtml
          .replace(/<title>.*?<\/title>/, `<title>${item.title}</title>`)
          .replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${item.title}" />`)
          .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${item.description}" />`)
          .replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${item.keywords}" />`)
          .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
          .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
          .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${item.title}" />`)
          .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${item.description}" />`)
          .replace(/<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)
          .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${item.title}" />`)
          .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${item.description}" />`)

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
