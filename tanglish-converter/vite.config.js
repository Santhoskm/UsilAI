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
    title: 'Tanglish to Tamil Converter – Free Online Typing | Usil AI',
    description: 'Type Tamil in English letters and get Tamil script as you type. Free Tanglish to Tamil converter with voice typing, copy and download. No install.',
    keywords: 'Thanglish to Tamil typing, Tanglish to Tamil typing, English to Tamil typing, Tamil typing online, Type in Tamil, tanglish to tamil, tanglish to tamil converter, tamil phonetic keyboard',
    h1: 'Tanglish to Tamil Converter',
    intro: 'Type Tamil in English letters and get pure Tamil Unicode script as you type. Free Tanglish to Tamil converter with voice typing, smart suggestions, copy and download. No install required.',
    features: [
      'Real-time English to Tamil typing on space or punctuation',
      'Smart word suggestions powered by 63,000+ Tamil dictionary words and transformer reranking',
      'One-click copy, Tamil voice typing, and export for WhatsApp, Word, Facebook, and blogs'
    ],
    extraHtml: `
      <section aria-label="How it works" style="margin-bottom:24px;">
        <h2>How the Tanglish to Tamil Converter Works</h2>
        <p>Typing Tamil using traditional keyboard layouts like Tamil99 or Inscript requires memorizing unfamiliar key positions. Our free online Tanglish to Tamil converter lets you type Tamil words phonetically using your regular English QWERTY keyboard. Simply write words the way you naturally pronounce them in English—often called Tanglish or Thanglish—and press Space or punctuation.</p>
        <p>Usil AI combines a 63,000+ Tamil vocabulary with contextual transformer reranking and dynamic Tamil word formation rules. Even if you type a compound word, plural noun, or colloquial spoken phrase, the converter predicts the most accurate Tamil Unicode spelling. Click any word to pick alternative suggestions in one tap.</p>
      </section>
      <section aria-label="10 Example Words" style="margin-bottom:24px;">
        <h2>10 Common Tanglish to Tamil Example Words</h2>
        <ul>
          <li>vanakkam → வணக்கம் (Hello / Greetings)</li>
          <li>tamil → தமிழ் (Tamil language)</li>
          <li>nandri → நன்றி (Thank you)</li>
          <li>kaalai → காலை (Morning)</li>
          <li>naadu → நாடு (Country / Nation)</li>
          <li>pazham → பழம் (Fruit)</li>
          <li>mazhai → மழை (Rain)</li>
          <li>amma → அம்மா (Mother)</li>
          <li>vaazhga → வாழ்க (Long live / Prosper)</li>
          <li>santhosham → சந்தோஷம் (Happiness)</li>
        </ul>
      </section>
      <section aria-label="Tips for Tamil letters" style="margin-bottom:24px;">
        <h2>Typing Tips for ல / ழ / ள and ன / ண / ந</h2>
        <p>Getting Tamil's three L sounds and three N sounds right is easy with phonetic shortcuts:</p>
        <ul>
          <li>ல (la), ழ (zha), ள (La): Use lowercase l for normal ல (kadal → கடல்), zh for retroflex ழ (thamizh → தமிழ், pazham → பழம், mazhai → மழை), and capital L for hard ள (paLLi → பள்ளி, veLLi → வெள்ளி).</li>
          <li>ன (na), ண (Na), ந (na): Use lowercase n in the middle or end of words for ன (avan → அவன், manam → மனம்), capital N for retroflex ண (kaN → கண், vaNakkam → வணக்கம்), and n at the start of words for ந (nandri → நன்றி, naan → நான்).</li>
          <li>Long vowels: Double the vowel letter for long sounds—aa for ஆ (kaalai → காலை), ee or ii for ஈ (neer → நீர்), and oo or uu for ஊ (oor → ஊர்).</li>
        </ul>
      </section>
      <section aria-label="Where to paste Tamil text" style="margin-bottom:24px;">
        <h2>Where You Can Paste Your Tamil Text</h2>
        <p>Every character generated by Usil AI is standard UTF-8 Tamil Unicode. Click Copy and paste cleanly into WhatsApp, Telegram, Microsoft Word, Google Docs, Facebook, Instagram, YouTube, Gmail, and blogs on any phone or computer without installing Tamil fonts.</p>
      </section>`,
    faqs: [
      {
        q: 'How do I type Tamil using English letters?',
        a: 'Simply type Tamil words phonetically using English letters in the editor box above (for example, vanakkam or tamil) and press Space. Usil AI automatically converts your English letters into pure Tamil script as you type.'
      },
      {
        q: 'How do I type ழ (zha), ள and ல correctly?',
        a: 'Type zh for ழ (mazhai → மழை, pazham → பழம்), lowercase l for ல (malar → மலர்), and capital L for ள (veLLam → வெள்ளம்). You can also click any word to pick alternate suggestions.'
      },
      {
        q: 'Can I paste the Tamil text into WhatsApp or MS Word?',
        a: 'Yes. Usil AI outputs standard Tamil Unicode text, which works natively in WhatsApp, Microsoft Word, Google Docs, Facebook, Instagram, YouTube, and Gmail.'
      },
      {
        q: 'Is the Tanglish to Tamil converter free?',
        a: 'Yes, the Tanglish to Tamil converter is completely free to use online with no software download or registration required.'
      },
      {
        q: 'Does it work on mobile?',
        a: 'Yes. Usil AI works smoothly in Chrome, Safari, and other mobile browsers on Android and iPhone.'
      },
      {
        q: 'Can I switch back to English while typing?',
        a: 'Yes. Use the தமிழ் / English toggle at the bottom of the editor anytime to type English words without converting them, then switch back to Tamil.'
      }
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
    route: '/tamil-to-tanglish',
    title: 'Tamil to Tanglish Converter – Tamil Script to English Letters',
    description: 'Paste Tamil text and get it in English letters (Tanglish). Free Tamil to Tanglish converter for captions, chats and pronunciation.',
    keywords: 'tamil to tanglish, tamil to tanglish converter, tamil script to english letters, tamil romanization, iso 15919 tamil',
    h1: 'Tamil to Tanglish Converter',
    intro: 'Paste Tamil text and get it in English letters (Tanglish). Free Tamil to Tanglish converter for captions, chats, and pronunciation.',
    features: [
      'Instant Tamil Unicode to Simple Tanglish (vanakkam style)',
      'Exact scholarly ISO 15919 transliteration (vaṇakkam style)',
      'One-click copy and .txt download for captions, lyrics, and chats'
    ],
    extraHtml: `
      <section style="margin-top:24px;">
        <h2>Simple Tanglish vs. ISO 15919 Examples</h2>
        <ul>
          <li><strong>வணக்கம்:</strong> vanakkam (Simple) | vaṇakkam (ISO 15919)</li>
          <li><strong>தமிழ்:</strong> thamizh (Simple) | tamiḻ (ISO 15919)</li>
          <li><strong>நன்றி:</strong> nandri (Simple) | naṉṟi (ISO 15919)</li>
          <li><strong>சந்தோஷம்:</strong> santhosham (Simple) | cantōṣam (ISO 15919)</li>
          <li><strong>தண்ணீர்:</strong> thanneer (Simple) | taṇṇīr (ISO 15919)</li>
        </ul>
      </section>`,
    faqs: [
      {
        q: 'What is the difference between Tamil to English translation and Tamil to Tanglish?',
        a: 'Translation changes the language to English meaning (வணக்கம் to Hello). Tamil to Tanglish keeps the Tamil words and writes their pronunciation in English letters (வணக்கம் to vanakkam).'
      },
      {
        q: 'Which style should I choose: Simple or ISO 15919?',
        a: 'Choose Simple for casual chats, captions, lyrics, and easy reading. Choose ISO 15919 when you need exact scholarly Romanization with diacritics.'
      },
      {
        q: 'Is the Tamil to Tanglish converter free?',
        a: 'Yes. You can paste and convert unlimited Tamil text into Tanglish or ISO 15919 for free directly in your browser.'
      },
      {
        q: 'Can I convert Tanglish back into Tamil script?',
        a: 'Yes. Use the Tanglish to Tamil Converter on Usil AI to type English letters and get pure Tamil Unicode script.'
      },
      {
        q: 'Does it work on mobile phones?',
        a: 'Yes. The converter runs 100% in your browser on Android, iPhone, tablet, and desktop with instant copy and .txt download.'
      }
    ]
  },
  {
    route: '/tamil-typewriter-keyboard',
    title: 'Tamil Typewriter Keyboard Online – Tamil99, Bamini | Usil AI',
    description: 'Type Tamil online with the Tamil typewriter, Tamil99, Bamini or phonetic layout. On-screen keyboard, no install. Free.',
    keywords: 'tamil typewriter keyboard, tamil99 keyboard online, bamini keyboard online, tamil new typewriter, tamil on-screen keyboard',
    h1: 'Tamil Typewriter Keyboard Online',
    intro: 'Type Tamil online with the Tamil typewriter, Tamil99, Bamini, or phonetic layout. Interactive on-screen keyboard with physical keyboard mapping, no install.',
    features: [
      'Switch between Typewriter (New), Tamil99, Bamini, and Phonetic layouts',
      'Physical keyboard mapping plus clickable on-screen Tamil keycaps',
      'Copy UTF-8 Tamil Unicode text or download as .txt for free'
    ],
    extraHtml: `
      <section style="margin-top:24px;">
        <h2>Supported Tamil Keyboard Layouts</h2>
        <ul>
          <li><strong>Typewriter (New):</strong> Standard Tamil Nadu Government / TNPSC / DOTE typewriting layout with automatic pre-base vowel sign reordering.</li>
          <li><strong>Tamil99:</strong> Official Tamil Nadu Government standard where vowels attach automatically after consonants.</li>
          <li><strong>Bamini:</strong> Classic Bamini key positions outputting clean UTF-8 Tamil Unicode text.</li>
          <li><strong>Phonetic:</strong> Intuitive English-letter mapping for quick single-character Tamil typing.</li>
        </ul>
      </section>`,
    faqs: [
      {
        q: 'Do I need to install Bamini or Tamil99 software on my computer?',
        a: 'No. The keyboard runs 100% in your browser and outputs standard UTF-8 Tamil Unicode text with no install.'
      },
      {
        q: 'Does this support the Tamil New Typewriter layout for exam practice?',
        a: 'Yes. Select the Typewriter (New) tab to practice with the standard Tamil typewriter key layout and visual vowel-sign ordering.'
      },
      {
        q: 'Can I switch between Tamil and English while typing?',
        a: 'Yes. Click the Tamil Mapping toggle button above the text box to pause Tamil mapping and type English characters directly.'
      },
      {
        q: 'Is the Tamil text compatible with MS Word and WhatsApp?',
        a: 'Yes. All four layouts produce standard Tamil Unicode text that pastes cleanly into MS Word, Google Docs, WhatsApp, and email.'
      },
      {
        q: 'Is the Tamil typewriter keyboard free?',
        a: 'Yes. All four layouts, on-screen typing, copy, and .txt download are completely free with no sign-up required.'
      }
    ]
  },
  {
    route: '/tamil-ocr',
    title: 'Tamil OCR – Convert Tamil Image to Text Free | Usil AI',
    description: 'Extract Tamil text from photos, screenshots and scanned pages in seconds. Free Tamil OCR online – copy the text or download it as a document.',
    keywords: 'tamil ocr, extract tamil text from image, tamil image to text, scanned tamil to unicode',
    h1: 'Tamil OCR: Image to Text',
    intro: 'Extract Tamil text from photos, screenshots and scanned pages in seconds. Free Tamil OCR online – copy the text or open it as a document.',
    features: [
      'Supports JPG, JPEG, PNG, WEBP, and BMP images up to 15MB (single or batch upload)',
      'High-accuracy AI Vision OCR plus local Tesseract Tamil+English engine',
      'Try 3 free scans daily without login, or sign in with Google for 30 free scans a day'
    ],
    extraHtml: `
      <section aria-label="Convert Tamil Images" style="margin-bottom:24px;">
        <h2>Convert Tamil Images to Editable Unicode Text</h2>
        <p>Whether you are a student digitizing study notes, a researcher quoting from an old Tamil book, or a DTP operator retyping printed circulars, retyping Tamil paragraphs by hand takes hours. Usil AI's free Tamil OCR reads Tamil characters directly from your image and turns them into clean, editable UTF-8 Tamil Unicode text in seconds.</p>
      </section>
      <section aria-label="Supported Formats" style="margin-bottom:24px;">
        <h2>Supported File Formats</h2>
        <ul>
          <li>JPG and JPEG: Ideal for mobile camera photos of book pages, notice boards, and printed letters.</li>
          <li>PNG: Best for crisp screenshots from WhatsApp, PDFs, websites, and presentations.</li>
          <li>WEBP and BMP: Supported directly without needing to convert your image format beforehand.</li>
        </ul>
      </section>
      <section aria-label="Tips for Clear Photos" style="margin-bottom:24px;">
        <h2>Tips for Clear Photos &amp; High Accuracy</h2>
        <ul>
          <li>Use bright, even lighting and avoid harsh flash glare or hand shadows across Tamil lines.</li>
          <li>Keep the page flat and hold your camera parallel to the text so lines stay horizontal.</li>
          <li>Focus sharply on the text so vowel markers and dot marks (புள்ளி) remain crisp.</li>
          <li>Crop extra background borders around the text area before uploading.</li>
        </ul>
      </section>
      <section aria-label="Handwritten vs Printed" style="margin-bottom:24px;">
        <h2>Handwritten vs. Printed Tamil Text</h2>
        <p>Printed Tamil text—including school textbooks, Tamil newspapers, magazines, government circulars, receipts, and typed office documents—achieves the highest accuracy because character shapes are uniform and cleanly spaced. Both the AI Vision engine and Local Tesseract handle printed Tamil fonts reliably.</p>
        <p>Handwritten Tamil notes vary widely depending on handwriting style. Neat, clearly spaced block handwriting with distinct vowel strokes works best with AI Vision mode selected, while rushed or overlapping cursive notes may need a quick review in the editor afterward.</p>
        <h2>How to Copy Extracted Tamil Text into MS Word or WhatsApp</h2>
        <p>Once extraction finishes, your Tamil text appears in an editable preview box with word and character counts. Click Copy Text to copy standard UTF-8 Tamil Unicode text to your clipboard and paste directly into Microsoft Word, Google Docs, WhatsApp, or Gmail without garbled symbols. You can also click Open in Tanglish Editor to format headings, fix spelling, or export as a printable PDF document.</p>
      </section>`,
    faqs: [
      {
        q: 'Is Tamil OCR free to use without login?',
        a: 'Yes. You can scan up to 3 Tamil images every day without logging in. Sign in with Google anytime to unlock 30 free scans per day.'
      },
      {
        q: 'Which image formats does Usil AI Tamil OCR support?',
        a: 'You can upload JPG, JPEG, PNG, WEBP, and BMP images up to 15 MB each, including multiple images in one batch.'
      },
      {
        q: 'Does it extract both Tamil and English from the same image?',
        a: 'Yes. Both AI Vision and our Tamil+English OCR engine recognize bilingual pages containing mixed Tamil and English words, numbers, and dates.'
      },
      {
        q: 'Can I paste the extracted Tamil text into MS Word?',
        a: 'Yes. Usil AI outputs standard UTF-8 Tamil Unicode text, so it pastes cleanly into Microsoft Word, Google Docs, WhatsApp, and any modern app.'
      },
      {
        q: 'Can it read handwritten Tamil notes?',
        a: 'Neat, clearly written Tamil notes can be extracted using AI Vision mode, though printed Tamil books, newspapers, and PDFs always deliver the highest accuracy.'
      }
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
    title: 'Tamil Audio to Text – Free Speech to Text Online | Usil AI',
    description: 'Upload a Tamil recording and get the text. Free Tamil speech to text for interviews, classes, voice notes and videos. Mixed Tamil-English works.',
    keywords: 'tamil audio to text, tamil speech to text, transcribe tamil audio, tamil dictation',
    h1: 'Tamil Audio to Text',
    intro: 'Upload a Tamil recording and get the text. Free Tamil speech to text for interviews, classes, voice notes and videos. Mixed Tamil-English works.',
    features: [
      'Real-time Tamil speech recognition (ta-IN) via live microphone',
      'Upload MP3, WAV, M4A, OGG, WEBM, and AAC audio files for Tamil transcription',
      'Try 2 free minutes daily without login, plus instant English translation alongside Tamil text'
    ],
    extraHtml: `
      <section aria-label="Convert Spoken Tamil" style="margin-bottom:24px;">
        <h2>Convert Spoken Tamil Audio into Editable Text</h2>
        <p>Whether you are a journalist transcribing an interview, a student turning recorded classes into study notes, or a YouTube creator converting voiceovers into Tamil captions, manual transcription takes hours. Usil AI listens to Tamil speech and converts it directly into clean UTF-8 Tamil Unicode text—ready to copy, edit, translate into English, or export into your document editor.</p>
      </section>
      <section aria-label="Supported Audio Formats and Limits" style="margin-bottom:24px;">
        <h2>Supported Audio File Types &amp; Daily Length Limits</h2>
        <ul>
          <li>Supported Formats: MP3, WAV, M4A, OGG, WEBM, and AAC audio files plus live microphone dictation.</li>
          <li>Free Trial Without Login: Transcribe up to 2 minutes (120 seconds) of Tamil audio every day with no sign-up required.</li>
          <li>Signed-In Allowance: Sign in with Google for free to unlock up to 30 minutes of daily audio transcription.</li>
        </ul>
      </section>
      <section aria-label="Accuracy Tips" style="margin-bottom:24px;">
        <h2>Tips for High Tamil Speech-to-Text Accuracy</h2>
        <ul>
          <li>Record in a quiet room with the microphone 15–25 cm from the speaker to reduce echo and background noise.</li>
          <li>Keep one speaker talking at a time during interviews and classes for cleaner sentence breaks.</li>
          <li>Speak at a clear, natural pace so retroflex Tamil sounds (ழ, ள, ண) are captured accurately.</li>
        </ul>
        <h2>Mixed Tamil-English Speech &amp; Instant Translation</h2>
        <p>Everyday spoken Tamil naturally mixes English words for technical terms, names, and subjects. Usil AI handles mixed Tamil-English speech cleanly and includes an optional English Translation output box.</p>
      </section>`,
    faqs: [
      {
        q: 'Can I try Tamil audio to text without creating an account?',
        a: 'Yes. You can record or transcribe up to 2 minutes of Tamil audio every day without logging in. Sign in with Google for free to unlock 30 minutes per day.'
      },
      {
        q: 'Which audio file formats are supported?',
        a: 'Usil AI supports MP3, WAV, M4A, OGG, WEBM, and AAC audio files, as well as live microphone recording in Chrome and modern browsers.'
      },
      {
        q: 'Does it work for mixed Tamil and English (Tanglish) speech?',
        a: 'Yes. Natural Tamil speech that includes common English words, names, and technical terms is supported, and you can also generate an English translation alongside the Tamil text.'
      },
      {
        q: 'Can I edit or download the transcribed Tamil text?',
        a: 'Yes. You can edit the transcript directly on the page, copy it to your clipboard in one click, or open it in the Tamil editor to format and export as a PDF.'
      },
      {
        q: 'Does Tamil speech to text work on mobile phones?',
        a: 'Yes. You can upload WhatsApp voice notes or record directly from your Android or iPhone browser and copy the Tamil Unicode output immediately.'
      }
    ]
  },
  {
    route: '/tamil-voice-typing',
    title: 'Tamil Voice Typing – Speak and Type Tamil Online | Usil AI',
    description: 'Speak in Tamil and see it typed instantly. Free Tamil voice typing in your browser – copy to WhatsApp, Word or email.',
    keywords: 'tamil voice typing, speak in tamil to type, tamil speech typing online, tamil dictation',
    h1: 'Tamil Voice Typing',
    intro: 'Speak in Tamil and see it typed instantly. Free Tamil voice typing in your browser – copy to WhatsApp, Word or email.',
    features: [
      'Click the microphone button and speak Tamil hands-free',
      'Works on Google Chrome (desktop & Android) and Microsoft Edge',
      'Copy UTF-8 Tamil Unicode text straight to WhatsApp, Word, or email'
    ],
    extraHtml: `
      <section style="margin-top:24px;">
        <h2>Browser Microphone Permissions &amp; Compatibility</h2>
        <ul>
          <li><strong>Allow Microphone Access:</strong> Click the microphone button and select Allow when prompted. If blocked earlier, open site settings in the address bar and enable Microphone.</li>
          <li><strong>Chrome &amp; Android Support:</strong> Live Tamil (ta-IN) voice typing works on Google Chrome on desktop and Android, plus Microsoft Edge.</li>
          <li><strong>Accuracy Tips:</strong> Speak clearly at a natural pace in a quiet room and pause briefly between sentences.</li>
        </ul>
      </section>`,
    faqs: [
      {
        q: 'Does Tamil voice typing work on Android phones?',
        a: 'Yes. Open this page in Google Chrome on Android, tap the microphone button, allow mic permission, and speak in Tamil.'
      },
      {
        q: 'Which browser works best for Tamil voice typing?',
        a: 'Google Chrome (desktop and Android) and Microsoft Edge provide the most reliable live Tamil (ta-IN) speech recognition.'
      },
      {
        q: 'What should I do if the microphone button says permission denied?',
        a: 'Click the site settings icon next to the URL in your browser address bar, change Microphone permission to Allow, and refresh the page.'
      },
      {
        q: 'Is Tamil voice typing free to use?',
        a: 'Yes. Live Tamil voice typing in your browser is free to use with no software installation.'
      },
      {
        q: 'Can I copy the typed Tamil text to WhatsApp or MS Word?',
        a: 'Yes. The output is standard UTF-8 Tamil Unicode text that you can copy and paste into WhatsApp, MS Word, Google Docs, or email.'
      }
    ]
  },
  {
    route: '/tamil-subtitle-generator',
    title: 'Tamil Subtitle Generator – Free SRT & VTT | Usil AI',
    description: 'Make Tamil subtitles for your videos automatically. Edit the text and timing, then download SRT or VTT for YouTube, Instagram and Facebook.',
    keywords: 'tamil subtitle generator, auto subtitles for tamil video, tamil srt generator, tamil captions',
    h1: 'Tamil Subtitle Generator',
    intro: 'Make Tamil subtitles for your videos automatically. Edit the text and timing, then download SRT or VTT for YouTube, Instagram and Facebook.',
    features: [
      'Generate timed Tamil subtitle cues with custom start and end durations',
      'Export standards-compliant SRT, VTT, and ASS subtitle files',
      'Built-in Tamil grammar verification before download'
    ],
    extraHtml: `
      <section aria-label="How to Create Tamil Subtitles" style="margin-bottom:24px;">
        <h2>How to Create Tamil Subtitles for Any Video</h2>
        <p>Adding accurate Tamil captions to your videos increases watch time and makes your content accessible on YouTube, Instagram Reels, and Facebook. Paste your Tamil script or audio transcript, set your video duration, and generate properly timed subtitle cues in seconds.</p>
        <h2>Step-by-Step: Edit Timing &amp; Download SRT or VTT</h2>
        <ul>
          <li>Paste your Tamil lines or transcribe your video audio using Tamil Audio to Text.</li>
          <li>Set start and end timing and run the built-in Tamil grammar check.</li>
          <li>Preview SRT or VTT format and click Download to save your .srt, .vtt, or .ass file.</li>
        </ul>
        <h2>How to Add SRT / VTT Subtitles to YouTube, Instagram &amp; Facebook</h2>
        <p>Upload your .srt file directly in YouTube Studio → Subtitles, import it into CapCut, Premiere Pro, or DaVinci Resolve for Instagram Reels, or upload to Meta Business Suite for Facebook videos.</p>
      </section>`,
    faqs: [
      {
        q: 'What is the difference between SRT and VTT subtitle files?',
        a: 'SRT (SubRip) is supported by YouTube, Facebook, Premiere Pro, CapCut, and DaVinci Resolve. WebVTT (.vtt) is designed for HTML5 web video players and online courses. Usil AI lets you download both.'
      },
      {
        q: 'Is the Tamil subtitle generator free to use?',
        a: 'Yes. You can create, edit, copy, and download Tamil SRT, VTT, and ASS subtitle files for free with no watermark.'
      },
      {
        q: 'Can I upload the downloaded SRT file directly to YouTube?',
        a: 'Yes. Usil AI exports standard UTF-8 SRT files with valid sequential timestamps that YouTube Studio accepts directly.'
      },
      {
        q: 'Can I check Tamil spelling in my subtitles before downloading?',
        a: 'Yes. Use the built-in grammar check inside the subtitle generator before exporting your final SRT or VTT file.'
      }
    ]
  },
  {
    route: '/tamil-grammar-checker',
    title: 'Tamil Grammar & Spell Checker – Free Online | Usil AI',
    description: 'Check Tamil spelling and grammar in seconds. Fix ல, ழ, ள mix-ups, sandhi and verb errors with clear suggestions. Free Tamil grammar checker.',
    keywords: 'tamil grammar checker, tamil spell checker, tamil sandhi checker, tamil proofreading',
    h1: 'Tamil Grammar and Spell Checker',
    intro: 'Check Tamil spelling and grammar in seconds. Fix ல, ழ, ள mix-ups, sandhi (புணர்ச்சி), and verb agreement errors with clear suggestions.',
    features: [
      'Catch ல, ழ, ள and ன, ண, ந consonant mix-ups from context',
      'Fix Tamil sandhi (புணர்ச்சி / ஒற்று மிகுதல்) and verb agreement errors',
      'View clear before-and-after corrections and apply them in one click'
    ],
    extraHtml: `
      <section style="margin-top:24px;">
        <h2>What the Tamil Grammar Checker Catches</h2>
        <ul>
          <li><strong>ல, ழ, ள &amp; ன, ண, ந Spelling Mix-ups:</strong> Detects commonly confused retroflex and alveolar consonants based on sentence context (such as வழி vs வலி, பழம் vs பலம்).</li>
          <li><strong>Sandhi &amp; Vallinam Doubling (ஒற்று மிகுதல்):</strong> Fixes missing or extra hard consonants (க், ச், த், ப்) between words, such as அந்த பக்கம் → அந்தப் பக்கம்.</li>
          <li><strong>Verb Agreement (திணை, பால், எண், இடம்):</strong> Checks subject-verb agreement for singular, plural, gender, and tense endings.</li>
        </ul>
      </section>
      <section style="margin-top:24px;">
        <h2>Before &amp; After Examples</h2>
        <ul>
          <li><strong>ல / ழ / ள:</strong> நான் இன்று வலி தெரியாமல் நின்றேன் → நான் இன்று வழி தெரியாமல் நின்றேன்.</li>
          <li><strong>Sandhi:</strong> அந்த புத்தகம் மேசையில் உள்ளது → அந்தப் புத்தகம் மேசையில் உள்ளது.</li>
          <li><strong>Verb Agreement:</strong> மாணவர்கள் பள்ளிக்கு சென்றான் → மாணவர்கள் பள்ளிக்குச் சென்றார்கள்.</li>
        </ul>
      </section>`,
    faqs: [
      {
        q: 'Does the Tamil grammar checker fix ல, ழ, ள and ன, ண, ந mistakes?',
        a: 'Yes. It analyzes sentence context to catch confused Tamil letters like ல/ழ/ள, ன/ண/ந, and ர/ற and suggests the right word.'
      },
      {
        q: 'Does it check Tamil sandhi (புணர்ச்சி / ஒற்று மிகுதல்) rules?',
        a: 'Yes. It checks where hard consonants (க், ச், த், ப்) should be added or removed between words and explains each correction.'
      },
      {
        q: 'Can I paste Tanglish text into the grammar checker?',
        a: 'Yes. You can paste either Tamil Unicode text or Tanglish text, or convert Tanglish first using the Tanglish to Tamil Converter.'
      },
      {
        q: 'Is the Tamil grammar and spell checker free?',
        a: 'Yes. You can check Tamil spelling and grammar online for free directly in your browser without installing any software.'
      },
      {
        q: 'Can I apply the corrected Tamil text directly to the editor?',
        a: 'Yes. Once the suggestions appear, you can copy the corrected Tamil text or apply it straight into the Usil AI editor.'
      }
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

  const faqs = item.faqs && item.faqs.length
    ? item.faqs
    : [
        {
          q: 'How does Usil AI convert Tanglish to Tamil?',
          a: 'Usil AI uses an AI-powered phonetic transliteration engine backed by 63,000+ Tamil dictionary words and transformer reranking to convert phonetic English into grammatically accurate Tamil script in real time.'
        },
        {
          q: 'Is Usil AI free to use online?',
          a: 'Yes, Usil AI is free to use online for Tanglish to Tamil typing, Tamil OCR image extraction, speech-to-text transcription, and subtitle generation.'
        }
      ]

  const faqHtml = faqs
    .map(
      (f) => `        <h3 style="font-size:16px;font-weight:600;margin:0 0 6px 0;">${escapeHtml(f.q)}</h3>
        <p style="font-size:15px;line-height:1.6;color:#475569;margin:0 0 14px 0;">${escapeHtml(f.a)}</p>`
    )
    .join('\n')

  return `
  <div id="app">
    <header style="border-bottom:1px solid #e2e8f0;background:#ffffff;padding:14px 24px;">
      <nav aria-label="Primary navigation" style="max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;font-family:Inter,'Noto Sans Tamil',sans-serif;">
        <a href="/" style="font-weight:800;font-size:18px;color:#0f172a;text-decoration:none;">Usil AI</a>
        <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:14px;">
          <a href="/tanglish-to-tamil/" style="color:#334155;text-decoration:none;">Tanglish to Tamil</a>
          <a href="/tamil-to-tanglish/" style="color:#334155;text-decoration:none;">Tamil to Tanglish</a>
          <a href="/tamil-typewriter-keyboard/" style="color:#334155;text-decoration:none;">Tamil Typewriter Keyboard</a>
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
      ${item.extraHtml || ''}
      <section aria-label="Frequently Asked Questions">
        <h2 style="font-size:20px;font-weight:700;margin:0 0 12px 0;">Frequently Asked Questions</h2>
${faqHtml}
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

        if (item.faqs && item.faqs.length) {
          const faqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: item.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.a
              }
            }))
          }
          html = html.replace(
            '</head>',
            `  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n</head>`
          )
        }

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
