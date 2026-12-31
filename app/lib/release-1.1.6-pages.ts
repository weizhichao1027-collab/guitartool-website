import type { LandingPage } from "@/app/lib/landing-pages";

export const RELEASE_1_1_6_GUIDE_SLUGS = ["guitartool-1-1-6"] as const;

export const zhRelease116Pages: LandingPage[] = [
  {
    slug: "guitartool-1-1-6",
    title: "GuitarTool 1.1.6：锁屏节拍器、手表表盘与下载说明",
    description: "GuitarTool 的 App Store 公开版本是 1.1.6：锁屏可显示当前速度，点按打开节拍器；Apple Watch 表盘复杂功能显示速度和拍号。Google Play 公开版本已是 Android 与 Wear OS 1.1.6。",
    eyebrow: "GUITARTOOL 1.1.6 · APP STORE",
    lead: "GuitarTool 是给吉他和尤克里里练习者使用的调音器、节拍器与和弦库。2026 年 12 月 14 日，App Store 美国区和中国区公开查询都返回 1.1.6，版本发布时间是 2026-12-13T16:56:10Z，即北京时间 2026 年 12 月 14 日 00:56:10。公开查询不提供 Build 号。Google Play 公开版本已是 Android 与 Wear OS 1.1.6。核心工具免费、可离线使用，没有广告、账户或订阅。",
    proof: ["App Store 1.1.6", "Google Play 已是 1.1.6", "无订阅"],
    showcase: {
      image: "/release-1.1.5/zh-themes.webp",
      alt: "GuitarTool 商店主题图，仍是 1.1.5 提交的预览，包含机械花园和口袋爵士剧场",
      caption: "1.1.6 的商店预览图没有更换，仍是 1.1.5 的主题图。锁屏和手表表盘不在这张图里。",
      width: 660,
      height: 1434,
    },
    sections: [
      {
        title: "1.1.6 的公开更新说明是什么？",
        body: "App Store 公开的更新说明有两项。锁屏可以添加节拍器，圆形、矩形或单行，显示当前速度，点按即可打开。Apple Watch 表盘可以添加复杂功能，显示速度和拍号。主题数量、价格和免费工具没有在这条说明里改变：仍是十二套各自一次性购买的完整主题，四款基础外观免费，没有订阅。使用分析仍然关闭。",
        points: ["锁屏只显示速度，点按打开节拍器", "表盘复杂功能显示速度；角落和矩形同时显示拍号", "这两项都读取本机已有设置，不上传音频"],
      },
      {
        title: "怎样添加到锁屏和手表表盘？",
        body: "在 iPhone 上自定锁屏，添加 GuitarTool 小组件，并选择圆形、矩形或单行。它显示这台 iPhone 上节拍器的当前速度。在 Apple Watch 上自定表盘，添加 GuitarTool。圆形和单行显示速度；角落和矩形同时显示速度和拍号。表盘读取的是手表上节拍器已经保存的速度和拍号，保存在手表本机，不上传。商店预览图仍是 2026 年 11 月 16 日的主题图，不能从那张图判断锁屏或表盘的样子。",
        points: ["先打开一次 iPhone 上的 GuitarTool，再检查小组件", "手表复杂功能跟随手表上的节拍器，不跟另一台手机的速度", "系统没有给出该尺寸时，对应样式不会出现"],
      },
      {
        title: "现在去哪里下载？",
        body: "iPhone、iPad 和 Apple Watch 从 App Store 下载，Apple ID 为 6761914163，Bundle ID 为 com.guitar123.toolbox。Android 手机和 Wear OS 仍从 Google Play 下载同一包名。2026 年 11 月 29 日核对的正式轨道是手机 1.1.5（6）和 Wear OS 1.1.5（1000004），发布于 11 月 27 日。2026 年 12 月 14 日看到的公开更新说明仍是机械花园和口袋爵士剧场，没有锁屏或手表表盘。两个商店的购买分开。支持邮箱是 weizhichao1027@gmail.com。",
        points: ["iOS / iPadOS 17 起，watchOS 10 起", "竖排超大号小组件仍需 iOS 27+ 且由系统提供", "不要在支持邮件里附上付款资料或私人录音"],
      },
    ],
    faq: [
      ["现在 App Store 上是哪个版本？", "2026 年 12 月 14 日，美国区和中国区公开查询都返回 1.1.6。记录的 currentVersionReleaseDate 是 2026-12-13T16:56:10Z。查询结果不含 Build 号。"],
      ["1.1.6 和 1.1.5 有什么不同？", "公开说明只增加锁屏节拍器和 Apple Watch 表盘复杂功能。机械花园、口袋爵士剧场和其余主题仍是 1.1.5 已经提供的一次性购买。使用分析仍然关闭。"],
      ["Google Play 也是 1.1.6 吗？", "是。2026 年 12 月 31 日公网 Google Play 页面显示 Android 与 Wear OS 1.1.6（页面更新日期 2026 年 12 月 14 日），更新说明也写了锁屏节拍器与表盘复杂功能。此前 2026 年 11 月 29 日从正式轨道回读的是手机 1.1.5（6）和 Wear OS 1.1.5（1000004）。"],
      ["1.1.6 会上传练习音频或使用分析吗？", "不会。麦克风只用于设备上的实时调音。锁屏和表盘只读取本机速度或拍号。1.1.6 不初始化 PostHog，也不发送使用或诊断分析事件。"],
    ],
    related: ["themes-and-purchases", "guitartool-1-1-5", "metronome-bpm-widget", "apple-watch-tuner"],
  },
];

export const enRelease116Pages: LandingPage[] = [
  {
    slug: "guitartool-1-1-6",
    title: "GuitarTool 1.1.6: Lock Screen metronome, Watch faces and download notes",
    description: "GuitarTool’s public App Store version is 1.1.6: a Lock Screen metronome shows the current tempo, and Apple Watch face complications show tempo and time signature. Google Play is now Android and Wear OS 1.1.6.",
    eyebrow: "GUITARTOOL 1.1.6 · APP STORE",
    lead: "GuitarTool is a tuner, metronome and chord library for guitar and ukulele practice. On 14 December 2026, the public App Store lookup returned 1.1.6 in both the United States and China. currentVersionReleaseDate is 2026-12-13T16:56:10Z, which is 00:56:10 on 14 December 2026 in China. The lookup does not include a build number. The public Google Play version is now Android and Wear OS 1.1.6. Core tools are free, work offline and need no ads, account or subscription.",
    proof: ["App Store 1.1.6", "Google Play 1.1.6", "No subscription"],
    showcase: {
      image: "/release-1.1.5/en-themes.webp",
      alt: "GuitarTool store theme artwork from the 1.1.5 submission, still used for 1.1.6",
      caption: "Version 1.1.6 did not replace the store previews. This is still the 1.1.5 theme artwork. The Lock Screen and Watch face are not in this image.",
      width: 660,
      height: 1434,
    },
    sections: [
      {
        title: "What do the public 1.1.6 release notes say?",
        body: "The App Store notes add two things. The Lock Screen can show a metronome in a circular, rectangular or inline layout. It shows the current tempo and opens the metronome when tapped. Apple Watch face complications show the tempo and time signature. The notes do not change the theme count, price or free tools: twelve separate one-time themes, four free basic looks and no subscription. Usage analytics stays disabled.",
        points: ["The Lock Screen shows tempo and opens the metronome", "Corner and rectangular complications show the time signature as well as tempo", "Both read settings already stored on the device and do not upload audio"],
      },
      {
        title: "How do I add it to the Lock Screen or a Watch face?",
        body: "On iPhone, customize the Lock Screen, add the GuitarTool widget and choose circular, rectangular or inline. It shows the current tempo from the metronome on that iPhone. On Apple Watch, customize the face and add GuitarTool. Circular and inline show the tempo; corner and rectangular also show the time signature. The face reads the tempo and meter already saved by the metronome on the watch. That data stays on the watch and is not uploaded. The store previews are still the 16 November 2026 theme artwork, so they do not show the Lock Screen or the Watch face.",
        points: ["Open GuitarTool on iPhone once before checking a widget", "The Watch complication follows the watch metronome, not another phone", "A style appears only when the system offers that size"],
      },
      {
        title: "Where do I download it now?",
        body: "Download for iPhone, iPad and Apple Watch from the App Store. The Apple ID is 6761914163 and the bundle ID is com.guitar123.toolbox. Android phones and Wear OS still use the same package name on Google Play. Production tracks checked on 29 November 2026 were phone 1.1.5 (6) and Wear OS 1.1.5 (1000004), published on 27 November 2026. The public Play “What’s new” text seen on 14 December 2026 still describes Kinetic Garden and Pocket Jazz Theater and does not mention the Lock Screen or Watch face. Purchases stay separate on each store. Support email is weizhichao1027@gmail.com.",
        points: ["iOS / iPadOS 17 or later; watchOS 10 or later", "The extra-large portrait widget still needs iOS 27+ and system availability", "Do not email payment details or private recordings"],
      },
    ],
    faq: [
      ["Which App Store version is public now?", "On 14 December 2026, the public lookup returned 1.1.6 in both the United States and China. currentVersionReleaseDate is 2026-12-13T16:56:10Z. The lookup does not include a build number."],
      ["What is different from 1.1.5?", "The public notes add only the Lock Screen metronome and Apple Watch face complications. Kinetic Garden, Pocket Jazz Theater and the other themes remain the one-time purchases already available in 1.1.5. Usage analytics stays disabled."],
      ["Is Google Play also 1.1.6?", "Yes. On 31 December 2026 the public Google Play pages showed Android and Wear OS 1.1.6 (page update date 14 December 2026), and the release notes mention the Lock Screen metronome and Watch face complications. The production tracks read back on 29 November 2026 showed phone 1.1.5 (6) and Wear OS 1.1.5 (1000004)."],
      ["Does 1.1.6 upload practice audio or usage analytics?", "No. The microphone is used only for live on-device tuning. The Lock Screen and Watch face read tempo or meter already stored on the device. Version 1.1.6 does not initialize PostHog or send usage or diagnostic analytics events."],
    ],
    related: ["themes-and-purchases", "guitartool-1-1-5", "metronome-bpm-widget", "apple-watch-tuner"],
  },
];
