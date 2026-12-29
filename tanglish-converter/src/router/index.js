import { createRouter, createWebHistory } from 'vue-router'
import { trackEvent } from '@/utils/analytics'
import HomePage from '@/views/HomePage.vue'

// Lazy-load secondary tool, info, and admin routes so OCR/Audio/Admin code only loads when visited
const TanglishToTamilPage = () => import('@/views/TanglishToTamilPage.vue')
const TamilToTanglishPage = () => import('@/views/TamilToTanglishPage.vue')
const TamilTypewriterPage = () => import('@/views/TamilTypewriterPage.vue')
const TanglishEditorPage = () => import('@/views/TanglishEditorPage.vue')
const OCRPage = () => import('@/views/OCRPage.vue')
const PdfToTextPage = () => import('@/views/PdfToTextPage.vue')
const AudioToTextPage = () => import('@/views/AudioToTextPage.vue')
const VoiceTypingPage = () => import('@/views/VoiceTypingPage.vue')
const SubtitleGeneratorPage = () => import('@/views/SubtitleGeneratorPage.vue')
const GrammarCheckerPage = () => import('@/views/GrammarCheckerPage.vue')
const ToolsHubPage = () => import('@/views/ToolsHubPage.vue')
const BlogPage = () => import('@/views/BlogPage.vue')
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
            title: 'Tanglish to Tamil Converter – Free Online Typing | Usil AI',
            description: 'Type Tamil in English letters and get Tamil script as you type. Free Tanglish to Tamil converter with voice typing, copy and download. No install.',
            keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish to tamil converter, tamil phonetic keyboard'
        }
    },
    {
        path: '/tamil-to-tanglish',
        name: 'TamilToTanglish',
        component: TamilToTanglishPage,
        meta: {
            title: 'Tamil to Tanglish Converter – Tamil Script to English Letters',
            description: 'Paste Tamil text and get it in English letters (Tanglish). Free Tamil to Tanglish converter for captions, chats and pronunciation.',
            keywords: 'tamil to tanglish, tamil to tanglish converter, tamil script to english letters, tamil romanization, iso 15919 tamil'
        }
    },
    {
        path: '/tamil-typewriter-keyboard',
        name: 'TamilTypewriter',
        component: TamilTypewriterPage,
        meta: {
            title: 'Tamil Typewriter Keyboard Online – Tamil99, Bamini | Usil AI',
            description: 'Type Tamil online with the Tamil typewriter, Tamil99, Bamini or phonetic layout. On-screen keyboard, no install. Free.',
            keywords: 'tamil typewriter keyboard, tamil99 keyboard online, bamini keyboard online, tamil new typewriter, tamil on-screen keyboard'
        }
    },
    {
        path: '/tamil-documents',
        alias: ['/editor', '/docs'],
        name: 'TamilDocuments',
        component: TanglishEditorPage,
        meta: {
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
            title: 'Tamil OCR – Convert Tamil Image to Text Free | Usil AI',
            description: 'Extract Tamil text from photos, screenshots and scanned pages in seconds. Free Tamil OCR online – copy the text or download it as a document.',
            keywords: 'tamil ocr, extract tamil text from image, tamil image to text, scanned tamil to unicode'
        }
    },
    {
        path: '/tamil-pdf-to-text',
        name: 'PdfToText',
        component: PdfToTextPage,
        meta: {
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
            title: 'Tamil Audio to Text – Free Speech to Text Online | Usil AI',
            description: 'Upload a Tamil recording and get the text. Free Tamil speech to text for interviews, classes, voice notes and videos. Mixed Tamil-English works.',
            keywords: 'tamil audio to text, tamil speech to text, transcribe tamil audio, tamil dictation'
        }
    },
    {
        path: '/tamil-voice-typing',
        name: 'VoiceTyping',
        component: VoiceTypingPage,
        meta: {
            title: 'Tamil Voice Typing – Speak and Type Tamil Online | Usil AI',
            description: 'Speak in Tamil and see it typed instantly. Free Tamil voice typing in your browser – copy to WhatsApp, Word or email.',
            keywords: 'tamil voice typing, speak in tamil to type, tamil speech typing online, tamil dictation'
        }
    },
    {
        path: '/tamil-subtitle-generator',
        alias: ['/subtitle'],
        name: 'SubtitleGenerator',
        component: SubtitleGeneratorPage,
        meta: {
            title: 'Tamil Subtitle Generator – Free SRT & VTT | Usil AI',
            description: 'Make Tamil subtitles for your videos automatically. Edit the text and timing, then download SRT or VTT for YouTube, Instagram and Facebook.',
            keywords: 'tamil subtitle generator, auto subtitles for tamil video, tamil srt generator, tamil captions'
        }
    },
    {
        path: '/tamil-grammar-checker',
        name: 'GrammarChecker',
        component: GrammarCheckerPage,
        meta: {
            title: 'Tamil Grammar & Spell Checker – Free Online | Usil AI',
            description: 'Check Tamil spelling and grammar in seconds. Fix ல, ழ, ள mix-ups, sandhi and verb errors with clear suggestions. Free Tamil grammar checker.',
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
        component: BlogPage,
        meta: {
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

    // 5. Update Canonical Link (match final trailing-slash URLs, no query strings)
    const cleanPath = to.path === '/' ? '/' : `${to.path.replace(/\/+$/, '')}/`
    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (!canonicalTag) {
        canonicalTag = document.createElement('link')
        canonicalTag.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalTag)
    }
    canonicalTag.setAttribute('href', `https://usilai.com${cleanPath}`)

    // 6. Update Open Graph Meta
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', to.meta?.title || defaultTitle)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', to.meta?.description || defaultDesc)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', `https://usilai.com${cleanPath}`)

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
