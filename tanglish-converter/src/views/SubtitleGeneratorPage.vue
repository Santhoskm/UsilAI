<template>
  <div class="tool-page-container">
    <div class="tool-page-header">
      <router-link to="/" class="back-pill-btn">
        <span class="back-arrow">←</span>
        <span>Back to Home</span>
      </router-link>

      <div class="tool-header-content">
        <div class="tool-badge-pill sub-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <line x1="6" y1="15" x2="10" y2="15"/>
            <line x1="14" y1="15" x2="18" y2="15"/>
            <line x1="6" y1="11" x2="18" y2="11"/>
          </svg>
          <span>SRT &amp; VTT Subtitles</span>
        </div>
        <h1 class="tool-page-title">Tamil Subtitle Generator</h1>
        <p class="tool-page-subtitle">
          Make Tamil subtitles for your videos automatically. Edit the text and timing, run Tamil grammar checks, and download SRT or VTT files for YouTube, Instagram, and Facebook.
        </p>
      </div>
    </div>

    <!-- Tool on Top -->
    <div class="tool-page-body">
      <TamilSubtitleGenerator @subtitles-generated="handleSubtitlesGenerated" />
    </div>

    <!-- Comprehensive SEO Guide & FAQ Below Tool -->
    <article class="seo-guide-section">
      <section class="guide-block">
        <h2>How to Create Tamil Subtitles for Any Video</h2>
        <p>
          Adding accurate Tamil captions to your videos increases watch time, helps viewers in noisy environments, and makes your content accessible on YouTube, Instagram Reels, and Facebook. With Usil AI's Tamil Subtitle Generator, you can paste your Tamil script or audio transcript, set your video duration, and generate properly timed subtitle cues in seconds.
        </p>
      </section>

      <section class="guide-block">
        <h2>Step-by-Step: Edit Timing &amp; Download SRT or VTT</h2>
        <ul class="tips-list">
          <li><strong>1. Paste or Transcribe Your Video Text:</strong> Enter your Tamil lines (or transcribe your video audio first using our <router-link to="/tamil-audio-to-text/">Tamil Audio to Text</router-link> tool) into the subtitle box above.</li>
          <li><strong>2. Set Start &amp; End Timing:</strong> Adjust the video start and end seconds so cues match your video timeline cleanly, and run the built-in Tamil grammar check to polish spelling before exporting.</li>
          <li><strong>3. Preview &amp; Download SRT / VTT:</strong> Switch between the <strong>SRT</strong> and <strong>VTT</strong> preview tabs, then click <strong>Download</strong> to save your <code>.srt</code>, <code>.vtt</code>, or <code>.ass</code> subtitle file.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>How to Add SRT / VTT Subtitles to YouTube, Instagram &amp; Facebook</h2>
        <ul class="tips-list">
          <li><strong>YouTube &amp; YouTube Shorts:</strong> Open <strong>YouTube Studio → Subtitles</strong>, select your video, click <strong>Add Language → Tamil</strong>, and choose <strong>Upload file → With timing</strong> to upload your <code>.srt</code> file.</li>
          <li><strong>Instagram Reels &amp; Video Editors:</strong> Import the downloaded <code>.srt</code> file directly into CapCut, Premiere Pro, or DaVinci Resolve to style and burn Tamil captions onto your Reels.</li>
          <li><strong>Facebook &amp; Web Players:</strong> Upload your <code>.srt</code> file inside Meta Business Suite or use the <code>.vtt</code> file for HTML5 web video players and online courses.</li>
        </ul>
      </section>

      <section class="guide-block">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          <div class="faq-item">
            <h3>What is the difference between SRT and VTT subtitle files?</h3>
            <p>
              SRT (SubRip) is the universal format supported by YouTube, Facebook, Premiere Pro, CapCut, and DaVinci Resolve. WebVTT (.vtt) is designed for HTML5 web video players and online learning platforms. Usil AI lets you download both formats.
            </p>
          </div>
          <div class="faq-item">
            <h3>Is the Tamil subtitle generator free to use?</h3>
            <p>
              Yes. You can create, edit, copy, and download Tamil SRT, VTT, and ASS subtitle files for free with no watermark.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I upload the downloaded SRT file directly to YouTube?</h3>
            <p>
              Yes. Usil AI exports standard UTF-8 SRT files with valid sequential timestamps (<code>00:00:00,000 --&gt; 00:00:03,000</code>), which YouTube Studio accepts directly.
            </p>
          </div>
          <div class="faq-item">
            <h3>Can I check Tamil spelling in my subtitles before downloading?</h3>
            <p>
              Yes. Use the built-in grammar check inside the subtitle generator to catch Tamil spelling or sandhi errors before exporting your final SRT or VTT file.
            </p>
          </div>
          <div class="faq-item">
            <h3>How do I turn a spoken Tamil video into subtitles?</h3>
            <p>
              First extract the spoken Tamil text with our Tamil Audio to Text tool, then paste the transcript into the Tamil Subtitle Generator to split and export timed SRT or VTT cues.
            </p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import TamilSubtitleGenerator from '@/components/TamilSubtitleGenerator.vue'

const handleSubtitlesGenerated = () => {}
</script>

<style scoped>
.tool-page-container {
  max-width: 1350px;
  margin: 0 auto;
  padding: 36px 24px 72px 24px;
}

.tool-page-header {
  margin-bottom: 32px;
}

.back-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--toolbar-btn-bg);
  border: 1px solid var(--toolbar-border);
  color: var(--text-sub);
  padding: 8px 16px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  transition: all 0.2s;
  margin-bottom: 20px;
}

.back-pill-btn:hover {
  color: var(--text-main);
  background: var(--toolbar-btn-hover);
  transform: translateX(-2px);
}

.tool-header-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tool-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.sub-badge {
  background: #fce7f3;
  border: 1px solid #fbcfe8;
  color: #be185d;
}

.tool-page-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0;
  color: var(--text-main, #0f172a);
}

.tool-page-subtitle {
  color: var(--text-sub);
  font-size: 16px;
  line-height: 1.55;
  max-width: 740px;
  margin: 0;
}

.seo-guide-section {
  margin-top: 48px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.guide-block h2 {
  font-size: 24px;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 12px 0;
  letter-spacing: -0.015em;
}

.guide-block p {
  font-size: 15.5px;
  line-height: 1.75;
  color: #475569;
  margin: 0 0 12px 0;
}

.tips-list {
  margin: 8px 0 0 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: #475569;
  font-size: 15.5px;
  line-height: 1.7;
}

.tips-list a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
}

.tips-list a:hover {
  text-decoration: underline;
}

.tips-list code,
.faq-item code {
  background: #f1f5f9;
  color: #be185d;
  padding: 2px 6px;
  border-radius: 5px;
  font-size: 13.5px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 12px;
}

.faq-item {
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.faq-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.faq-item h3 {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 6px 0;
}

.faq-item p {
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
}

@media (max-width: 768px) {
  .tool-page-title {
    font-size: 28px;
  }
  .seo-guide-section {
    padding: 24px 18px;
  }
}
</style>
