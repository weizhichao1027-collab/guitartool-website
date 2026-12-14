import type { LandingPage } from "@/app/lib/landing-pages";

export const RELEASE_1_1_5_GUIDE_SLUGS = ["guitartool-1-1-5"] as const;

export const zhRelease115Pages: LandingPage[] = [
  {
    slug: "guitartool-1-1-5",
    title: "GuitarTool 1.1.5：机械花园、口袋爵士剧场与当时的更新",
    description: "GuitarTool 1.1.5 于 2026 年 11 月 16 日上架，加入机械花园与口袋爵士剧场。当前 App Store 公开版本是 1.1.6。Google Play 公开版本仍是 Android 与 Wear OS 1.1.5。",
    eyebrow: "GUITARTOOL 1.1.5 · 上一版 APP STORE",
    lead: "本页记录 2026 年 11 月 16 日上架的 App Store 1.1.5。当前 App Store 公开版本是 1.1.6，见 1.1.6 更新说明。1.1.5 加入机械花园和口袋爵士剧场。Google Play 公开版本仍是 Android 与 Wear OS 1.1.5。核心工具免费、可离线使用，没有广告、账户或订阅。",
    proof: ["App Store 1.1.5", "Google Play 1.1.5", "无订阅"],
    showcase: {
      image: "/release-1.1.5/zh-themes.webp",
      alt: "GuitarTool 1.1.5 中文主题商店图，包含机械花园和口袋爵士剧场",
      caption: "这张图是 1.1.5 的商店主题素材，机械花园和口袋爵士剧场都在里面。",
      width: 660,
      height: 1434,
    },
    sections: [
      {
        title: "1.1.5 在 App Store 改变了什么？",
        body: "公开的更新说明包括：新增机械花园和口袋爵士剧场，两套外观可先预览，再分别一次性购买；改进购买、恢复购买和取消的处理，并让已购主题的同步更可靠；调整 13 种语言的文字和不同屏幕尺寸的布局；在系统和设备提供该尺寸时，增加 iPad 横向超大号主屏幕小组件。",
        points: ["主题只改变外观，不改变免费工具", "价格以你的 App Store 购买确认界面为准", "没有自动续费或主题订阅"],
      },
      {
        title: "免费功能和付费主题怎么分？",
        body: "调音、节拍器、和弦库、节奏训练和四款基础外观继续免费，并可离线使用。App Store 的 1.1.5 有十二套独立的一次性完整主题，素材在安装包里，解锁后不必再下载。Google Play 当前公开的 1.1.5 同样有十二套付费主题，包括机械花园和口袋爵士剧场。两个商店的购买分开管理。",
        points: ["晴空、星夜、松林、石墨免费", "买一套不会解锁其他主题", "购买或恢复通常需要联网"],
      },
      {
        title: "在哪里下载，如何联系支持？",
        body: "iPhone、iPad 和 Apple Watch 从 App Store 下载，Apple ID 为 6761914163。Android 手机和 Wear OS 从 Google Play 下载，包名是 com.guitar123.toolbox。支持邮箱是 weizhichao1027@gmail.com。隐私政策说明本机音频、StoreKit、Google Play Billing 和已停用的使用分析。",
        points: ["iOS / iPadOS 17 起，watchOS 10 起", "竖排超大号小组件仍需 iOS 27+ 且由系统提供", "不要在支持邮件里附上付款资料或私人录音"],
      },
    ],
    faq: [
      ["现在哪个版本可以下载？", "2026 年 12 月 14 日，App Store 美国区和中国区公开查询返回 1.1.6。本页记录的 1.1.5 已于 2026 年 11 月 16 日上架。Google Play 公开版本仍是 11 月 27 日发布的 Android 与 Wear OS 1.1.5。"],
      ["机械花园需要订阅吗？", "不需要。机械花园和口袋爵士剧场都是单独的一次性购买，可以先预览。调音、节拍和和弦工具不因未购买主题而锁定。"],
      ["1.1.5 会上传练习音频或使用分析吗？", "不会。麦克风只用于设备上的实时调音，不保存或上传。1.1.5 不初始化 PostHog，也不发送使用或诊断分析事件。"],
    ],
    related: ["guitartool-1-1-6", "themes-and-purchases", "guitartool-1-1-4", "offline-guitar-tools"],
  },
];

export const enRelease115Pages: LandingPage[] = [
  {
    slug: "guitartool-1-1-5",
    title: "GuitarTool 1.1.5: Kinetic Garden, Pocket Jazz Theater and that update",
    description: "GuitarTool 1.1.5 was released on 16 November 2026 and added Kinetic Garden and Pocket Jazz Theater. The current public App Store version is 1.1.6. Google Play remains Android and Wear OS 1.1.5.",
    eyebrow: "GUITARTOOL 1.1.5 · PREVIOUS APP STORE RELEASE",
    lead: "This page records App Store 1.1.5, released on 16 November 2026. The current public App Store version is 1.1.6; see the 1.1.6 notes. Version 1.1.5 added Kinetic Garden and Pocket Jazz Theater. The public Google Play version remains Android and Wear OS 1.1.5. Core tools are free, work offline and need no ads, account or subscription.",
    proof: ["App Store 1.1.5", "Google Play 1.1.5", "No subscription"],
    showcase: {
      image: "/release-1.1.5/en-themes.webp",
      alt: "GuitarTool 1.1.5 theme artwork, including Kinetic Garden and Pocket Jazz Theater",
      caption: "This is the 1.1.5 store artwork. Kinetic Garden and Pocket Jazz Theater are both shown.",
      width: 660,
      height: 1434,
    },
    sections: [
      {
        title: "What changed in App Store version 1.1.5?",
        body: "The public release notes add Kinetic Garden and Pocket Jazz Theater, two optional looks you can preview before a separate one-time purchase. Purchase, restoration and cancellation handling is improved, including more reliable syncing of purchased themes. Text in 13 languages and layouts across screen sizes are refined. An extra-large landscape iPad Home Screen widget is available when the system and device offer that size.",
        points: ["Themes change appearance only", "The store shows the current local price", "There is no renewal or theme subscription"],
      },
      {
        title: "What stays free, and what is purchased?",
        body: "Tuning, the metronome, chords, rhythm training and four basic looks stay free and work offline. App Store 1.1.5 has twelve separate one-time complete themes. Their artwork is bundled and needs no extra download after unlock. The current Google Play listing, version 1.1.5, also has twelve one-time themes, including Kinetic Garden and Pocket Jazz Theater. App Store and Google Play purchases are managed separately.",
        points: ["Clear Sky, Starlight, Pine and Graphite remain free", "One purchase unlocks one theme", "Buying or restoring usually needs a connection"],
      },
      {
        title: "Where do I download it, and how do I get support?",
        body: "Download for iPhone, iPad and Apple Watch from the App Store, Apple ID 6761914163. Download Android and Wear OS from Google Play, package name com.guitar123.toolbox. Support email is weizhichao1027@gmail.com. The privacy policy explains on-device audio, StoreKit, Google Play Billing and disabled usage analytics.",
        points: ["iOS / iPadOS 17 or later; watchOS 10 or later", "The extra-large portrait widget still needs iOS 27+ and system availability", "Do not email payment details or private recordings"],
      },
    ],
    faq: [
      ["Which version can I download now?", "On 14 December 2026, the public App Store lookup returned 1.1.6 in both the United States and China. The 1.1.5 release recorded on this page went live on 16 November 2026. Google Play remains the Android and Wear OS 1.1.5 release published on 27 November 2026."],
      ["Is Kinetic Garden a subscription?", "No. Kinetic Garden and Pocket Jazz Theater are separate one-time purchases, and each can be previewed. Tuning, the metronome and chords stay available without a theme purchase."],
      ["Does 1.1.5 upload practice audio or usage analytics?", "No. The microphone is used only for live on-device tuning and is not saved or uploaded. Version 1.1.5 does not initialize PostHog or send usage or diagnostic analytics events."],
    ],
    related: ["guitartool-1-1-6", "themes-and-purchases", "guitartool-1-1-4", "offline-guitar-tools"],
  },
];
