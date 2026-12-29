<template>
  <div class="blog-page-container">
    <!-- Single Article Reader View -->
    <article v-if="activeArticle" class="article-reader">
      <button type="button" class="back-to-blog-btn" @click="activeArticleSlug = null">
        ← All Articles
      </button>

      <header class="article-reader-header">
        <div class="article-meta-row">
          <span class="article-category">{{ activeArticle.category }}</span>
          <span class="meta-dot">·</span>
          <time :datetime="activeArticle.date">{{ activeArticle.dateLabel }}</time>
          <span class="meta-dot">·</span>
          <span>{{ activeArticle.readTime }}</span>
        </div>
        <h1 class="article-reader-title">{{ activeArticle.title }}</h1>
        <p class="article-reader-lead">{{ activeArticle.summary }}</p>
      </header>

      <div class="article-reader-body">
        <section v-for="(sec, idx) in activeArticle.sections" :key="idx" class="reader-section">
          <h2>{{ sec.heading }}</h2>
          <p v-for="(p, pIdx) in sec.paragraphs" :key="pIdx">{{ p }}</p>
          <ul v-if="sec.bullets && sec.bullets.length" class="reader-list">
            <li v-for="(b, bIdx) in sec.bullets" :key="bIdx">{{ b }}</li>
          </ul>
        </section>
      </div>

      <footer class="article-reader-footer">
        <div class="reader-tool-callout">
          <div>
            <h3>Try this tool on Usil AI</h3>
            <p>{{ activeArticle.ctaDescription }}</p>
          </div>
          <router-link :to="activeArticle.toolTo" class="reader-cta-btn">
            {{ activeArticle.toolLabel }}
          </router-link>
        </div>
      </footer>
    </article>

    <!-- Editorial Blog Feed (No Boxes) -->
    <template v-else>
      <header class="blog-header">
        <div class="blog-eyebrow">Usil AI Journal</div>
        <h1 class="blog-title">Tamil Typing, OCR &amp; AI Guides</h1>
        <p class="blog-subtitle">
          In-depth tutorials and practical workflows for Tanglish to Tamil typing, Tamil OCR, voice dictation, and video subtitling.
        </p>

        <div class="category-filter-bar" role="tablist" aria-label="Filter articles by topic">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="cat-tab"
            :class="{ active: selectedCategory === cat }"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </header>

      <div class="editorial-feed">
        <article
          v-for="post in filteredPosts"
          :key="post.slug"
          class="editorial-post"
        >
          <div class="post-meta-col">
            <time :datetime="post.date" class="post-date">{{ post.dateLabel }}</time>
            <span class="post-category">{{ post.category }}</span>
            <span class="post-read-time">{{ post.readTime }}</span>
          </div>

          <div class="post-content-col">
            <h2 class="post-title">
              <a href="#" @click.prevent="openArticle(post.slug)">{{ post.title }}</a>
            </h2>
            <p class="post-summary">{{ post.summary }}</p>
            <p class="post-excerpt">{{ post.sections[0].paragraphs[0] }}</p>

            <div class="post-actions">
              <a href="#" class="read-more-link" @click.prevent="openArticle(post.slug)">
                Read full guide →
              </a>
              <router-link :to="post.toolTo" class="try-tool-link">
                {{ post.toolLabel }}
              </router-link>
            </div>
          </div>
        </article>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { fetchPublicBlogPosts } from '@/services/apiService'

const selectedCategory = ref('All')
const activeArticleSlug = ref(null)
const dbPosts = ref([])

const categories = computed(() => {
  const base = ['All', 'Typing Guide', 'OCR & PDF', 'Voice & Audio', 'Subtitles']
  for (const p of dbPosts.value) {
    if (p.category && !base.includes(p.category)) {
      base.push(p.category)
    }
  }
  return base
})

const parseContentToSections = (rawContent) => {
  const lines = (rawContent || '').split(/\r?\n/)
  const sections = []
  let current = { heading: '', paragraphs: [], bullets: [] }

  const pushCurrent = () => {
    if (current.heading || current.paragraphs.length || current.bullets.length) {
      sections.push(current)
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue
    if (line.startsWith('## ')) {
      pushCurrent()
      current = { heading: line.slice(3).trim(), paragraphs: [], bullets: [] }
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      current.bullets.push(line.slice(2).trim())
    } else {
      current.paragraphs.push(line)
    }
  }
  pushCurrent()
  return sections.length ? sections : [{ heading: '', paragraphs: [rawContent || ''], bullets: [] }]
}

const formatDateLabel = (isoStr) => {
  if (!isoStr) return 'Recent'
  try {
    return new Date(isoStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  } catch {
    return 'Recent'
  }
}

onMounted(async () => {
  const res = await fetchPublicBlogPosts()
  const list = res?.posts || []
  dbPosts.value = list.map((p) => ({
    slug: p.slug,
    category: p.category || 'General',
    date: p.created_at || '',
    dateLabel: formatDateLabel(p.created_at),
    readTime: p.read_time || '3 min read',
    title: p.title,
    summary: p.summary || '',
    toolTo: p.tool_path || '/',
    toolLabel: p.tool_label || 'Open Usil AI',
    ctaDescription: p.summary || 'Try this tool on Usil AI.',
    sections: parseContentToSections(p.content)
  }))
})

const posts = [
  {
    slug: 'type-tamil-fast-using-tanglish',
    category: 'Typing Guide',
    date: '2026-12-11',
    dateLabel: 'Dec 11, 2026',
    readTime: '4 min read',
    title: 'How to Type Tamil Fast Using Tanglish (English to Tamil Typing Guide)',
    summary: 'Learn how phonetic Tanglish typing lets anyone type pure Tamil Unicode online without memorizing Tamil99 or Inscript keyboard layouts.',
    toolTo: '/tanglish-to-tamil/',
    toolLabel: 'Open Tanglish to Tamil Converter',
    ctaDescription: 'Convert Thanglish and English phonetics into accurate Tamil script instantly.',
    sections: [
      {
        heading: 'Why Phonetic Tanglish Typing Is Faster',
        paragraphs: [
          'Traditional Tamil keyboards require learning completely new key placements. With Tanglish (also spelled Thanglish) typing, you type words naturally using English letters the way they sound—for example, typing "vanakkam" produces "வணக்கம்", and "tamil nadu" produces "தமிழ் நாடு".',
          'As soon as you press Space or punctuation, Usil AI combines a 63,000+ word Tamil vocabulary with contextual reranking to pick the right Tamil spelling.'
        ]
      },
      {
        heading: 'Essential Phonetic Shortcuts to Remember',
        paragraphs: [
          'A few simple sound mappings cover almost every Tamil word you write daily:'
        ],
        bullets: [
          'Long vowels: use double letters like aa (ஆ), ee / ii (ஈ), oo / uu (ஊ) — e.g., "paattu" → பாட்டு.',
          'Retroflex & special consonants: zh for ழ ("thamizh" → தமிழ்), L / N for ள / ண, R for ற.',
          'Alternative suggestions: click any converted word in the editor to switch between phonetic candidates.'
        ]
      }
    ]
  },
  {
    slug: 'digitizing-tamil-books-and-pdfs-with-ocr',
    category: 'OCR & PDF',
    date: '2026-12-08',
    dateLabel: 'Dec 8, 2026',
    readTime: '4 min read',
    title: 'Digitizing Printed Tamil Books, Newspapers & PDFs with AI OCR',
    summary: 'Turn photographed book pages, archival documents, and scanned Tamil PDFs into editable Unicode text in seconds.',
    toolTo: '/tamil-ocr/',
    toolLabel: 'Open Tamil OCR Tool',
    ctaDescription: 'Extract clean Tamil and English text from photos, scans, and PDF screenshots.',
    sections: [
      {
        heading: 'Why Scanned Tamil Documents Need OCR',
        paragraphs: [
          'Older Tamil books, government circulars, and newspaper clippings are usually stored as images or scanned PDFs where text cannot be selected, searched, or copied.',
          'Usil AI pairs AI Vision OCR with local Tesseract processing so you can extract clean Tamil Unicode characters without retyping pages manually.'
        ]
      },
      {
        heading: 'Tips for the Highest Tamil OCR Accuracy',
        paragraphs: [
          'Before uploading an image or PDF page, keep these quick guidelines in mind:'
        ],
        bullets: [
          'Use bright, even lighting and avoid shadows across the page.',
          'Keep the camera parallel to the text so lines are horizontal and unskewed.',
          'After extraction, click "Open in Tanglish Editor" to polish formatting or run a grammar check.'
        ]
      }
    ]
  },
  {
    slug: 'tamil-voice-typing-and-audio-transcription',
    category: 'Voice & Audio',
    date: '2026-12-05',
    dateLabel: 'Dec 5, 2026',
    readTime: '3 min read',
    title: 'Tamil Voice Typing & Audio to Text: Speak Tamil, Get Instant Text',
    summary: 'Dictate Tamil articles hands-free using your microphone or transcribe recorded Tamil interviews and voice notes into text.',
    toolTo: '/tamil-audio-to-text/',
    toolLabel: 'Open Tamil Audio to Text',
    ctaDescription: 'Record live Tamil speech or upload audio files with optional English translation.',
    sections: [
      {
        heading: 'Live Tamil Dictation vs. Audio File Upload',
        paragraphs: [
          'For drafting essays, WhatsApp messages, or blog posts, Live Microphone mode converts your spoken Tamil into Unicode text in real time directly inside your browser.',
          'If you already have an MP3, WAV, or M4A recording—such as a lecture, interview, or podcast clip—switch to Audio File Upload to transcribe the full recording.'
        ]
      },
      {
        heading: 'Built-In English Translation',
        paragraphs: [
          'Once your Tamil transcript is ready, you can copy it directly, open it in the Tamil document editor, or generate an instant English translation alongside the Tamil text.'
        ]
      }
    ]
  },
  {
    slug: 'creating-synced-tamil-subtitles-srt-vtt',
    category: 'Subtitles',
    date: '2026-12-01',
    dateLabel: 'Dec 1, 2026',
    readTime: '3 min read',
    title: 'Creating Synced Tamil Video Subtitles (SRT & VTT) for YouTube & Reels',
    summary: 'Boost watch time and accessibility on your Tamil videos by generating clean, properly timed SRT and VTT subtitle files.',
    toolTo: '/tamil-subtitle-generator/',
    toolLabel: 'Open Tamil Subtitle Generator',
    ctaDescription: 'Create, preview, grammar-check, and export SRT, VTT, and ASS subtitle files.',
    sections: [
      {
        heading: 'SRT vs. VTT: Which Subtitle Format Should You Export?',
        paragraphs: [
          'SRT (SubRip) is the universal standard supported by YouTube, Premiere Pro, DaVinci Resolve, CapCut, and almost every desktop video player.',
          'WebVTT (.vtt) is ideal for HTML5 web video players and online course platforms. Usil AI lets you preview and download both formats with one click.'
        ]
      },
      {
        heading: 'Keep Tamil Captions Easy to Read',
        paragraphs: [
          'Short, 1–2 line cues with verified Tamil spelling keep viewers engaged without crowding the screen. Use the built-in grammar check before exporting your final SRT or VTT file.'
        ]
      }
    ]
  }
]

const allPosts = computed(() => {
  const dbSlugs = new Set(dbPosts.value.map(p => p.slug))
  const fallback = posts.filter(p => !dbSlugs.has(p.slug))
  return [...dbPosts.value, ...fallback]
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === 'All') return allPosts.value
  return allPosts.value.filter(p => p.category === selectedCategory.value)
})

const activeArticle = computed(() => {
  if (!activeArticleSlug.value) return null
  return allPosts.value.find(p => p.slug === activeArticleSlug.value) || null
})

const openArticle = (slug) => {
  activeArticleSlug.value = slug
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.blog-page-container {
  max-width: 980px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

.blog-header {
  padding-bottom: 28px;
  border-bottom: 1px solid #e2e8f0;
}

.blog-eyebrow {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #4f46e5;
  margin-bottom: 10px;
}

.blog-title {
  font-size: 40px;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 12px 0;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.blog-subtitle {
  font-size: 17px;
  line-height: 1.65;
  color: #475569;
  max-width: 680px;
  margin: 0 0 24px 0;
}

.category-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cat-tab {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #475569;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.cat-tab:hover {
  border-color: #cbd5e1;
  color: #0f172a;
}

.cat-tab.active {
  background: #0f172a;
  border-color: #0f172a;
  color: #ffffff;
}

/* Editorial Feed (No Boxes) */
.editorial-feed {
  display: flex;
  flex-direction: column;
}

.editorial-post {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 32px;
  padding: 36px 0;
  border-bottom: 1px solid #e2e8f0;
}

.editorial-post:last-child {
  border-bottom: none;
}

.post-meta-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 4px;
}

.post-date {
  font-size: 13.5px;
  font-weight: 600;
  color: #0f172a;
}

.post-category {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #4f46e5;
}

.post-read-time {
  font-size: 12.5px;
  color: #64748b;
}

.post-title {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.015em;
  margin: 0 0 10px 0;
}

.post-title a {
  color: #0f172a;
  text-decoration: none;
  transition: color 0.15s ease;
}

.post-title a:hover {
  color: #4f46e5;
}

.post-summary {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.6;
  color: #334155;
  margin: 0 0 10px 0;
}

.post-excerpt {
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
  margin: 0 0 18px 0;
}

.post-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.read-more-link {
  font-size: 14px;
  font-weight: 700;
  color: #4f46e5;
  text-decoration: none;
}

.read-more-link:hover {
  text-decoration: underline;
}

.try-tool-link {
  font-size: 13.5px;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
}

.try-tool-link:hover {
  color: #0f172a;
  text-decoration: underline;
}

/* Single Article Reader */
.article-reader {
  max-width: 740px;
  margin: 0 auto;
}

.back-to-blog-btn {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 14px;
  font-weight: 600;
  color: #4f46e5;
  cursor: pointer;
  margin-bottom: 24px;
}

.back-to-blog-btn:hover {
  text-decoration: underline;
}

.article-reader-header {
  padding-bottom: 24px;
  margin-bottom: 28px;
  border-bottom: 1px solid #e2e8f0;
}

.article-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: #64748b;
  margin-bottom: 12px;
}

.article-category {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #4f46e5;
}

.article-reader-title {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.2;
  color: #0f172a;
  margin: 0 0 14px 0;
  letter-spacing: -0.02em;
}

.article-reader-lead {
  font-size: 18px;
  line-height: 1.65;
  color: #475569;
  margin: 0;
}

.article-reader-body {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.reader-section h2 {
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 12px 0;
}

.reader-section p {
  font-size: 16px;
  line-height: 1.8;
  color: #334155;
  margin: 0 0 12px 0;
}

.reader-list {
  margin: 8px 0 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: #334155;
  font-size: 15.5px;
  line-height: 1.7;
}

.article-reader-footer {
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid #e2e8f0;
}

.reader-tool-callout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.reader-tool-callout h3 {
  font-size: 16.5px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
}

.reader-tool-callout p {
  font-size: 14px;
  color: #475569;
  margin: 0;
}

.reader-cta-btn {
  padding: 10px 18px;
  border-radius: 8px;
  background: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.reader-cta-btn:hover {
  background: #4338ca;
}

@media (max-width: 768px) {
  .blog-page-container {
    padding: 32px 16px 60px;
  }
  .blog-title {
    font-size: 28px;
  }
  .editorial-post {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 28px 0;
  }
  .post-meta-col {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  .article-reader-title {
    font-size: 26px;
  }
}
</style>
