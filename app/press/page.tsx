import { SiteLink as Link } from "@/app/components/SiteLink";
import type { Metadata } from "next";
import Image from "next/image";
import { AcquisitionFooter, AcquisitionHeader } from "@/app/components/AcquisitionChrome";
import { JsonLd } from "@/app/components/JsonLd";
import { APP_STORE_LINKS, APP_STORE_URL, GOOGLE_PLAY_URL, GITHUB_URL, PRIVACY_EN_URL, RELEASE_UPDATED, RELEASE_VERSION, absoluteUrl, assetPath } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "GuitarTool Press Kit | Product Facts, Images & Contact",
  description: "Official GuitarTool press kit: App Store 1.1.6 adds a Lock Screen metronome and Apple Watch face complications. Google Play is now Android and Wear OS 1.1.6. Free offline tools, no subscription.",
  alternates: { canonical: absoluteUrl("/press/") },
  openGraph: { title: "GuitarTool Official Press Kit", description: "Official GuitarTool press kit: App Store 1.1.6 adds a Lock Screen metronome and Apple Watch face complications. Google Play is now Android and Wear OS 1.1.6. Free offline tools, no subscription.", url: absoluteUrl("/press/"), type: "website", images: [{ url: absoluteUrl("/en-watch-tuner.jpg"), width: 416, height: 496, alt: "GuitarTool Apple Watch tuner preview" }] },
  twitter: { card: "summary_large_image", title: "GuitarTool Official Press Kit", description: "Official GuitarTool press kit: App Store 1.1.6 adds a Lock Screen metronome and Apple Watch face complications. Google Play is now Android and Wear OS 1.1.6. Free offline tools, no subscription.", images: [absoluteUrl("/en-watch-tuner.jpg")] },
};

const assets = [
  { title: "1.1.5 Themes \u00b7 English", file: "/release-1.1.5/en-themes.webp", preview: "/release-1.1.5/en-themes.webp", detail: "WebP · App Store production artwork · 1.1.5", width: 660, height: 1434 },
  { title: "1.1.5 Rhythm training \u00b7 English", file: "/release-1.1.5/en-training.webp", preview: "/release-1.1.5/en-training.webp", detail: "WebP · App Store production artwork · 1.1.5", width: 660, height: 1434 },
  { title: "1.1.5 Themes \u00b7 Chinese", file: "/release-1.1.5/zh-themes.webp", preview: "/release-1.1.5/zh-themes.webp", detail: "WebP · App Store production artwork · 1.1.5", width: 660, height: 1434 },
  { title: "1.1.5 Rhythm training \u00b7 Chinese", file: "/release-1.1.5/zh-training.webp", preview: "/release-1.1.5/zh-training.webp", detail: "WebP · App Store production artwork · 1.1.5", width: 660, height: 1434 },
  { title: "1.1.4 Themes \u00b7 English", file: "/release-1.1.4/en-themes.webp", preview: "/release-1.1.4/en-themes.webp", detail: "WebP · App Store production artwork · 1.1.4", width: 660, height: 1434 },
  { title: "1.1.4 Product overview \u00b7 English", file: "/release-1.1.4/en-hero.webp", preview: "/release-1.1.4/en-hero.webp", detail: "WebP · App Store production artwork · 1.1.4", width: 660, height: 1434 },
  { title: "1.1.4 Rhythm training \u00b7 English", file: "/release-1.1.4/en-training.webp", preview: "/release-1.1.4/en-training.webp", detail: "WebP · App Store production artwork · 1.1.4", width: 660, height: 1434 },
  { title: "1.1.4 Themes \u00b7 Chinese", file: "/release-1.1.4/zh-themes.webp", preview: "/release-1.1.4/zh-themes.webp", detail: "WebP · App Store production artwork · 1.1.4", width: 660, height: 1434 },
  { title: "1.1.4 Product overview \u00b7 Chinese", file: "/release-1.1.4/zh-hero.webp", preview: "/release-1.1.4/zh-hero.webp", detail: "WebP · App Store production artwork · 1.1.4", width: 660, height: 1434 },
  { title: "1.1.4 Rhythm training \u00b7 Chinese", file: "/release-1.1.4/zh-training.webp", preview: "/release-1.1.4/zh-training.webp", detail: "WebP · App Store production artwork · 1.1.4", width: 660, height: 1434 },
  { title: "1.1.2 rhythm training · English", file: "/release-1.1.2/en-training.webp", preview: "/release-1.1.2/en-training.webp", detail: "WebP · real App Store preview · 1.1.2", width: 660, height: 1434 },
  { title: "1.1.2 rhythm training · Chinese", file: "/release-1.1.2/zh-training.webp", preview: "/release-1.1.2/zh-training.webp", detail: "WebP · real App Store preview · 1.1.2", width: 660, height: 1434 },
  { title: "Jade Resonance · Chinese interface", file: "/release-1.1.2/jade-resonance-zh.webp", preview: "/release-1.1.2/jade-resonance-zh.webp", detail: "WebP · real native metronome · introduced in 1.1.2", width: 660, height: 1435 },
  { title: "App icon", file: "/app-icon.png", preview: "/app-icon.png", detail: "PNG · square icon", width: 1024, height: 1024 },
  { title: "Social preview", file: "/og.png", preview: "/og.png", detail: "PNG · 1200 × 630", width: 1200, height: 630 },
  { title: "Metronome interface", file: "/en-metronome.webp", preview: "/en-metronome.webp", detail: "WebP · English UI", width: 833, height: 1800 },
  { title: "Tuner interface", file: "/en-tuner.webp", preview: "/en-tuner.webp", detail: "WebP · English UI", width: 833, height: 1800 },
  { title: "Chord library", file: "/en-chords.webp", preview: "/en-chords.webp", detail: "WebP · English UI", width: 833, height: 1800 },
  { title: "Chord card preview", file: "/en-chord-card-share.webp", preview: "/en-chord-card-share.webp", detail: "WebP · English UI · save & share flow", width: 833, height: 1800 },
  { title: "Devices", file: "/en-devices.webp", preview: "/en-devices.webp", detail: "WebP · iPhone, iPad & Watch", width: 833, height: 1800 },
  { title: "Apple Watch tuner · English", file: "/en-watch-tuner.jpg", preview: "/en-watch-tuner.jpg", detail: "JPEG · 1.1.1 App Store preview · English", width: 416, height: 496 },
  { title: "Apple Watch tuner · Chinese", file: "/zh-watch-tuner.jpg", preview: "/zh-watch-tuner.jpg", detail: "JPEG · 1.1.1 App Store preview · 简体中文", width: 416, height: 496 },
  { title: "Luthier Atlas theme", file: "/en-luthier-atlas.webp", preview: "/en-luthier-atlas.webp", detail: "WebP · English UI · version 1.1.0", width: 833, height: 1809 },
  { title: "Chord cards · English social", file: "/media-kit/social/guitartool-chord-cards-en-1200x630.png", preview: "/media-kit/social/guitartool-chord-cards-en-1200x630.png", detail: "PNG · 1200 × 630 · English", width: 1200, height: 630 },
  { title: "Chord cards · Chinese social", file: "/media-kit/social/guitartool-chord-cards-zh-Hans-1200x630.png", preview: "/media-kit/social/guitartool-chord-cards-zh-Hans-1200x630.png", detail: "PNG · 1200 × 630 · 简体中文", width: 1200, height: 630 },
] as const;

const fullVideos = [
  { title: "English full introduction · landscape", file: "/media-kit/video/GuitarTool-Full-Intro-en-854x480.mp4", detail: "MP4 · H.264 · 854 × 480 · 36 seconds · web edition", orientation: "landscape" },
  { title: "English full introduction · portrait", file: "/media-kit/video/GuitarTool-Full-Intro-en-480x854.mp4", detail: "MP4 · H.264 · 480 × 854 · 36 seconds · web edition", orientation: "portrait" },
  { title: "Simplified Chinese full introduction · landscape", file: "/media-kit/video/GuitarTool-Full-Intro-zh-Hans-854x480.mp4", detail: "MP4 · H.264 · 854 × 480 · 36 seconds · web edition", orientation: "landscape" },
  { title: "Simplified Chinese full introduction · portrait", file: "/media-kit/video/GuitarTool-Full-Intro-zh-Hans-480x854.mp4", detail: "MP4 · H.264 · 480 × 854 · 36 seconds · web edition", orientation: "portrait" },
] as const;

export default function PressKitPage() {
  return (
    <main className="acqPage pressPage" lang="en">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "GuitarTool", softwareVersion: RELEASE_VERSION, dateModified: RELEASE_UPDATED, description: "Offline core practice tools for guitar and ukulele. Public App Store version 1.1.6; public Google Play version is now Android and Wear OS 1.1.6. No ads, account or subscription.", url: absoluteUrl("/"), downloadUrl: APP_STORE_URL, applicationCategory: "MusicApplication", operatingSystem: "iOS 17+, iPadOS 17+, watchOS 10+, Android, Wear OS", featureList: ["Real-time tuner for seven instrument families", "Apple Watch guitar, ukulele, bass and chromatic tuner", "20–500 BPM practice metronome with offline Chinese voice counting and current-BPM preview", "Extra-large portrait Home Screen widget on iOS 27+ when offered by the system", "Lock Screen metronome in 1.1.6 and Apple Watch face complications for tempo and time signature", "Extra-large landscape iPad widget since 1.1.5 when the system and device offer it", "Silent bars and up to six tempo stages", "Twelve one-time themes on the App Store, including Kinetic Garden and Pocket Jazz Theater", "Rear-flash beat cues for all main beats or accents only, with three intensities", "19,244 guitar and ukulele fingerings", "Chord-card preview, Photos save and system sharing", "Apple Watch metronome: approved background route continues; foreground fallback stops when inactive", "Large Home Screen widget subdivisions and Swing", "13 interface languages"], author: { "@type": "Organization", name: "Shanghai Qishan Cultural Communication Co., Ltd." }, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
      <JsonLd data={[
        ...fullVideos.map((video) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: video.title, description: "A 36-second full introduction to GuitarTool's tuner, metronome, chord cards, widgets and multi-device experience.", thumbnailUrl: absoluteUrl("/media-kit/social/guitartool-chord-cards-en-1200x630.png"), uploadDate: "2026-08-28", duration: "PT36S", contentUrl: absoluteUrl(video.file) })),
        { "@context": "https://schema.org", "@type": "VideoObject", name: "GuitarTool 24-second social preview", description: "A concise vertical preview of GuitarTool's offline metronome, tuner, chord library and shareable chord cards.", thumbnailUrl: absoluteUrl("/media-kit/social/guitartool-chord-cards-en-1200x630.png"), uploadDate: "2026-08-27", duration: "PT24S", contentUrl: absoluteUrl("/media-kit/video/GuitarTool-Social-Preview-en-1080x1920.mp4") },
        { "@context": "https://schema.org", "@type": "ImageObject", name: "GuitarTool chord-card social preview", contentUrl: absoluteUrl("/media-kit/social/guitartool-chord-cards-en-1200x630.png"), width: 1200, height: 630, caption: "GuitarTool chord-card preview, Photos save and image sharing.", creator: { "@type": "Person", name: "Zhichao Wei" }, creditText: "GuitarTool official media kit", acquireLicensePage: absoluteUrl("/press/") },
      ]} />
      <AcquisitionHeader language="en" />
      <section className="pressHero shell">
        <p className="acqEyebrow">OFFICIAL PRESS KIT · UPDATED 14 DECEMBER 2026</p>
        <h1>GuitarTool keeps core practice tools <em>focused, private and offline.</em></h1>
        <p>Verified product facts, downloadable visual assets and direct links for journalists, educators, reviewers and creators.</p>
        <div><a className="primaryButton" href={APP_STORE_LINKS.press}>View on the App Store <span>↗</span></a><a className="textCta" href={GOOGLE_PLAY_URL}>Get it on Google Play <span>↗</span></a><a className="textCta" href="mailto:weizhichao1027@gmail.com">Contact the developer <span>→</span></a></div>
      </section>

      <section className="pressFacts shell">
        <div><p className="acqEyebrow">ONE-SENTENCE DESCRIPTION</p><h2>GuitarTool is a free, ad-free practice toolkit for guitar and ukulele: offline tuner, metronome and chords, four free looks, and separate one-time themes. App Store 1.1.6 adds a Lock Screen metronome and Watch face complications. Google Play is now Android and Wear OS 1.1.6.</h2></div>
        <dl>
          <div><dt>App Store</dt><dd>1.1.6 · public lookup currentVersionReleaseDate 13 December 2026, 16:56 UTC, which is 00:56 on 14 December, China time. The lookup has no build number.</dd></div>
          <div><dt>Google Play</dt><dd>Android and Wear OS 1.1.6 · public Google Play page seen 31 December 2026 (page update date 14 December 2026). The 1.1.5 phone (6) and Wear OS (1000004) packages were published on 27 November 2026.</dd></div>
          <div><dt>Platforms</dt><dd>iPhone and iPad: iOS 17+ · Apple Watch: watchOS 10+ · Android and Wear OS via Google Play</dd></div>
          <div><dt>Voice counting</dt><dd>Chinese audio on iPhone/iPad in all interface languages · offline · optional</dd></div>
          <div><dt>Widgets</dt><dd>Lock Screen in 1.1.6: circular, rectangular or inline tempo · Watch face: tempo and time signature · portrait extra-large: iOS 27+ when offered · landscape extra-large iPad: since 1.1.5 when the system offers that size</dd></div>
          <div><dt>Price</dt><dd>Free download · no subscription · four basic looks free · themes sold once each · store shows the price</dd></div>
          <div><dt>Languages</dt><dd>13 interface languages</dd></div>
          <div><dt>Privacy</dt><dd>No account, ads, analytics or audio uploads</dd></div>
          <div><dt>Developer contact</dt><dd>Zhichao Wei</dd></div>
          <div><dt>App Store seller</dt><dd>Shanghai Qishan Cultural Communication Co., Ltd.</dd></div>
          <div><dt>App Store ID</dt><dd>6761914163</dd></div>
        </dl>
      </section>

      <section className="pressNumbers shell">
        <div><strong>20–500</strong><span>BPM range</span></div><div><strong>19,244</strong><span>guitar & ukulele fingerings</span></div><div><strong>7</strong><span>tuner instrument families</span></div><div><strong>13</strong><span>interface languages</span></div>
      </section>

      <section className="pressStory shell" id="release-1-1-6">
        <div><p className="acqEyebrow">PUBLIC APP STORE VERSION · 1.1.6</p><h2>A Lock Screen metronome, and the tempo on the Watch face.</h2></div>
        <div><p>On 14 December 2026, Apple’s public lookup returned version 1.1.6 for both the US and China storefronts. The recorded <a href="https://itunes.apple.com/lookup?id=6761914163&amp;country=us">currentVersionReleaseDate</a> is 13 December 2026 at 16:56:10 UTC, which is 00:56:10 on 14 December, China time. The lookup does not include a build number. There is no separate App Store Connect approval email in this update.</p><p>The public notes add a Lock Screen metronome in a circular, rectangular or inline layout. It shows the current tempo and opens the metronome when tapped. Apple Watch face complications show the tempo and time signature. Corner and rectangular complications show the meter; circular and inline show the tempo. These read settings already stored on that device and do not upload audio. The twelve one-time themes, free tools and disabled usage analytics stay as they were in 1.1.5. The store preview images were not replaced. <Link href="/en/guides/guitartool-1-1-6/">1.1.6 guide</Link>.</p><p>Google Play is now Android and Wear OS 1.1.6. A public listing fetch on 14 December 2026 still described Kinetic Garden and Pocket Jazz Theater and did not mention the Lock Screen or Watch face. Phone 1.1.5 (6) and Wear OS 1.1.5 (1000004) were the production versions checked on 29 November 2026.</p></div>
      </section>

      <section className="pressStory shell" id="release-1-1-5">
        <div><p className="acqEyebrow">PREVIOUS APP STORE VERSION · 1.1.5</p><h2>Kinetic Garden and Pocket Jazz Theater, still without a subscription.</h2></div>
        <div><p>On 18 November 2026, Apple’s public lookup returned version 1.1.5 for both the US and China storefronts. The recorded <a href="https://itunes.apple.com/lookup?id=6761914163&amp;country=us">currentVersionReleaseDate</a> is 16 November 2026 at 05:14:11 UTC, which is 13:14:11 China time. There is no separate App Store Connect approval email in the project archive for that release.</p><p>The public notes add Kinetic Garden and Pocket Jazz Theater as optional one-time themes, improve purchase, restore and cancellation handling, refine 13 languages and layouts, and add an extra-large landscape iPad Home Screen widget when the system and device offer it. Core tools and four basic looks stay free. Usage analytics stays disabled. <Link href="/en/guides/guitartool-1-1-5/">1.1.5 guide</Link> · <Link href="/en/guides/themes-and-purchases/">Theme and purchase guide</Link>.</p><p>On 29 November 2026, Play production tracks showed Android phone 1.1.5 (6) and Wear OS 1.1.5 (1000004) published on 27 November 2026 for package com.guitar123.toolbox. Kinetic Garden and Pocket Jazz Theater are separate one-time purchases on that listing too. App Store seller: Shanghai Qishan Cultural Communication Co., Ltd. Play developer name: Qishan Labs. Support: weizhichao1027@gmail.com.</p></div>
      </section>

      <section className="pressStory shell" id="release-1-1-3">
        <div><p className="acqEyebrow">EARLIER RELEASE · VERSION 1.1.4</p><h2>Three scenes from the previous App Store version.</h2></div>
        <div><p>Released October 26, 2026 at 06:14:15 China time (October 25 at 22:14:15 UTC), verified in <a href="https://itunes.apple.com/lookup?id=6761914163&amp;country=us">Apple’s public US storefront</a>. Regional availability follows the local App Store. Plush Practice Room, Oddball Rehearsal and Zero Gravity Circus are three new, separate one-time theme purchases. Four basic looks and all core tools remain free; the collection now has ten paid themes.</p><p>Version 1.1.4 improves tuning stability and recovery after audio-input interruptions, metronome tempo changes and countdowns, chord selection, playback and sharing, and restoration of the selected theme at launch. iPhone/iPad windows and large text have refined layouts. Usage analytics is disabled. <Link href="/en/guides/guitartool-1-1-4/">Release and device guide</Link> · <Link href="/en/guides/themes-and-purchases/">Theme and purchase guide</Link>.</p><p>Current artwork below comes from the 1.1.4 App Store production project, which contains real native screens and editorial device compositions. Older screenshots and videos retain their original labels. Android and Wear OS version 1.1.4 was released on 8 November 2026, verified in the public Google Play listing on 10 November. Availability follows the local Google Play store and supported device. App Store and Google Play purchases are separate.</p></div>
      </section>

      <section className="pressStory shell">
        <div><p className="acqEyebrow">INTRODUCED IN VERSION 1.1.2</p><h2>Practise through the silence, then move through your tempo stages.</h2></div>
        <div><p>Released October 7, 2026. On iPhone and iPad, Presets → Rhythm Training alternates audible and silent bars and supports up to six tempo stages: 20–500 BPM and 1–64 bars per stage. Save the configuration as a custom preset. Manual tempo changes or TAP exit staged training; with looping off, the last tempo continues.</p><p>Jade Resonance is the seventh complete theme, available to preview before a separate one-time purchase. Four basic looks and all practice tools remain free. The release improves stopping playback, audio interruptions, device changes, large text and right-to-left layouts. <a href={absoluteUrl("/en/guides/silent-bar-metronome/")}>Silent-bar guide</a> · <a href={absoluteUrl("/en/guides/staged-tempo-training/")}>Tempo-stage guide</a>.</p></div>
      </section>

      <section className="pressStory shell">
        <div><p className="acqEyebrow">INTRODUCED IN VERSION 1.1.1</p><h2>Tune from the wrist, keep the note visible and shape the beat from your Home Screen.</h2></div>
        <div><p>GuitarTool 1.1.1 adds an Apple Watch tuner with guitar, ukulele, bass and chromatic modes, note and cents feedback, and an in-tune haptic cue. Listening begins only after Start Tuning and ends when stopped, when the page changes or when the app is left; audio stays on the watch. The iPhone and iPad tuner now tracks notes more steadily and holds the last reading for about three seconds after the note ends.</p><p>During active metronome playback or tuning, the phone screen stays awake by default, with a Personalization setting that allows sleep. The large Home Screen widget gains beat, eighth, triplet, sixteenth and Swing choices that sync with the app. This release also addresses silent widget startup and audio-session reliability. <a href={absoluteUrl("/en/guides/apple-watch-tuner/")}>Read the Watch tuner guide</a>.</p></div>
      </section>

      <section className="pressStory shell">
        <div><p className="acqEyebrow">INTRODUCED IN VERSION 1.1.0</p><h2>Six complete themes turn the whole practice flow into a visual instrument.</h2></div>
        <div><p>Version 1.1.0 includes Morning Mist Studio, Lunar Radio, Paper Ensemble, Pocket Synth, Vinyl Afterhours and Luthier Atlas as separately purchasable themes in the Theme Gallery. Each complete design reaches across the tuner, metronome, chord library and share cards, and every supported page can be previewed before selection.</p><p>The six complete themes are bundled with the app but still require separate App Store purchases. Purchased themes work offline without an asset download. The four original basic looks remain visible and free.</p></div>
      </section>

      <section className="pressStory shell">
        <div><p className="acqEyebrow">INTRODUCED IN VERSION 1.0.8</p><h2>A beat you can hear, see and shape around the way you practise.</h2></div>
        <div><p>On compatible iPhones, Flash Beat can cue every main beat or accents only with the rear flash at three intensity levels. It follows main beats rather than subdivisions, carries into custom practice presets, and turns off automatically when playback stops, the screen is left or the app enters the background. It never captures images. A first-use notice explains strobe sensitivity, battery use and heat.</p><p>Version 1.0.8 also reorganises metronome settings and presets, strengthens tuner feedback and confirmation-tone reliability, improves app/widget/Watch synchronisation and background audio, refines Apple Watch layouts, and applies safer full-screen backgrounds plus accessibility and localisation fixes. Shareable chord cards remain part of the current product.</p></div>
      </section>

      <figure className="pressFeatureImage shell">
        <Image src={assetPath("/en-chord-card-share.webp")} alt="GuitarTool chord card preview, Save to Photos and Share Image interface" width={833} height={1800} sizes="(max-width: 700px) 88vw, 620px" />
        <figcaption>Official product image · English chord-card interface · available for editorial coverage.</figcaption>
      </figure>

      <section className="pressStory shell">
        <div><p className="acqEyebrow">PRODUCT STORY</p><h2>Less setup. More time with the instrument.</h2></div>
        <div><p>GuitarTool was created around a simple observation: the tools used before and during practice should not become another source of interruption. Tuning, timekeeping and chord lookup belong in one dependable flow, without advertising, feeds or a login wall.</p><p>Core tools work offline. App Store 1.1.5 keeps usage analytics disabled. Microphone audio is used only for live pitch analysis on the device; it is not saved or uploaded. The four basic looks are free. Paid theme artwork is bundled, so a purchased theme works offline. Version 1.1.5 does not initialize PostHog or send usage or diagnostic analytics events.</p><p>Historical analytics-enabled test builds are distinct from this public release. Installing 1.1.5 does not automatically delete historical test data. See the <a href={PRIVACY_EN_URL}>privacy policy</a>, last updated 18 November 2026, for data requests, Apple and Google purchases, and website hosting.</p></div>
      </section>

      <section className="assetSection shell">
        <div className="assetHeading"><p className="acqEyebrow">DOWNLOADABLE ASSETS</p><h2>Ready-to-use product visuals.</h2><p>Assets may be used in editorial coverage of GuitarTool. Please do not alter the app icon or imply an endorsement.</p></div>
        <div className="assetGrid">{assets.map((asset) => <article className={asset.width > asset.height ? "isLandscape" : undefined} key={asset.title}><div><Image src={assetPath(asset.preview)} alt={asset.title} width={asset.width} height={asset.height} /></div><h3>{asset.title}</h3><p>{asset.detail}</p><a href={assetPath(asset.file)} download>Download original <span>↓</span></a></article>)}</div>
      </section>

      <section className="pressVideoSection shell">
        <div className="assetHeading"><p className="acqEyebrow">FULL INTRODUCTION VIDEOS</p><h2>Four edits for websites, editorial embeds and social publishing.</h2><p>Use landscape for articles, desktop landing pages and presentations; use portrait for Shorts, Reels, Stories and mobile-first embeds. Both editions include audio and real product screens from the earlier core-product tour; they do not demonstrate the 1.1.2 training editor, Jade Resonance, the 1.1.3 voice controls and extra-large portrait widget, or the three new 1.1.4 themes.</p></div>
        <div className="pressFullVideoGrid">{fullVideos.map((video) => <article className={video.orientation} key={video.file}><video controls playsInline preload="metadata"><source src={assetPath(video.file)} type="video/mp4" /></video><div><h3>{video.title}</h3><p>{video.detail}</p><a href={assetPath(video.file)} download>Download full video ↓</a></div></article>)}</div>
      </section>

      <section className="pressVideoSection shell">
        <div className="assetHeading"><p className="acqEyebrow">24-SECOND VERTICAL CUTDOWNS</p><h2>Shorter edits for fast social and App Preview evaluation.</h2><p>English and Simplified Chinese versions use official localized product screens from the core-product tour. The 886 × 1920 files remain historical candidates only and do not show version 1.1.0&apos;s Theme Gallery.</p></div>
        <div className="pressVideoGrid">
          <article><video controls playsInline preload="metadata" poster={assetPath("/media-kit/social/guitartool-chord-cards-en-1080x1350.png")}><source src={assetPath("/media-kit/video/GuitarTool-Social-Preview-en-1080x1920.mp4")} type="video/mp4" /></video><div><h3>English social preview</h3><p>MP4 · H.264 · 1080 × 1920 · 24 seconds</p><a href={assetPath("/media-kit/video/GuitarTool-Social-Preview-en-1080x1920.mp4")} download>Download social video ↓</a><a href={assetPath("/media-kit/video/GuitarTool-App-Preview-en-886x1920.mp4")} download>Download App Preview candidate ↓</a></div></article>
          <article><video controls playsInline preload="metadata" poster={assetPath("/media-kit/social/guitartool-chord-cards-zh-Hans-1080x1350.png")}><source src={assetPath("/media-kit/video/GuitarTool-Social-Preview-zh-Hans-1080x1920.mp4")} type="video/mp4" /></video><div><h3>Simplified Chinese social preview</h3><p>MP4 · H.264 · 1080 × 1920 · 24 seconds</p><a href={assetPath("/media-kit/video/GuitarTool-Social-Preview-zh-Hans-1080x1920.mp4")} download>Download social video ↓</a><a href={assetPath("/media-kit/video/GuitarTool-App-Preview-zh-Hans-886x1920.mp4")} download>Download App Preview candidate ↓</a></div></article>
        </div>
      </section>

      <section className="pressResourceSection shell">
        <p className="acqEyebrow">EDITORIAL RESOURCES</p><h2>Two deeper stories for educators and product teams.</h2>
        <div className="pressResourceGrid"><a href={assetPath("/en/guides/chord-diagrams-for-students/")}><span>TEACHER WORKFLOW</span><strong>How to send students clear, reusable chord diagrams.</strong><b>Read the guide →</b></a><a href={assetPath("/en/guides/apple-watch-metronome-audio-design/")}><span>ENGINEERING STORY</span><strong>How GuitarTool separates audio timing from Watch UI refresh.</strong><b>Read the article →</b></a></div>
      </section>

      <section className="pressLinks shell">
        <h2>Official links</h2>
        <div><a href={APP_STORE_LINKS.press}><span>App Store</span><b>Download page ↗</b></a><a href={absoluteUrl("/en/support/")}><span>Support</span><b>Troubleshooting ↗</b></a><a href={PRIVACY_EN_URL}><span>Privacy</span><b>Privacy policy ↗</b></a><a href={GITHUB_URL}><span>Website source</span><b>GitHub ↗</b></a><a href="mailto:weizhichao1027@gmail.com"><span>Press contact</span><b>weizhichao1027@gmail.com ↗</b></a></div>
      </section>
      <AcquisitionFooter language="en" />
    </main>
  );
}
