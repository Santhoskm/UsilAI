import { createRouter, createWebHistory } from 'vue-router'
import { trackEvent } from '@/utils/analytics'
import HomePage from '@/views/HomePage.vue'

// Lazy-load secondary tool, info, and admin routes so OCR/Audio/Admin code only loads when visited
const TanglishToTamilPage = () => import('@/views/TanglishToTamilPage.vue')
const TanglishEditorPage = () => import('@/views/TanglishEditorPage.vue')
const OCRPage = () => import('@/views/OCRPage.vue')
const PdfToTextPage = () => import('@/views/PdfToTextPage.vue')
const AudioToTextPage = () => import('@/views/AudioToTextPage.vue')
const VoiceTypingPage = () => import('@/views/VoiceTypingPage.vue')
const SubtitleGeneratorPage = () => import('@/views/SubtitleGeneratorPage.vue')
const GrammarCheckerPage = () => import('@/views/GrammarCheckerPage.vue')
const ToolsHubPage = () => import('@/views/ToolsHubPage.vue')
const InfoPage = () => import('@/views/InfoPage.vue')
const AdminDashboardPage = () => import('@/views/AdminDashboardPage.vue')

// Check authentication helper
const isAuthenticated = () => {
    const user = localStorage.getItem('usil_auth_user')
    return !!user
}

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomePage,
        meta: {
            title: 'Tamil AI Tools – Tanglish to Tamil, OCR, Voice | Usil AI',
            description: 'Free Tamil AI tools: type Tanglish and get Tamil, convert Tamil images and PDFs to text, transcribe Tamil audio and make subtitles. No install.',
            keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish converter, tamil ocr, tamil speech to text, tamil voice typing'
        }
    },
    {
        path: '/tanglish-to-tamil',
        name: 'TanglishToTamil',
        component: TanglishToTamilPage,
        meta: {
            requiresAuth: true,
            title: 'Tanglish to Tamil Converter Online — Instant Tamil Typing | Usil AI',
            description: 'Free online Tanglish to Tamil converter. Type naturally in English phonetics and get accurate Unicode Tamil text instantly with AI transliteration.',
            keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish to tamil converter, tamil phonetic keyboard'
        }
    },
    {
        path: '/tamil-documents',
        alias: ['/editor', '/docs'],
        name: 'TamilDocuments',
        component: TanglishEditorPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Document Editor & Word Processor | Usil AI',
            description: 'Compose, format, and save rich Tamil documents online. Real-time Tanglish transliteration, grammar checking, and PDF export with Usil AI.',
            keywords: 'tamil documents, tamil editor, online tamil document writer, tanglish word processor, export tamil to pdf'
        }
    },
    {
        path: '/tamil-ocr',
        alias: ['/ocr'],
        name: 'OCR',
        component: OCRPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil OCR — Extract Tamil Text from Images & Scans | Usil AI',
            description: 'Free online Tamil OCR tool. Extract printed Tamil script from photos, documents, book pages, and newspaper clippings with high accuracy.',
            keywords: 'tamil ocr, extract tamil text from image, tamil image to text, scanned tamil to unicode'
        }
    },
    {
        path: '/tamil-pdf-to-text',
        name: 'PdfToText',
        component: PdfToTextPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil PDF to Text Converter — Scanned PDF OCR | Usil AI',
            description: 'Convert scanned Tamil PDF pages and document images into editable Unicode Tamil text with AI Vision OCR.',
            keywords: 'tamil pdf to text, extract tamil text from pdf, tamil pdf ocr, scanned tamil pdf converter'
        }
    },
    {
        path: '/tamil-audio-to-text',
        alias: ['/audio'],
        name: 'AudioToText',
        component: AudioToTextPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Audio to Text & Speech Recognition (குரல்வழி தட்டச்சு) | Usil AI',
            description: 'Convert spoken Tamil audio into accurate Tamil text in real time. Supports live microphone voice typing, audio file transcription, and English translation.',
            keywords: 'tamil audio to text, tamil speech to text, transcribe tamil audio, tamil dictation'
        }
    },
    {
        path: '/tamil-voice-typing',
        name: 'VoiceTyping',
        component: VoiceTypingPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Voice Typing Online — Speak in Tamil to Type | Usil AI',
            description: 'Free online Tamil voice typing tool. Speak into your microphone to type accurate Tamil Unicode text hands-free.',
            keywords: 'tamil voice typing, speak in tamil to type, tamil speech typing online, tamil dictation'
        }
    },
    {
        path: '/tamil-subtitle-generator',
        alias: ['/subtitle'],
        name: 'SubtitleGenerator',
        component: SubtitleGeneratorPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Subtitle Generator (SRT & VTT) | Usil AI',
            description: 'Generate accurate Tamil subtitles and captions for videos with AI. Export to SRT, VTT, and styled text formats.',
            keywords: 'tamil subtitle generator, auto subtitles for tamil video, tamil srt generator, tamil captions'
        }
    },
    {
        path: '/tamil-grammar-checker',
        name: 'GrammarChecker',
        component: GrammarCheckerPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Grammar & Spell Checker Online | Usil AI',
            description: 'Check Tamil spelling, sandhi rules, and sentence grammar online with AI-powered corrections and suggestions.',
            keywords: 'tamil grammar checker, tamil spell checker, tamil sandhi checker, tamil proofreading'
        }
    },
    {
        path: '/tamil-ai-tools',
        name: 'ToolsHub',
        component: ToolsHubPage,
        meta: {
            title: 'All Tamil AI Tools — Typing, OCR, Audio, Subtitles & Grammar | Usil AI',
            description: 'Browse all Usil AI Tamil productivity tools: Tanglish to Tamil converter, Tamil OCR, PDF to text, audio transcription, voice typing, subtitle generator, and grammar checker.',
            keywords: 'tamil ai tools, tamil typing tools, tamil ocr online, tamil voice typing, tamil subtitle generator'
        }
    },
    {
        path: '/about',
        name: 'About',
        component: InfoPage,
        meta: {
            pageKey: 'about',
            title: 'About Usil AI — Tamil Language & AI Productivity Suite',
            description: 'Learn about Usil AI, our Tanglish to Tamil transliteration engine, Tamil OCR, speech-to-text, and content tools.',
            keywords: 'about usil ai, tamil ai platform, tanglish converter team'
        }
    },
    {
        path: '/contact',
        name: 'Contact',
        component: InfoPage,
        meta: {
            pageKey: 'contact',
            title: 'Contact Usil AI — Support & Feedback',
            description: 'Contact the Usil AI team for support, feedback, bug reports, or API and partnership inquiries.',
            keywords: 'contact usil ai, usil ai support, tamil ai feedback'
        }
    },
    {
        path: '/privacy',
        name: 'Privacy',
        component: InfoPage,
        meta: {
            pageKey: 'privacy',
            title: 'Privacy Policy | Usil AI',
            description: 'Read the Usil AI Privacy Policy regarding text, image OCR, audio transcription, and account data handling.',
            keywords: 'usil ai privacy policy, tamil ai privacy'
        }
    },
    {
        path: '/terms',
        name: 'Terms',
        component: InfoPage,
        meta: {
            pageKey: 'terms',
            title: 'Terms of Service | Usil AI',
            description: 'Read the Usil AI Terms of Service governing the use of our Tanglish converter, OCR, audio, and document tools.',
            keywords: 'usil ai terms of service, terms and conditions'
        }
    },
    {
        path: '/blog',
        name: 'Blog',
        component: InfoPage,
        meta: {
            pageKey: 'blog',
            title: 'Usil AI Blog — Tamil Typing, OCR & Subtitle Guides',
            description: 'Tutorials and guides on Tanglish to Tamil typing, Tamil OCR digitization, voice typing, and video subtitles.',
            keywords: 'tamil typing guide, tanglish tips, tamil ocr guide, tamil subtitle tutorial'
        }
    },
    {
        path: '/admin',
        name: 'AdminDashboard',
        component: AdminDashboardPage,
        meta: {
            hideNavBar: true,
            title: 'Admin Console | Usil AI',
            robots: 'noindex, nofollow'
        }
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.query?.login === 'true') {
            return false
        }
        if (savedPosition) {
            return savedPosition
        } else if (to.hash) {
            return { el: to.hash, behavior: 'smooth' }
        } else {
            return { top: 0 }
        }
    }
})

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
    if (to.meta.requiresAuth && !isAuthenticated()) {
        next({ path: '/', query: { login: 'true', redirect: to.fullPath } })
    } else {
        next()
    }
})

// Dynamic SEO updater on route transition
router.afterEach((to) => {
    if (typeof document === 'undefined') return

    const defaultTitle = 'Tamil AI Tools – Tanglish to Tamil, OCR, Voice | Usil AI'
    const defaultDesc = 'Free Tamil AI tools: type Tanglish and get Tamil, convert Tamil images and PDFs to text, transcribe Tamil audio and make subtitles. No install.'
    const defaultKeywords = 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish converter, tamil ocr, tamil speech to text, tamil voice typing'
    const defaultRobots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

    // 1. Update Document Title
    document.title = to.meta?.title || defaultTitle

    // 2. Update Description Meta
    let descTag = document.querySelector('meta[name="description"]')
    if (!descTag) {
        descTag = document.createElement('meta')
        descTag.setAttribute('name', 'description')
        document.head.appendChild(descTag)
    }
    descTag.setAttribute('content', to.meta?.description || defaultDesc)

    // 3. Update Keywords Meta
    let keywordsTag = document.querySelector('meta[name="keywords"]')
    if (!keywordsTag) {
        keywordsTag = document.createElement('meta')
        keywordsTag.setAttribute('name', 'keywords')
        document.head.appendChild(keywordsTag)
    }
    keywordsTag.setAttribute('content', to.meta?.keywords || defaultKeywords)

    // 4. Update Robots Meta
    let robotsTag = document.querySelector('meta[name="robots"]')
    if (!robotsTag) {
        robotsTag = document.createElement('meta')
        robotsTag.setAttribute('name', 'robots')
        document.head.appendChild(robotsTag)
    }
    robotsTag.setAttribute('content', to.meta?.robots || defaultRobots)

    // 5. Update Canonical Link (strip query strings & trailing slashes)
    const cleanPath = to.path.replace(/\/+$/, '') || '/'
    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (!canonicalTag) {
        canonicalTag = document.createElement('link')
        canonicalTag.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalTag)
    }
    canonicalTag.setAttribute('href', `https://www.usilai.com${cleanPath}`)

    // 6. Update Open Graph Meta
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', to.meta?.title || defaultTitle)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', to.meta?.description || defaultDesc)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', `https://www.usilai.com${cleanPath}`)

    // 7. Update Twitter Meta
    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle) twitterTitle.setAttribute('content', to.meta?.title || defaultTitle)

    const twitterDesc = document.querySelector('meta[name="twitter:description"]')
    if (twitterDesc) twitterDesc.setAttribute('content', to.meta?.description || defaultDesc)

    // 8. Track SPA page view
    trackEvent('page_view', {
        page_path: cleanPath,
        page_title: document.title
    })
})

export default router
