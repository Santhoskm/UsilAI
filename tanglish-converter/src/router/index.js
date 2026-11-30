import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import TanglishEditorPage from '@/views/TanglishEditorPage.vue'
import OCRPage from '@/views/OCRPage.vue'
import AudioToTextPage from '@/views/AudioToTextPage.vue'
import SubtitleGeneratorPage from '@/views/SubtitleGeneratorPage.vue'
import AdminDashboardPage from '@/views/AdminDashboardPage.vue'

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
            title: 'Usil AI — Tanglish to Tamil Converter, Tamil OCR & Speech-to-Text Editor',
            description: 'Convert Tanglish to Tamil instantly with AI precision. Fast online Tamil typing, AI Vision Tamil OCR, voice-to-text audio transcription, and Tamil document editor with Usil AI.',
            keywords: 'tanglish to tamil, tanglish converter, english to tamil typing, tamil typing online, tamil ocr, tamil speech to text, tamil voice typing, tamil transliteration'
        }
    },
    {
        path: '/editor',
        name: 'TanglishEditor',
        component: TanglishEditorPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Document Editor & Word Processor | Usil AI',
            description: 'Compose, format, and save rich Tamil documents online. Real-time Tanglish transliteration, grammar checking, and PDF export with Usil AI.',
            keywords: 'tamil editor, online tamil document writer, tanglish word processor, tamil notes, export tamil to pdf'
        }
    },
    {
        path: '/docs',
        name: 'TamilDocuments',
        component: TanglishEditorPage,
        meta: {
            requiresAuth: true,
            title: 'My Tamil Documents & Drafts | Usil AI',
            description: 'Access, edit, and manage your cloud-saved Tamil documents, notes, and writings in Usil AI.',
            keywords: 'saved tamil documents, cloud tamil notes, my tamil drafts'
        }
    },
    {
        path: '/ocr',
        name: 'OCR',
        component: OCRPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil OCR — Extract Tamil Text from Images & Scans | Usil AI',
            description: 'Free online Tamil OCR tool. Extract printed Tamil script from photos, documents, book pages, and newspaper clippings with high accuracy.',
            keywords: 'tamil ocr, extract tamil text from image, tamil image to text, scanned tamil to unicode, tamil handwriting ocr'
        }
    },
    {
        path: '/audio',
        name: 'AudioToText',
        component: AudioToTextPage,
        meta: {
            requiresAuth: true,
            title: 'Tamil Audio to Text & Voice Typing (குரல்வழி தட்டச்சு) | Usil AI',
            description: 'Convert spoken Tamil audio into accurate Tamil text in real time. Supports live microphone voice typing, audio file transcription, and English translation.',
            keywords: 'tamil audio to text, tamil speech to text, tamil voice typing, transcribe tamil audio, tamil dictation'
        }
    },
    {
        path: '/subtitle',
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
        path: '/admin',
        name: 'AdminDashboard',
        component: AdminDashboardPage,
        meta: {
            hideNavBar: true,
            title: 'Admin Console | Usil AI',
            robots: 'noindex, nofollow' // Disallow indexing of the admin panel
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
        // Redirect to home page and open login modal
        next({ path: '/', query: { login: 'true', redirect: to.fullPath } })
    } else {
        next()
    }
})

// Dynamic SEO updater on route transition
router.afterEach((to) => {
    if (typeof document === 'undefined') return

    const defaultTitle = 'Usil AI — Tanglish to Tamil Converter, Tamil OCR & Speech-to-Text Editor'
    const defaultDesc = 'Convert Tanglish to Tamil instantly with AI precision. Fast online Tamil typing, AI Vision Tamil OCR, voice-to-text audio transcription, and Tamil document editor with Usil AI.'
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

    // 3. Update Robots Meta
    let robotsTag = document.querySelector('meta[name="robots"]')
    if (!robotsTag) {
        robotsTag = document.createElement('meta')
        robotsTag.setAttribute('name', 'robots')
        document.head.appendChild(robotsTag)
    }
    robotsTag.setAttribute('content', to.meta?.robots || defaultRobots)

    // 4. Update Canonical Link
    const cleanPath = to.path === '/' ? '' : to.path
    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (!canonicalTag) {
        canonicalTag = document.createElement('link')
        canonicalTag.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalTag)
    }
    canonicalTag.setAttribute('href', `https://usilai.com${cleanPath}`)

    // 5. Update Open Graph Meta
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', to.meta?.title || defaultTitle)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', to.meta?.description || defaultDesc)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', `https://usilai.com${cleanPath}`)

    // 6. Update Twitter Meta
    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle) twitterTitle.setAttribute('content', to.meta?.title || defaultTitle)

    const twitterDesc = document.querySelector('meta[name="twitter:description"]')
    if (twitterDesc) twitterDesc.setAttribute('content', to.meta?.description || defaultDesc)
})

export default router
