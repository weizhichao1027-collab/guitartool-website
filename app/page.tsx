import Image from "next/image";
import { SiteLink as Link } from "@/app/components/SiteLink";
import { JsonLd } from "@/app/components/JsonLd";
import { APP_STORE_LINKS, GOOGLE_PLAY_URL, RELEASE_VERSION, RELEASE_UPDATED, absoluteUrl, assetPath, supportedLanguageCodes } from "@/app/lib/site";
import { paidThemes, themeImage } from "@/app/lib/theme-gallery";

const appStoreUrl = APP_STORE_LINKS.home;
const privacyUrl = "https://weizhichao1027-collab.github.io/GuitarTool-Privacy/";
const githubUrl = "https://github.com/weizhichao1027-collab/guitartool-website";
const basePath = process.env.GITHUB_PAGES === "true" ? "/guitartool-website" : "";

const features = [
  {
    number: "01",
    kicker: "Flexible Metronome",
    title: "不是只会响的节拍器，\n而是能陪你进步的训练器。",
    copy: "从 20 到 500 BPM，自定义拍号、拍值、强弱拍与细分。把计时、Swing、渐进加速、静音小节、分段速度和后置闪光灯节拍组合成属于你的练习方式。",
    points: ["TAP 测速与练习预设", "四种细分与八分 Swing", "闪光灯跟随全部主拍或仅重音，三档强度"],
    image: "/hero-metronome.webp",
    alt: "GuitarTool 节拍器功能展示",
    tone: "aqua",
  },
  {
    number: "02",
    kicker: "Real-time Tuner",
    title: "看清每一分音准，\n也听见自己的进步。",
    copy: "七类乐器与多种特殊调弦，配合音分、信号强度和稳定度反馈。音频只在设备上实时计算，不保存，也不上传。",
    points: ["标准、Drop D、DADGAD 与开放调弦", "A4 基准音 430–446 Hz", "参考音与稳定度反馈"],
    image: "/tuner.webp",
    alt: "GuitarTool 精准调音器功能展示",
    tone: "sky",
  },
  {
    number: "03",
    kicker: "Chord Library",
    title: "一个和弦，不止一种答案。",
    copy: "吉他与尤克里里各 855 个和弦名称，共收录 19,244 个指法。切换、编辑、识别和试听后，还能把当前按法保存或分享成清晰卡片。",
    points: ["固定五品视窗，纵览完整 20 品", "交互编辑、识别与真实试听", "和弦卡片预览、保存与系统分享"],
    image: "/release-1.1.5/zh-chords.webp",
    alt: "GuitarTool 吉他与尤克里里和弦库展示",
    tone: "blush",
  },
  {
    number: "04",
    kicker: "Chord Cards",
    title: "先看到最终卡片，\n再保存或发给需要的人。",
    copy: "真实预览会保留当前和弦、静音弦、按弦点与高把位起始品位。确认无误后保存到相册，或通过系统分享发送图片。",
    points: ["吉他与尤克里里分别排版", "覆盖开放把位与高把位", "分享纯图片，不强制附下载链接"],
    image: "/chord-card-share.webp",
    alt: "GuitarTool 和弦卡片预览、保存和分享界面",
    tone: "aqua",
  },
] as const;

const faqs = [
  ["GuitarTool 现在在哪里下载，版本是什么？", "GuitarTool 是给吉他和尤克里里练习者使用的调音器、节拍器与和弦库。2026 年 12 月 14 日核对：App Store 美国区和中国区公开查询都返回 1.1.6，发布时间是 2026-12-13T16:56:10Z，可在 iPhone、iPad 和 Apple Watch 下载。公开查询不提供 Build 号。Google Play 公开版本仍是 2026 年 11 月 27 日发布的 Android 与 Wear OS 1.1.5。核心工具免费、可离线使用，没有广告、账户或订阅。"],
  ["1.1.6 更新了什么？", "App Store 的 1.1.6 可以在锁屏添加圆形、矩形或单行节拍器，显示当前速度，点按打开节拍器。Apple Watch 表盘可以添加复杂功能，显示速度和拍号。主题仍是 1.1.5 的十二套一次性购买，包括机械花园和口袋爵士剧场。使用分析仍然关闭。商店预览图没有更换。"],
  ["人声数拍需要麦克风或联网吗？", "不需要。人声素材随 App 内置，所有界面语言均播放中文数拍，每小节重新从一开始，细分仍用轻点击。该音色在 iPhone、iPad 原生 App 提供，Watch 与网页节拍器没有人声音色。"],
  ["需要联网、注册账号或订阅吗？", "调音、节拍器、和弦库以及四款基础主题可离线使用，无需注册账号，也没有订阅。App Store 1.1.6 的十二套完整主题素材已内置，购买解锁后可离线使用；购买或恢复购买可能需要联网。价格以商店当时显示为准。"],
  ["付费主题如何购买？Google Play 也有机械花园吗？", "在 App Store 1.1.6 中，十二套完整主题仍分别一次性购买，包括机械花园和口袋爵士剧场。素材已内置，无需连接主题后端。Google Play 公开的 1.1.5 同样有这十二套一次性主题。两个商店的购买分开管理。四款基础主题保持免费。"],
  ["调音器会保存我的声音吗？", "不会。麦克风音频只用于设备端实时音高检测，不会保存为文件，也不会上传到任何服务器。"],
  ["Apple Watch 可以调音吗？", "可以。1.1.1 的 Watch 调音器支持吉他、尤克里里、贝斯和半音阶模式。点按开始才会使用手表麦克风；停止、切页或离开 App 即结束，音频仅在手表本地处理。"],
  ["支持哪些设备？", "App Store 1.1.6 支持 iPhone、iPad 和 Apple Watch，以及小、中、大号主屏幕小组件。1.1.6 另有锁屏圆形、矩形和单行节拍器，以及显示速度和拍号的手表表盘复杂功能。iOS 27+ 在系统允许时提供超大竖排小组件；1.1.5 起在系统和设备提供该尺寸时提供 iPad 横向超大号小组件。Google Play 公开提供 Android 与 Wear OS 1.1.5。Watch 节拍器使用获准的后台音频路由时可落腕继续播放，前台扬声器回退模式在界面非活跃时停止。"],
  ["支持尤克里里吗？", "支持。调音器提供 GCEA 模式，和弦库也包含完整的尤克里里和弦名称与多种指法。"],
  ["可以把和弦指法发给老师或朋友吗？", "可以。先预览当前指法卡片，再保存到相册或通过系统分享发送；图片不会强制附带下载链接。"],
  ["后置闪光灯节拍会拍照吗？", "不会。它只在兼容 iPhone 上用后置闪光灯提示全部主拍或仅重音，不采集画面；停止、离开页面或进入后台时会自动关闭。"],
] as const;

export default function Home() {
  return (
    <main lang="zh-CN">
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "GuitarTool", softwareVersion: RELEASE_VERSION, dateModified: RELEASE_UPDATED, description: "给吉他和尤克里里练习者使用的调音器、节拍器与和弦库。App Store 公开版本 1.1.6；Google Play 公开版本仍为 Android 与 Wear OS 1.1.5。核心工具免费、离线，无广告、账户或订阅。", url: absoluteUrl("/"), downloadUrl: appStoreUrl, installUrl: [appStoreUrl, GOOGLE_PLAY_URL], applicationCategory: "MusicApplication", operatingSystem: "iOS 17+, iPadOS 17+, watchOS 10+, Android, Wear OS", inLanguage: supportedLanguageCodes, offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" }, additionalProperty: [{ "@type": "PropertyValue", name: "App Store version", value: RELEASE_VERSION }, { "@type": "PropertyValue", name: "Google Play version", value: "1.1.5" }], featureList: ["实时弦乐调音器与三秒读数保留", "Apple Watch 吉他、尤克里里、贝斯及半音阶调音器", "20–500 BPM 节拍器与离线中文人声数拍、当前 BPM 试听", "iOS 27+ 系统支持时可用超大竖排小组件", "1.1.6 锁屏节拍器：圆形、矩形或单行，点按打开节拍器", "1.1.6 Apple Watch 表盘复杂功能显示速度和拍号", "1.1.5 起在系统和设备提供时可用 iPad 横向超大号小组件", "静音小节与最多六段速度训练，随预设保存", "后置闪光灯节拍：全部主拍或仅重音、三档强度", "19,244 个吉他与尤克里里指法", "和弦卡片预览、保存与分享", "Apple Watch 节拍器：获准后台音频路由时落腕继续；前台回退非活跃即停止", "大号主屏幕小组件细分节奏与 Swing", "App Store 与 Google Play 各有十二套独立一次性购买的完整视觉主题，含机械花园与口袋爵士剧场"] },
        { "@context": "https://schema.org", "@type": "WebSite", name: "GuitarTool", url: absoluteUrl("/"), inLanguage: supportedLanguageCodes, description: "GuitarTool 官网：说明这款吉他与尤克里里练习工具的下载位置、免费功能、一次性主题和隐私政策。", publisher: { "@type": "Organization", name: "Shanghai Qishan Cultural Communication Co., Ltd.", email: "weizhichao1027@gmail.com" } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
        { "@context": "https://schema.org", "@type": "VideoObject", name: "GuitarTool 中文完整介绍（横屏）", description: "36 秒介绍 GuitarTool 调音器、节拍器、和弦卡片、小组件与多设备体验。", thumbnailUrl: absoluteUrl("/og.png"), uploadDate: "2026-08-28", duration: "PT36S", contentUrl: absoluteUrl("/media-kit/video/GuitarTool-Full-Intro-zh-Hans-854x480.mp4") },
        { "@context": "https://schema.org", "@type": "VideoObject", name: "GuitarTool 中文完整介绍（竖屏）", description: "为移动端优化的 36 秒 GuitarTool 中文完整介绍。", thumbnailUrl: absoluteUrl("/media-kit/social/guitartool-chord-cards-zh-Hans-1080x1350.png"), uploadDate: "2026-08-28", duration: "PT36S", contentUrl: absoluteUrl("/media-kit/video/GuitarTool-Full-Intro-zh-Hans-480x854.mp4") },
      ]} />
      <nav className="nav shell" aria-label="主导航">
        <a className="brand" href="#top" aria-label="GuitarTool 首页">
          <Image src={assetPath("/app-icon-224.png")} alt="" width={42} height={42} priority />
          <span>GuitarTool</span>
        </a>
        <div className="navLinks">
          <a href="#features">功能</a>
          <Link href="/online-tuner/">在线调音器</Link>
          <Link href="/online-metronome/">在线节拍器</Link>
          <Link href="/chords/guitar/">热门和弦</Link>
          <Link href="/press/">媒体资料</Link>
          <Link href="/support/">技术支持</Link>
          <a className="languageSwitch" href={`${basePath}/en/`} aria-label="Switch to English">EN</a>
          <a className="navCta" href={appStoreUrl}>App Store 下载</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="heroCopy">
          <p className="eyebrow"><span /> 为每一次认真练习而做</p>
          <h1>练琴时，<br /><em>只留下专注。</em></h1>
          <p className="heroLead">
            GuitarTool（吉他工具）是给吉他和尤克里里练习者使用的调音器、节拍器与和弦库。App Store 公开版本是 1.1.6，增加锁屏节拍器和 Apple Watch 表盘复杂功能。Google Play 公开版本仍是 Android 与 Wear OS 1.1.5。核心工具免费、可离线使用，没有广告、账户或订阅。
          </p>
          <div className="heroActions">
            <a className="primaryButton" href={appStoreUrl}>App Store 免费下载 <span>↗</span></a>
            <a className="textButton" href={GOOGLE_PLAY_URL}>Google Play <span>↗</span></a>
            <a className="textButton" href="#features">探索功能 <span>↓</span></a>
          </div>
          <div className="heroProof" aria-label="产品特性">
            <span>核心工具离线</span><i />
            <span>无广告</span><i />
            <span>无需账户</span>
          </div>
        </div>

        <div className="heroVisual" aria-label="GuitarTool 节拍器界面展示">
          <div className="orb orbOne" />
          <div className="orb orbTwo" />
          <div className="visualCard">
            <div className="visualTopline"><span>20–500 BPM</span><span>13 种语言</span></div>
            <Image
              className="heroShot"
              src={assetPath("/hero-metronome.webp")}
              alt="GuitarTool 节拍器，支持预设、计时、Swing 与渐进加速"
              width={833}
              height={1800}
              priority
            />
          </div>
          <div className="floatingNote noteOne"><b>01</b><span>精准节拍<br /><small>稳定，从第一拍开始</small></span></div>
          <div className="floatingNote noteTwo"><b>♪</b><span>你的声音<br /><small>只留在设备上</small></span></div>
        </div>
      </section>

      <section className="releaseWatch shell sectionPad" aria-labelledby="release114-heading">
        <div>
          <p className="eyebrow"><span /> App Store 1.1.6 现已上架 · 2026 年 12 月 14 日 00:56</p>
          <h2 id="release114-heading">锁屏上看速度，<br />表盘上也看得到。</h2>
          <p>1.1.6 可以在锁屏放置圆形、矩形或单行节拍器，显示当前速度，点按打开节拍器。Apple Watch 表盘可以添加复杂功能，显示速度和拍号。十二套主题仍是一次性购买，四款基础外观和核心工具免费，没有订阅。</p>
          <p>旁边仍是 1.1.5 的商店主题图。这一版没有更换预览图，图里没有锁屏和表盘。使用分析保持关闭，练习音频留在本机。Google Play 公开版本仍是 1.1.5。</p>
          <Link className="textCta" href="/guides/guitartool-1-1-6/">查看 1.1.6 更新与下载说明 →</Link>
        </div>
        <Image src={assetPath("/release-1.1.5/zh-themes.webp")} alt="GuitarTool 1.1.5 中文主题商店预览，包含机械花园和口袋爵士剧场" width={660} height={1434} sizes="(max-width: 700px) 85vw, 416px" />
      </section>

      <section className="ticker" aria-label="主要功能">
        <div>
          <span>GUITAR</span><i>✦</i><span>UKULELE</span><i>✦</i><span>TUNER</span><i>✦</i><span>METRONOME</span><i>✦</i><span>CHORDS</span><i>✦</i><span>BASIC THEMES</span>
        </div>
      </section>

      <section className="manifesto shell sectionPad">
        <div className="sectionIndex">00 / WHY</div>
        <div className="manifestoBody">
          <h2 className="manifestoTitle">工具应该帮你进入状态，<br />而不是成为新的干扰。</h2>
          <div className="manifestoGrid">
            <p>所以我们把调音、节拍和和弦放进同一套清晰的练习流程里。没有广告，没有动态，没有登录墙——打开，就开始练。</p>
            <div className="miniStats">
              <div><strong>3</strong><span>核心练习工具</span></div>
              <div><strong>13</strong><span>种界面语言</span></div>
              <div><strong>0</strong><span>广告与追踪</span></div>
            </div>
          </div>
        </div>
      </section>



      <section className="features sectionPad" id="features">
        <div className="shell sectionHeading">
          <p className="eyebrow"><span /> 三个核心工具，一套完整练习</p>
          <h2>从第一根弦，<br />到最后一拍。</h2>
        </div>
        <div className="featureStack shell">
          {features.map((feature, index) => (
            <article className={`featureCard ${feature.tone}`} key={feature.number}>
              <div className="featureCopy">
                <div className="featureMeta"><span>{feature.number}</span><i />{feature.kicker}</div>
                <h3>{feature.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <p>{feature.copy}</p>
                <ul>
                  {feature.points.map((point) => <li key={point}><span>✓</span>{point}</li>)}
                </ul>
              </div>
              <div className={`featureMedia ${index === 1 ? "tiltLeft" : ""}`}>
                <span className="mediaLabel">真实 App 界面</span>
                <Image src={assetPath(feature.image)} alt={feature.alt} width={833} height={1800} sizes="(max-width: 800px) 80vw, 420px" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="numbers">
        <div className="shell numbersGrid">
          <div><strong>20–500</strong><span>BPM 精准节拍</span></div>
          <div><strong>430–446</strong><span>Hz 基准音校准</span></div>
          <div><strong>19,244</strong><span>吉他与尤克里里指法</span></div>
          <div><strong>1–12</strong><span>拍 / 小节自由设置</span></div>
        </div>
      </section>

      <section className="introVideoSection shell sectionPad">
        <div className="introVideoCopy">
          <p className="eyebrow"><span /> 36 秒完整介绍</p>
          <h2>先看它如何融入练习，<br />再决定从哪里开始。</h2>
          <p>横屏版适合桌面与大屏观看，移动端会自动使用中文竖屏版。视频展示调音、节拍、和弦卡片与多设备核心体验；视频为早期核心功能演示，未展示后来新增的人声、小组件尺寸或 1.1.4、1.1.5 的主题。下方训练图来自 1.1.5 商店素材。</p>
        </div>
        <div className="introVideoFrame">
          <video controls playsInline preload="metadata" aria-label="GuitarTool 中文完整介绍视频">
            <source src={assetPath("/media-kit/video/GuitarTool-Full-Intro-zh-Hans-480x854.mp4")} media="(max-width: 700px)" type="video/mp4" />
            <source src={assetPath("/media-kit/video/GuitarTool-Full-Intro-zh-Hans-854x480.mp4")} type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="releaseWatch shell sectionPad" aria-labelledby="training-heading">
        <div>
          <p className="eyebrow"><span /> 免费节奏练习 · 人声数拍与节奏训练</p>
          <h2 id="training-heading">点击声停了，<br />你的节奏继续。</h2>
          <p>在“节拍器 → 设置 → 音色”停止播放后选择“人声”，按当前 BPM 听中文数拍，全程离线。<Link href="/guides/voice-counting-metronome/">人声数拍操作指南 →</Link></p>
          <p>打开节拍器 → 预设 → 节奏训练。让有声与静音小节交替，检查自己能否在声音回来时对齐；或设置最多六个速度阶段，按小节稳步提速。</p>
          <p>支持 20–500 BPM，每阶段 1–64 小节，配置可保存为自定义预设。训练功能在 iPhone 和 iPad 上免费、离线使用。</p>
          <Link className="textCta" href="/guides/silent-bar-metronome/">静音小节怎么练 →</Link><br />
          <Link className="textCta" href="/guides/staged-tempo-training/">设置分段速度训练 →</Link>
          <p>1.1.5 商店训练预览；人声控件的使用步骤见操作指南。</p>
        </div>
        <Image src={assetPath("/release-1.1.5/zh-training.webp")} alt="GuitarTool 1.1.5 商店节奏训练预览" width={660} height={1434} sizes="(max-width: 700px) 85vw, 416px" />
      </section>

      <section className="extras shell sectionPad">
        <div className="sectionHeading compact">
          <p className="eyebrow"><span /> 多端体验 · 外观与小组件</p>
          <h2>让练习适应你，<br />不是反过来。</h2>
        </div>
        <div className="extraGrid">
          <article className="extraCard themeCard">
            <div className="extraText">
              <p className="cardLabel">主题展厅 · 十二套一次性主题</p>
              <h3>十二套一次性主题。<br />新的两套是花园和爵士。</h3>
              <p>App Store 1.1.6 仍包含 1.1.5 加入的机械花园和口袋爵士剧场，连同此前的主题一共十二套。每套分别购买，只改变外观。主题会联动调音器、节拍器、和弦库与分享卡；解锁后无需另行下载素材，可离线使用。四款基础主题继续免费。Google Play 公开的 1.1.5 同样是这十二套。</p>
              <div className="swatches" aria-label="四款免费基础主题；App Store 另有十二套一次性付费主题">
                <span className="day" /><span className="night" /><span className="pine" /><span className="graphite" />
                <b>12 THEMES</b>
              </div>
            </div>
            <Image src={assetPath("/luthier-atlas.webp")} alt="GuitarTool 1.1.0 琴匠测绘完整主题的节拍器界面" width={833} height={1809} sizes="(max-width: 700px) 86vw, 460px" />
          </article>
          <article className="extraCard widgetCard">
            <div className="extraText">
              <p className="cardLabel">主屏幕小组件</p>
              <h3>不用打开 App，<br />节拍就在主屏幕。</h3>
              <p>三种尺寸均支持调速与播放暂停；中号、大号还支持拍号与 TAP 定速。1.1.1 的大号小组件还可直接切换单拍、八分、三连、十六分与 Swing。iOS 27+ 在系统提供时有超大竖排；1.1.5 在系统和设备提供该尺寸时增加 iPad 横向超大号。1.1.6 可以在锁屏放置圆形、矩形或单行，显示当前速度，点按打开节拍器。旁边这张图仍是主屏幕大号小组件，不是锁屏截图。</p>
            </div>
            <Image src={assetPath("/release-1.1.1/zh-large-widget.png")} alt="GuitarTool 1.1.1 大号节拍器小组件，显示单拍、八分、三连、十六分与 Swing 选项" width={1146} height={1262} sizes="(max-width: 700px) 86vw, 460px" />
          </article>
        </div>
        <div className="updatePromise">
          <span>现已上架 · App Store 1.1.6</span>
          <p><strong>锁屏节拍器，手表表盘复杂功能。</strong> 圆形、矩形或单行显示当前速度，点按打开节拍器；表盘显示速度和拍号。十二套主题仍是一次性购买。<Link href="/guides/guitartool-1-1-6/">查看 1.1.6 更新与下载说明 →</Link></p>
          <b aria-hidden="true">↗</b>
        </div>
      </section>

      <section className="themeGallery sectionPad" id="paid-themes" aria-labelledby="paid-themes-heading">
        <div className="shell themeGalleryIntro">
          <p className="eyebrow"><span /> 主题展厅 · 十二套界面</p>
          <h2 id="paid-themes-heading">同一个节拍器，<br />十二种练习氛围。</h2>
          <p>下面是十二套付费主题的界面。机械花园和口袋爵士剧场来自 1.1.5 的原生截图，其余主题沿用各自界面仍在使用的截图。每套分别购买。四款基础主题仍免费。</p>
        </div>
        <div className="shell themeGalleryGrid">
          {paidThemes.map((theme, index) => (
            <figure className={`themeTile themeTile-${theme.slug}`} key={theme.slug}>
              <div className="themeTileImage"><Image src={assetPath(themeImage(theme))} alt={`GuitarTool ${theme.zh}付费主题的完整节拍器页面`} width={1320} height={2868} sizes="(max-width: 600px) 85vw, (max-width: 900px) 45vw, 30vw" loading="lazy" /></div>
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{theme.zh}</h3><p>{theme.zhMood}</p></div><b>单独解锁</b></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="releaseWatch shell sectionPad" aria-labelledby="watch-tuner-heading">
        <div>
          <p className="eyebrow"><span /> 1.1.1 起提供 · Apple Watch 调音器</p>
          <h2 id="watch-tuner-heading">抬腕，<br />就能开始调音。</h2>
          <p>在手表上选择吉他、尤克里里、贝斯或半音阶模式，点按“开始调音”后查看音名与音分；调准时有触觉提示。停止、切页或离开 App 即结束收音，声音只在手表本地分析。</p>
          <Link className="textButton" href="/guides/apple-watch-tuner/">查看 Watch 调音器指南 <span>↗</span></Link>
        </div>
        <Image src={assetPath("/zh-watch-tuner.jpg")} alt="GuitarTool 1.1.1 Apple Watch 调音器真实商店预览：手动开始收音" width={416} height={496} sizes="(max-width: 700px) 85vw, 416px" />
      </section>

      <section className="devices sectionPad" id="devices">
        <div className="shell devicesGrid">
          <div className="devicesCopy">
            <div className="sectionIndex light">04 / EVERYWHERE</div>
            <h2>你的练习，<br />跟着你走。</h2>
            <p>在 iPhone 上随手练，在 iPad 上看得更清楚，在 Apple Watch 上启动节拍或按需调音。Android 手机和 Wear OS 从 Google Play 下载公开的 1.1.5。Watch 调音支持吉他、尤克里里、贝斯和半音阶；手表节拍器使用获准后台音频路由时，落腕或暗屏后可继续发声。</p>
            <div className="devicePills"><span>iPhone</span><span>iPad</span><span>Apple Watch</span><span>Android</span><span>Wear OS</span></div>
          </div>
          <div className="devicesMedia">
            <Image src={assetPath("/release-1.1.5/zh-devices.webp")} alt="GuitarTool 1.1.5 在 iPhone、iPad 与 Apple Watch 上运行" width={660} height={1434} sizes="(max-width: 850px) 90vw, 520px" />
          </div>
        </div>
      </section>

      <section className="privacy sectionPad" id="privacy">
        <div className="privacyGlow" />
        <div className="shell privacyGrid">
          <div>
            <p className="eyebrow inverted"><span /> Privacy by design</p>
            <h2>你的练习声音，<br /><em>只留在你的设备上。</em></h2>
          </div>
          <div className="privacyCopy">
            <p>GuitarTool 1.1.6 无需账户、没有广告、订阅或跨应用追踪。调音器音频只在设备上实时处理，不保存或上传。锁屏和手表表盘只读取本机已有的速度或拍号。四款基础主题免费。App Store 的十二套付费主题素材内置，解锁后可离线使用。</p>
            <p>1.1.6 继续停用使用分析，不提供分析开关，不初始化 PostHog，也不发送使用或诊断分析事件。历史测试版已上传的数据不会自动删除；相关申请方式与网站托管范围见完整隐私政策。隐私政策最后更新于 2026 年 12 月 14 日。</p>
            <ul>
              <li><b>01</b><span><strong>无需账户</strong>没有注册、登录或云端个人资料。</span></li>
              <li><b>02</b><span><strong>音频不上传</strong>不保存录音，不发送到开发者或第三方。</span></li>
              <li><b>03</b><span><strong>无广告与追踪</strong>没有广告或跨 App 追踪；1.1.6 不采集使用分析。</span></li>
            </ul>
            <a className="lightButton" href={privacyUrl}>阅读完整隐私政策 <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="languages sectionPad">
        <div className="shell languagesIntro">
          <div className="sectionIndex">05 / LANGUAGES</div>
          <div>
            <h2>用熟悉的语言，<br />专注练习本身。</h2>
            <p>跟随系统，或在 App 内随时选择。</p>
          </div>
        </div>
        <div className="languageCloud shell" aria-label="支持的十三种语言">
          {[
            ["简体中文", "/"], ["English", "/en/"], ["繁體中文", "/zh-hant/"], ["日本語", "/ja/"], ["한국어", "/ko/"], ["Deutsch", "/de/"], ["Français", "/fr/"], ["Italiano", "/it/"], ["Español", "/es/"], ["Português", "/pt-br/"], ["Русский", "/ru/"], ["Türkçe", "/tr/"], ["العربية", "/ar/"]
          ].map(([language, href], index) => <Link href={href} className={index === 0 ? "accent" : ""} aria-current={index === 0 ? "page" : undefined} key={language}>{language}</Link>)}
        </div>
      </section>

      <section className="discoverySection shell sectionPad">
        <div><p className="eyebrow"><span /> 免费练习资源</p><h2>先解决眼前这一拍、这一弦、这一个和弦。</h2></div>
        <div className="discoveryGrid">
          <Link href="/online-tuner/"><span>01</span><h3>在线调音器</h3><p>麦克风声音只在浏览器本地处理，实时查看音名、频率与音分。</p><b>打开工具 →</b></Link>
          <Link href="/online-metronome/"><span>02</span><h3>在线节拍器</h3><p>20–500 BPM、TAP 测速与 1–12 拍，浏览器里直接开始。</p><b>打开工具 →</b></Link>
          <Link href="/guides/guitar-tuner/"><span>03</span><h3>离线吉他调音</h3><p>了解标准、Drop D、DADGAD 与开放调弦的完整使用方式。</p><b>阅读指南 →</b></Link>
          <Link href="/chords/guitar/"><span>04</span><h3>热门吉他和弦</h3><p>从 50 个高频和弦开始，查看多个把位与清楚指法图。</p><b>浏览和弦 →</b></Link>
          <Link href="/chords/ukulele/"><span>05</span><h3>热门尤克里里和弦</h3><p>按标准 High-G GCEA 查看 50 个常用和弦和多种按法。</p><b>浏览和弦 →</b></Link>
          <Link href="/guides/share-chord-diagrams/"><span>06</span><h3>保存与分享和弦图</h3><p>把当前吉他或尤克里里按法生成卡片，预览后保存或发送。</p><b>了解和弦卡片 →</b></Link>
          <Link href="/guides/apple-watch-metronome/"><span>07</span><h3>Apple Watch 节拍器</h3><p>从手腕控制速度与拍号；后台音频路由获准时，落腕后可继续发声。</p><b>了解手表节拍器 →</b></Link>
          <Link href="/guides/chord-diagrams-for-students/"><span>08</span><h3>把指法图发给学生</h3><p>从选择准确把位、检查高把位，到安排课后练习的一套教师流程。</p><b>阅读教学指南 →</b></Link>
          <Link href="/guides/apple-watch-metronome-audio-design/"><span>09</span><h3>Watch 音频工程复盘</h3><p>声音采样时钟、暗屏生命周期和音频路线恢复如何协同。</p><b>阅读工程复盘 →</b></Link>
          <Link href="/guides/tap-tempo-bpm/"><span>10</span><h3>Tap Tempo 测 BPM</h3><p>跟着音乐点击主拍，排除误触，并判断半速或倍速结果。</p><b>阅读指南 →</b></Link>
          <Link href="/guides/swing-metronome/"><span>11</span><h3>Swing 节拍器练习</h3><p>从直八分过渡到 Swing 与 Shuffle，逐步减少点击提示。</p><b>阅读指南 →</b></Link>
          <Link href="/guides/progressive-tempo-training/"><span>12</span><h3>渐进加速训练</h3><p>用小幅 BPM 增量、成功次数和退档规则稳定提高速度。</p><b>阅读指南 →</b></Link>
          <Link href="/guides/how-to-tune-a-guitar/"><span>13</span><h3>吉他六根弦调音指南</h3><p>按 EADGBE 完成标准调音，并正确理解音分与稳定延音。</p><b>阅读指南 →</b></Link>
          <Link href="/guides/guitar-chord-fingering-finder/"><span>14</span><h3>吉他和弦指法查询</h3><p>比较开放与高把位，编辑、识别并试听真正需要的按法。</p><b>查询方法 →</b></Link>
        </div>
      </section>

      <section className="faq shell sectionPad">
        <div className="faqIntro">
          <p className="eyebrow"><span /> 常见问题</p>
          <h2>下载之前，<br />你可能还想知道。</h2>
        </div>
        <div className="faqList">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<b>＋</b></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="finalCta shell">
        <div className="ctaGlow" />
        <Image className="ctaIcon" src={assetPath("/app-icon-224.png")} alt="GuitarTool App 图标" width={112} height={112} />
        <p>iPhone · iPad · Apple Watch · Android · Wear OS</p>
        <h2>下一次练习，<br />从更好的工具开始。</h2>
        <a className="primaryButton coral" href={appStoreUrl}>App Store 免费下载 <span>↗</span></a>
        <a className="textButton" href={GOOGLE_PLAY_URL}>Google Play 上的 1.1.5 <span>↗</span></a>
        <small>核心工具离线 · 无广告 · 无需账户 · 无订阅</small>
      </section>

      <footer className="footer shell">
        <a className="brand" href="#top">
          <Image src={assetPath("/app-icon-224.png")} alt="" width={36} height={36} />
          <span>GuitarTool</span>
        </a>
        <p>© 2026 Zhichao Wei. 用心练习，安静进步。</p>
        <div><Link href="/support/">技术支持</Link><a href={privacyUrl}>隐私政策</a><a href={GOOGLE_PLAY_URL}>Google Play</a><a href="mailto:weizhichao1027@gmail.com">联系开发者</a><a href={githubUrl}>GitHub</a></div>
      </footer>
    </main>
  );
}
