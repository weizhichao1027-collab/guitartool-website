# 2026-11-29：Google Play 公开版本改为 1.1.5

Play 正式轨道在 2026-11-29 回读为已发布：手机 1.1.5（6）与 Wear OS 1.1.5（1000004），发布时间 2026-11-27 21:32。网站把当前公开事实从“Play 仍是 1.1.4”改为两边都是 1.1.5，并写明 Play 同样有十二套一次性主题。页面上的主题图仍是 1.1.4 商店素材，图注继续说明机械花园和口袋爵士剧场不在这些旧图里。使用分析保持关闭。下方 11 月 18 日记录保留当时语境。

# 2026-11-18：App Store 1.1.5 与 Google Play 1.1.4

本节是当前公开状态。2026-11-18 的 Apple 公开 Lookup 在美国区和中国区都返回 1.1.5，`currentVersionReleaseDate` 为 2026-11-16T05:14:11Z。同一天的 Google Play 公开页仍显示 Android / Wear OS 1.1.4。网站按这两个事实更新，没有把未公开的 Android 1.1.5 写成已上架。核心工具免费、无订阅；机械花园和口袋爵士剧场只写成 App Store 1.1.5 的一次性主题。使用分析保持关闭。下方 10 月 26 日记录保留当时语境。

# 2026-10-26：1.1.4 已上架与三站更新

以下为当时记录，不再代表当前公开版本。用户确认 iOS 已上架，Apple 美国区公开 Lookup 回读 1.1.4，发布时间为北京时间 2026-10-26 06:14:15。中国区两种 Lookup 请求返回 resultCount=0，不能据此推断下架，也不能声称所有地区已核验。美国公开页面包含三款新主题名称；本轮未重查 ASC 单独内购状态或真实交易。

- 13 语言首页、中英支持、Press Kit 和相关隐私指南统一为正式 1.1.4。移除过时的可选开启分析说明：本版停用使用分析，无分析入口、不初始化 PostHog、不发送事件。历史测试数据不宣称已删除。
- 十套独立一次性付费主题、四款免费外观；布偶、怪兽、马戏团三款新增。新增中英 `guitartool-1-1-4` 和 `themes-and-purchases` 四页，覆盖设备边界、预览/购买/恢复、待批准、离线、Android 尚无公开发布确认。核心工具持续免费。
- 新增 35 份有来源的 WebP：13 语言主题制作图、12 份中英功能制作图、10 份当前 iOS 中文原生节拍器截图。`public/release-1.1.4/sources.json` 与制作脚本保存 SHA-256 和来源；英文画廊明确标注中文界面。旧图和视频保留真实历史版本范围，原始制作源不覆盖。
- SEO/GEO：207 canonical 页面、94 条图片映射，新增指南进入目录、首页、支持和 sitemap；13 语言 hreflang、独立静态语言、正文/FAQ/结构化数据一致、面包屑三层、官方商店/支持/政策互链。保持现有渠道归因，无新增埋点。参照 Google AI features 指南，不杜撰评分、地域价格、专用 AI schema 或已收录结论。
- Next/eslint-config-next 更新至 16.4.3，Zod 锁至 4.6.7，解决当前依赖门禁报出的公告；保留现有 scoped glob override 及其真实行为测试。详见 DEPENDENCY_NOTES.md。
- 验证：18 项测试、Lint、TypeScript/static build、完整依赖审计零 advisory；210 HTML、297 本地目标、230 提取外部目标的静态审计通过，外链不是逐个联网测试。30 个浏览器视图（10 页面 × 375/768/1440）均单 H1、无横向溢出、无缺 alt、图片解码成功，含阿拉伯语 RTL。英文隐私页无 JS 可读。设计门禁营销 97/100、隐私 100/100，保留 acquisition.css 原有 width 动画提醒，不等同全面无障碍认证。
- 初轮问题：Press Kit 漏导入 Link 导致 Lint/TS 失败，已补齐并最终全套通过；资产脚本首次从错误工作目录执行失败，改在营销仓库运行成功；初次截图未等待懒加载解码出现空图，最终等待实际解码后重新采集。初轮依赖审计失败与最终通过日志均保留。
- 隐私独立仓库：iOS 中英 2026-10-26，Android 2026-10-21 原字节保持；10 项生成器测试通过。本仓库不包含原生 App/隐私站源，发布相互独立。

生产发布完成：内容 `5b8907788165f2a6607adfccb12364babe3c2b81`、标签 `release/website-1.1.4`；[Pages Actions 40251552551](https://github.com/weizhichao1027-collab/guitartool-website/actions/runs/40251552551) 构建、部署、搜索通知均成功。隐私 `732d7b9` 的 Pages 为 built。线上 **296/296** 项核对通过，279 项字节一致、17 个客户端页面仅 Next 随机 build ID 不同，其余字节一致。营销 207 URL、隐私 3 URL 的 IndexNow 均 HTTP 200。主 App 完整交接与证据位于 `docs/release/website-1.1.4-2026-10-26/`；GitHub Pages 为唯一发布目标，旧 Sites 不更新。部署与 IndexNow 接收不等于搜索收录、排名或 AI 引用。

---

# GuitarTool 市场推广与网站交接

## 2026-10-11：1.1.3 已上架，营销、支持与隐私全面更新

本节为当前状态，下方各原日期的版本、部署与依赖结论保留为历史。

- Apple 中国区与美国区 Lookup 均回读 `1.1.3`，发布时间 `2026-10-10T17:56:36Z`，北京时间 2026-10-11 01:56:36。Build 18 依据签名包与 ASC 关联，公开 Lookup 不提供 Build。商店列示销售者为 Shanghai Qishan Cultural Communication Co., Ltd.；支持联系人沿用 Zhichao Wei。
- 13 语言首页、中英支持、Press、README、FAQ 与软件结构化数据已同步。iPhone/iPad 新增内置离线中文人声数拍，停止播放后在“设置 → 音色 → 人声”按当前 BPM 试听一到四；每小节报主拍，最多十二拍，细分仍用点击。所有界面语言都使用中文语音，Watch 与网页工具没有这款音色，播放不申请麦克风或调用运行期云合成。
- 补齐 BPM 输入面板的完成、取消、下滑丢弃与 20–500 范围、有效本地化十进制整数字符说明；确认沿用手动调速退出分段训练，取消保留训练，播放中确认保留倒计时期限。支持页同时补预设目标同步、中断后渐进提速恢复、大字号与计时稳定性改进。
- 新增中英 `voice-counting-metronome` 和 `metronome-bpm-widget` 四页指南，接入首页、支持、指南目录、相关内容、FAQ 与节拍器 CPP 下载。iOS 27+ 超大竖排 Widget 取决于系统、设备和可用空间；旧小、中、大号继续支持，Swing 仅配八分细分。更新静音、分段、渐进提速、原生/网页差异及 Watch 音频排障；Watch 仅在后台音频路由成功启用后继续暗屏播放，前台扬声器回退在非活跃时停止。
- 四款免费外观、七款独立付费主题保持原商品范围，没有新增权限。网站训练图与商店 273 张图沿用 1.1.2 成品，caption/alt/图片 sitemap 明确来源；不把旧图描述成新的人声或竖排 Widget，旧视频也保留历史演示范围。
- 隐私站 2026-10-11 中英政策补人声素材、本地设置、主动支持邮件、StoreKit、商店销售者及浏览器工具/托管范围。生成器输出真正单语、静态可读的 `/` 与 `/en/`，没有隐藏的另一语言正文；独立 canonical/hreflang、OG/Twitter、JSON-LD、日期与目录。英文不含可执行 JS，中文仅兼容旧 `?lang=en`；目录链接最小高度 44px。Android 政策逐字节保留，lastmod 2026-10-10，审核示范资料不删改。
- SEO/GEO：203 canonical URL、13 语言入口、72 图片映射，正文、FAQ、WebPage/Breadcrumb/SoftwareApplication 与下载目标一致。真正更新页面使用 10 月 11 日，旧和弦内容与图片保留历史日期。按 [Google AI 搜索指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)维护具体答案、设备范围、事实来源与内部链接；不编造评分、地域购买价或特殊 AI schema。IndexNow 是通知接收，实际 Search Console 收录/排名/AI 引用未确认为成功；主机根 robots.txt 回读 404，项目目录文件不控制共享主机根。
- 验证：Next 16.3.8/TypeScript 构建、Lint、18 个浏览器音频/渠道/真实 Next glob 行为测试通过；206 HTML、285 本地目标、227 提取外部目标的静态审计及 203 canonical/13 首页/8 指南/72 图片 release 门禁通过。外部目标计数不表示逐个联网验证。当前生产与开发完整依赖 audit 零已知 advisory；旧工作区的音频生命周期和 scoped tinyglobby 修复先保存为 `2397a6a`，已取代历史 braces 例外，见 `DEPENDENCY_NOTES.md`。Pages Actions 改为完整 `npm test`。
- 375/768/1440px 浏览器检查与 1024px 首页复验通过，图片正常，无 JS 错误；修复窄屏支持标题、指南 breadcrumb 对齐、平板导航重叠和 hero 装饰横向滚动，保留原有品牌。英文隐私在禁用 JS 的三种宽度仍可阅读和通过键盘跳转；自动设计门禁通过。具体观察与截图路径见 App 交接目录的 `visual-audit.json` 和 `design-gate.json`。
- 生产内容为 `d4351ccb22b49619d6dee42525e8d295cb56484c`（功能内容 `6ffe2ff`），标签 `release/website-1.1.3`。[Pages Actions 38116658908](https://github.com/weizhichao1027-collab/guitartool-website/actions/runs/38116658908) 的 build、deploy、notify-search-engines 全部成功，IndexNow 接受 203 URL，HTTP 200。隐私最初 `af0a2b7` 保留 `release/privacy-1.1.3`，44px 修复后生产为 `1792e5ae2a1978f4a201820124c85431b4701f5f`，标签 `release/privacy-1.1.3-accessibility`，Pages built，IndexNow 3 URL 返回 200。
- 全量公开回读 **281/281** 通过：所有 canonical HTML、11 个引用 JS/CSS、58 个唯一索引图片及两个隐私图标、三个营销元数据文件、隐私三页及 sitemap。普通 HTML/资产严格比字节；17 个保留客户端运行时的页面仅允许 Next 随机 build ID 不同，其他字节与 JS/CSS 一致。一张俄语和弦分享图的传输截断单独重试成功，初次错误保留在报告中。本节后续纯文档提交 `[skip ci]` 不改变已验证页面。

主 App 源码发行提交 `a57716a` 与 `release/1.1.3-build18` 中 339 个签名快照文件一致，75 份交付证据与语音工具另存 `fbe4451`。App 没有 remote，Android 既有未提交工作保持原样；网站与隐私各自推送 main。完整机器记录、重建命令、Git 交接标签和三仓库恢复包见上级 `docs/release/website-1.1.3-2026-10-11/README.md`。GitHub Pages 继续为唯一现行营销目标，旧 Sites 不更新。

## 2026-10-08：1.1.2 上架后全站更新

- Apple 中国区 Lookup 回读 `version=1.1.2`，公开上架时间 `2026-10-07T15:45:52Z`（北京时间 10 月 7 日 23:45:52）。Build 17 来自本地签名包与提审记录，不从公开 Lookup 推断。
- 13 语言首页、双语支持、Press Kit、README、FAQ 与 SoftwareApplication 统一为 1.1.2。新版提供有声／静音小节、最多六段速度（20–500 BPM、每段 1–64 小节），可保存为自定义预设；循环关闭后保持末段速度，手动调速／TAP 退出分段训练。明确编辑器为 iPhone/iPad 原生功能，网页、Watch、小组件不宣传同等训练编辑能力。
- 新增中英双语 `silent-bar-metronome` 和 `staged-tempo-training` 指南；首页、支持与指南目录可达，FAQ 对应正文，下载进入节拍器 CPP。此前本地的三组双语排障指南也随本轮一起发布。
- 七套完整主题分别一次性购买，新增玄玉声场，四款基础外观和练习功能仍免费。展厅、索引、媒体下载使用真实 Jade 原生截图；英文明确说明图中为中文界面。13 张本地化训练图由 1.1.2 商店成品压缩生成，来源与 SHA-256 在 `public/release-1.1.2/sources.json`，生成器为 `scripts/prepare-release-1.1.2-assets.mjs`（在本目录运行，需旁边的 App 交付素材）。旧视频按早期核心功能演示标注。
- 隐私站仍独立部署，新增静态 `/en/`，中英文 canonical/hreflang 与日期同步；说明训练设置、本机评分资格、Apple 购买和主动支持邮件。所有英文网站入口指向英文隐私页。主工程 `scripts/build_privacy_site.py` 从双语 `privacy-policy.html` 生成两个静态页面与 sitemap。
- SEO/GEO：可抓取正文、明确功能边界、真实截图、canonical、14 条语言替代链接、FAQ/WebPage/Breadcrumb/SoftwareApplication、主 sitemap 和图片 sitemap 一致。新指南与实际更新页面使用本次修改时间，原有和弦页保留原日期。没有虚构评分或保证 AI 推荐／排名。依据 [Google 官方 AI 搜索指南](https://developers.google.com/search/docs/appearance/ai-features)。
- 校验：Lint、含 TypeScript 的 Next 16.3.8 构建、5 项渠道测试、静态审计（202 HTML、281 本地目标、219 外部目标）、新版 SEO 审计（199 canonical 页面、13 语言、4 训练指南、72 图片条目）通过。390px 首页、支持、指南、阿拉伯语和 Press，以及 1440px 主题展厅检查；修正 Press 视频下载卡片窄屏溢出。英文隐私在禁用 JavaScript 时正常显示。
- 依赖：Next / eslint-config-next 16.3.8、sharp 0.35.5，更新兼容的 brace-expansion、source-map-js；生产依赖 audit 为 0。开发期 braces 的唯一未修复 advisory 及精确链暂定例外，2026-11-08 UTC 到期；门禁仍检查全部其他高危／严重问题，见 [DEPENDENCY_NOTES.md](./DEPENDENCY_NOTES.md)。不能宣称整个开发树零漏洞。
- 发布完成：内容提交 `15d089396e31158d3267ccabdf3af4485af65d14` 已推送 `main`，[Actions 37657400094](https://github.com/weizhichao1027-collab/guitartool-website/actions/runs/37657400094) 的 build、deploy、notify-search-engines 全部成功；IndexNow 接受 199 URL，HTTP 200。40 项公开回读全部通过，含 13 语言、双语支持、四个指南、两种 sitemap、新图与隐私两页；新图哈希与本地一致。隐私内容提交 `0b27a75` 的 Pages 已 built。GitHub Pages 是唯一现行营销发布目标，旧 Sites 不更新。
- 抓取边界：主机根 robots.txt 返回 404，未禁止爬取；项目目录中的 robots.txt 不能作为主机根控制文件。Search Console 的实际收录/排名未核验，发布与通知不等于收录。本节最终补记为纯文档提交，不改变已验证的静态页面。

## 2026-10-06：目录与 Git 整理

三组双语排障指南、指南目录、导航、结构化数据和渠道改动已保存到独立本地提交。Lint、Pages 构建、5 项渠道测试和静态审计通过（198 HTML、274 本地目标、212 外部目标），随后清除 node_modules、.next 和 out；用 npm ci 与 npm run build:pages 重建。推广稿和复盘工作簿已移入上级资料归档，本轮没有推送或部署网站。源码恢复包见上级资料归档/04-仓库备份/。

## 2026-09-29：搜索排障内容与开发者故事（已本地归档，待发布）

- 分支 `codex/growth-content-20260929` 新增三组中英文指南：调音读数跳动、新手节拍器跟拍、和弦转换；新增中英文指南目录，接入导航、面包屑、canonical/hreflang、结构化数据和 sitemap。新增内容使用本次日期，其余指南保留原日期。
- 下载链接增加 `seo_tuner_jumping`、`seo_beginner_metronome`、`seo_chord_changes`；渠道白名单补充 `v2ex`、`jike`，仅保留渠道级来源，不声称逐篇归因。
- Lint、含 TypeScript 的 Pages 构建、5 项渠道测试及静态链接审计通过：198 个 HTML，274 个本地目标，212 个外部目标。8 个新增页面 canonical、主标题、JSON-LD 存在性和 sitemap 校验通过；390 px 调音排障页无横向溢出、无破损图片，目录与正文已做视觉检查。
- 开发者故事的小红书、V2EX、公众号版本与三篇搜索指南可读成稿保存在主工程 `资料归档/03-市场研究/02-推广策略/开发者故事与搜索内容-2026-09-29/`。带公式的四表复盘工作簿保存在 `资料归档/03-市场研究/02-推广策略/推广复盘-2026-09-29/`，仅录入截至 9 月 19 日的历史基线，当前推广数据按用户要求以后再收集。
- 原阶段尚未提交；2026-10-06 已本地提交，仍未推送、部署或代发文章；以上均为本地验证，不代表已收录或产生推广效果。发布目标仍为 GitHub Pages。

## 2026-09-28：官网视觉修正与托管决定（现行）

- 中英文首页的大号小组件已改用 1.1.1 的真实界面，能看到细分节奏与 Swing；六套付费主题的完整节拍器页面组成响应式展厅；“你的练习，跟着你走”设备图改为随内容自然撑开，手机与桌面均完整显示。新增图片同时进入 image sitemap，中英文首页的 sitemap 修改时间更新。
- GitHub Pages 是唯一营销站发布目标。原 Sites 第二部署已经限制为仅所有者访问，用户决定此后不再更新。仓库删除 `.openai/hosting.json`、Sites/Vinext 配置及依赖；`npm run dev` 使用 Next，`npm run build` 与 Pages 静态构建一致。旧 Sites 版本和 ID 仅作历史追溯，不参与后续发布。
- 本轮本地核验：`npm ci --ignore-scripts`、Lint、TypeScript、4 项渠道链接测试、Pages 静态构建及链接审计通过；导出 190 个 HTML，审计 266 个本地目标和 201 个外部目标，image sitemap 共 53 个图片条目（本轮新增 14 个）。390 px 手机宽度的中英文首页均无横向溢出，六套主题素材完整载入，设备图留在所属版块内。上述是发布前结果，部署回读另记。
- 正式页面提交 `77ebc4bc81e05440c77e10f6025d77fda72ecf59` 已推送；[GitHub Pages Actions 36367995970](https://github.com/weizhichao1027-collab/guitartool-website/actions/runs/36367995970) 的 build、deploy、notify-search-engines 均成功。公开中英文首页、双语支持、新版大号小组件图和琴匠测绘 WebP 均为 HTTP 200；公开 image sitemap 为 53 条图片映射，含本轮新增的 14 张，主 sitemap 中英文首页 `lastmod` 均为 `2026-09-28T01:50:00Z`。旧 Sites 匿名访问为 HTTP 401。

## 2026-09-28：1.1.1 上架后网站更新

- Apple 中国区公开 Lookup 已回读 `version=1.1.1`、`currentVersionReleaseDate=2026-09-27T19:11:14Z`（北京时间 9 月 28 日 03:11:14）；1.1.1 / Build 16 的上架由产品所有者确认。现行版本功能以本节为准；下文 1.1.0 是主题展厅引入时的历史版本。
- 官网中英文首页新增 Watch 调音器实证区与 1.1.1 版本摘要；13 语言首页的最新版本区已更新。新功能为 Watch 吉他、尤克里里、贝斯、半音阶调音、手动开始/停止收音与本地音高分析，手机调音稳定性和三秒读数保留，运行时默认亮屏及可选熄屏，大号小组件细分节奏/Swing 与音频修复。1.1.0 引入的六套分别购买的内置主题仍在售，四款基础主题仍免费。
- 新增中英文 `/guides/apple-watch-tuner/` 专题，回答模式、权限、启停、本机处理与无读数排障；首页、Press Kit、双语支持页提供入口。13 张本地化 Watch 调音截图直接取自 1.1.1 商店预览成品；中英文首页/专题、13 语言版本区、Press Kit 和图片 sitemap 均已接入。旧介绍视频和社交 ZIP 仍展示当时核心功能，不能宣称其展示 1.1.1 Watch 调音器。
- SEO/GEO：`SoftwareApplication.softwareVersion` 为 1.1.1；页面标题、描述、可抓取正文、FAQ、ContactPage、canonical/hreflang、主 sitemap 和图片 sitemap 同步。Google 官方并无专用 GEO 标记；用可核验的功能事实回答搜索问题，不虚构评分、价格或收录结果。GitHub Pages 继续是 canonical；此段记录的 Sites 第二部署现已按上节停用公开访问。
- 本地验证：`npm run lint`、`npx tsc --noEmit`、4 项渠道链接测试、`npm run build:pages`、`npm run audit:pages` 通过；导出 190 个 HTML，审计 254 个本地目标及 201 个外部目标。发布回读与 Git 记录见主工程 `docs/release/WEBSITE-RELEASE-2026-09-28.md`。
- 发布结果：GitHub Pages 主站内容提交 `53a94ec`、sitemap/交接提交 `d4e8702` 的 Actions 均成功，IndexNow 接受 187 个 URL；隐私仓库 `1b22215` 的 Pages 构建为 `built`。Sites 最终版本 **23**，源提交 `e818e0b`，部署 `appgdep_6ab9aea1016c8191a13acf94d17f2f2a` 为 `succeeded`；其版本 22 是同轮中间部署。

## 2026-09-25：1.1.0 上架后网站更新

- 产品状态：用户确认 1.1.0 已上架；本轮按 1.1.0 / 六套独立非消耗型付费主题更新公开内容。Apple 中国区公开 Lookup 核对 `version=1.1.0`、`currentVersionReleaseDate=2026-09-25T08:25:07Z`（北京时间 16:25:07）。公开搜索摘要仍可能缓存 1.0.8，不能据此回退站点文案。准确商店页面为 [GuitarTool](https://apps.apple.com/app/id6761914163)。
- 页面：中文与英文首页、其余 11 种语言首页、双语技术支持页、Press Kit、闪光灯节拍专题的隐私摘要、双语 README 已同步。旧 1.0.8 新增功能保留为历史版本说明；1.1.0 的“即将推出 / 五套”预告已撤下。
- 视觉：从归档的真实本地化 App 截图生成 `public/luthier-atlas.webp` 与 `public/en-luthier-atlas.webp`（833 × 1809），用于中英文首页，英文图也进入 Press Kit 与 image sitemap。旧 36 秒和 24 秒视频没有展示 1.1.0 主题，仍作为核心功能历史素材，并在 Press Kit 明示范围。
- 技术支持：增加“购买后主题仍未解锁”中英文排障，说明六笔独立购买、使用同一 Apple 账户、联网后从主题展厅“恢复购买”，且不要求用户发送付款资料。
- SEO/GEO：版本 `SoftwareApplication.softwareVersion` 统一为 1.1.0；网页标题、描述、OG/Twitter、FAQ、图片 alt、图片 sitemap 与主 sitemap 更新日期保持一致。公开主站继续为 canonical；13 语言 `hreflang`、可抓取正文、robots 和现有结构化数据保留。Google 官方说明生成式搜索仍以常规 SEO、可索引的可靠正文和与页面一致的结构化数据为基础，不存在专用 GEO schema。参考 [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)。
- 本地验证：`npm ci --offline`、`npm run lint`、`npx tsc --noEmit`、4 项渠道链接测试、`npm run build:pages`、`npm run audit:pages` 均通过；静态导出 188 个 HTML，239 个本地目标、199 个外部目标通过链接审计。
- 部署与复核：GitHub 网站内容提交为 `f68a70a7961c4780ac43bad091973c8700211841`；[Pages Actions 36158174694](https://github.com/weizhichao1027-collab/guitartool-website/actions/runs/36158174694) 的 build、deploy、notify-search-engines 全部成功，IndexNow 提交 185 个 URL 返回 200。后续交接文档提交不改变网页内容。公开首页、`/en/`、双语支持、Press Kit、`robots.txt`、两个 sitemap 和两张新截图均回读成功。隐私仓库 `main` 为 `3b633077cdff0b54f9e9d2c6a50e651d28f7f951`，Pages 构建完成，公开页面已核对 1.1.0 与六套主题。
- OpenAI Sites：原公开第二部署同步为版本 **21**，来源提交 `290136e88f6fdf6507df85f591184764a9636db0`，部署 `appgdep_6ab6a03097a081918304556b5f1b0594` 状态 `succeeded`。公开首页、英文首页、双语支持、Press Kit 和新截图回读 HTTP 200。Sites 源分支在 GitHub 主站内容上保留独立提交；媒体包、社交图和视频改由 canonical GitHub Pages 提供，避免在 Sites 构建包重复托管。版本 20 因远端构建不支持依赖来源而失败，版本 21 改用从该来源提交本地构建的归档成功发布。Search Console 的重新抓取与收录仍需观察，不能把部署或 IndexNow 成功当成已收录。

> 历史记录（2026-09-09）：独立仓库 HEAD `246424f` 当时将网站内容更新为 1.1.0 预告与五套付费主题；公开 App 当时仍为 1.0.8。此段及下文 9 月 5 日的渠道数字与 Sites 状态仅供追溯，以 2026-09-28 新节为准。

最后更新：2026-10-11

本文件是 `marketing-site` 独立仓库的运营与技术交接入口。App 工程发布、Watch、Widget 和主题架构的完整记录见上级目录 `APP交接文档.md`；本文件只维护营销页面、免费推广和搜索收录事实。

> 2026-09-05：用户确认 1.0.8 已发布，审核期间隐藏的 1.0.8 功能介绍现已恢复到中文/英文首页、其余 11 个语言首页、Press Kit、双语支持页、视觉节拍器专题页、结构化数据与平台素材脚本。未随 1.0.8 发布的 Morning Mist/完整主题画廊仍保持隐藏。

### 2026-09-05 推广执行补充

- Apple US Lookup 当日回读：1.0.8，免费，公开发布日期 `2026-09-05T01:57:53Z`。AppAgg 实际详情仍停在 1.0.7；搜索摘要还可能显示 1.0.6，不将聚合目录的缓存当作当前商店状态。
- Google Search Console 当日概览：3 个网页已编入索引、0 次搜索点击；主 sitemap 最初显示无法读取，上次读取为 8 月 27 日。已核对它指向正确的 `/guitartool-website/sitemap.xml`，公开请求为 HTTP 200、XML 合法。本轮分别提交主 sitemap 与 image sitemap，界面均提示成功，但列表仍显示“无法抓取”，尚未确认解决。中文 `/guides/visual-metronome/` 的实时检查完成，界面确认“已请求编入索引”“已将网址添加到优先抓取队列中”；请求成功不等于已收录，不重复提交。
- B 站视频 `BV1bY4d6GEkw` 操作前公开快照：170 播放、5 赞、2 收藏、1 分享、1 评论。这是视频数据，不能当作网站访问或 App 下载。本轮以现有登录的“吉他手卫老师”账号补上 App Store 下载链接、官网入口、1.0.8 说明并修正“搜素”错字；创作中心返回“稿件投递成功”，随后公开视频接口已回读到完整新简介和 `organic_bilibili` 下载链接，确认生效。
- 同账号另有 1.0.8 更新动态草稿，标题“免费练琴工具，1.0.8 更新了”。中文内容已核对；发送前弹出《动态使用规范》及“确认并发送”，因需要用户确认接受规范，尚未完成发布，不计作已触达或已发布内容。
- `public/campaign-links.js` 将已知 `utm_source` 映射为固定的 `organic_*` App Store Campaign，例如 B 站 `organic_bilibili`、X `organic_x`、GitHub `organic_github`。普通网页内链保留来源，下载链接保留对应功能的 `ppid`。未知来源、任意 `utm_campaign` 内容、其他应用、媒体与外站不转发；不使用 cookie、浏览器存储、网络采集或第三方统计 SDK。无来源/无 JavaScript 的访问继续使用原 `site_*` / `seo_*` 链接；Safari 原生 Smart App Banner 不计入这段网页链接转换。
- 按 [Apple 当前官方说明](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/)，复用已经从 App Store Connect 获取的 Provider Token `128747267`，以不同 `ct` 区分活动；无需每个渠道重建 Provider Token。Campaign 名称限制按 30 字符校验。数据有隐私门槛与延迟，未显示不能填成 0 下载。
- GitHub README 更新为双语产品介绍，提供下载、免费网页工具、真实演示和教师/媒体入口。恢复的发布页面在 sitemap 中使用实际 9 月 5 日更新日期，未改动的指南与和弦内容保留原日期。
- 验证：渠道归因 4 项行为测试、lint、两套生产构建和静态链接检查通过；188 个 HTML、239 个本地目标、199 个外部目标。渠道测试加入 Pages 发布门禁。
- 发布：GitHub `57911cea64e024324dbac3928b1ce1594a3051f8` 的 [Actions 33958807896](https://github.com/weizhichao1027-collab/guitartool-website/actions/runs/33958807896) 构建、部署、搜索通知全部成功；日志确认向 IndexNow 提交 185 个 URL，HTTP 200。线上首页、英文视觉节拍器指南、渠道脚本和 sitemap 均回读 HTTP 200 及新内容。Sites 同源版本 19 的部署状态为 `SUCCEEDED`；未把无登录请求的 403 当成上线页面内容验证。

## 1. 平台与职责

| 平台 | 职责 | 地址或标识 | 访问状态 |
| --- | --- | --- | --- |
| GitHub Pages | 面向普通访客与搜索引擎的公开主站、canonical 来源 | https://weizhichao1027-collab.github.io/guitartool-website/ | 公开 |
| GitHub | 源码、版本历史、Pages 自动部署 | https://github.com/weizhichao1027-collab/guitartool-website | 仓库权限控制 |
| OpenAI Sites（历史） | 已停用公开访问的旧部署，不再维护 | https://guitartool-studio.weizhichao1027.chatgpt.site | 仅所有者可访问；最后公开版本为 23 |
| App Store Connect | App 产品页、三个自定产品页、精选提名 | App ID `6761914163` | Apple 账号权限控制 |
| Google Search Console | Google 所有权、sitemap、索引请求 | GitHub Pages URL-prefix 资源 | Google 账号权限控制 |
| IndexNow | 主动通知支持该协议的搜索引擎 | GitHub Actions 自动调用 | 自动 |

没有使用 Vercel、Netlify 或 Cloudflare Pages。对外分享、SEO canonical、App Store 营销网址和技术支持网址均应使用 GitHub Pages。旧 Sites 地址不再公开，也不参与后续更新。

历史 Sites 项目 ID：`appgprj_6a8a503888348191be812170e152a86c`；仓库中的托管配置已移除。

## 2. 当前内容库存

- 中文产品首页与英文产品首页。
- 11 个其他语言入口；与中英文合计 13 种语言。
- 在线调音器：13 种语言各一页；音频只在浏览器本地分析，支持十二平均律、吉他 EADGBE 与尤克里里 GCEA 参考模式。
- 在线节拍器：中文与英文各一页。
- 高意图练习、教学与工程内容页：52 页，即 26 个主题的中英文版本。
- 热门和弦目录与详情：吉他 50 页、尤克里里 50 页，共 100 个详情页，另有两个目录页。
- Press Kit / 媒体资料中心，内含单图下载、13 语言完整素材包、视频预览与深度内容入口。
- 中英文技术支持页：`/support/` 与 `/en/support/`，覆盖当前 1.1.1、主题恢复购买、权限、Watch 调音、手机调音读数、节拍器、亮屏、后置闪光灯节拍、Widget 和和弦卡片排障。
- 13 张本地化“和弦卡片－保存与分享”真实 App Store 预览图；中英文首页、其余 11 个语言首页、双语和弦分享指南与 Press Kit 均使用对应素材。
- 52 张本地化社交推广图：13 种语言 × 横版、信息流竖版、Story/Reels、视频缩略图四种规格；完整 ZIP 与 CSV/JSON manifest 已进入 Press Kit。
- 4 支 36 秒完整介绍：GitHub Pages 网页分发版为中英文各一支 854 × 480 横屏与 480 × 854 竖屏，均含音频；中英文首页按屏幕方向自动选择，Press Kit 提供四支在线播放与下载，公开 Media Kit Release `media-kit-1.0.8` 另作下载备份。1080p 原片保留在项目资料归档中，网页压缩版不得覆盖原片。
- 4 支 24 秒短版：中英文各一支 886 × 1920 App Preview 候选与 1080 × 1920 社交版；App Preview 仅作为候选，上传前必须按当期规格复核。
- `robots.txt`、`sitemap.xml`、`image-sitemap.xml`、Web App manifest、Open Graph 图片、IndexNow 验证文件。
- 当前本地构建生成 191 个静态页面/路由与 188 个 HTML 页面；主 sitemap 包含 185 个公开 URL，图片 sitemap 包含 22 个图片条目。

2026-08-28 为 1.0.8 新增或更新：

1. 兼容 iPhone 的后置闪光灯节拍：全部主拍或仅重音、三档强度、预设保留、自动关闭、不拍照，并包含频闪/耗电/发热安全说明。
2. 中英文首页、11 个其他语言首页与 Press Kit 统一为 1.0.8；13 种语言均有当前版本更新说明。
3. 中英文独立技术支持页面与 `site_support` App Store Campaign。
4. 中英文横屏/竖屏 36 秒完整介绍接入首页和 Press Kit；截图与原有 24 秒短版保持不动。
5. 13 个 App Store 本地化的支持网址已经逐语言保存并回读：简体中文、繁体中文使用 `/support/`，其余 11 个语言使用 `/en/support/`。
6. 30 天推广看板、1.0.8 渠道总表、B 站发布文案与 13 语言常青社交文案已经同步为“1.0.8 已上线”的统一口径。
7. 新增“视觉节拍器 / Visual Metronome”中英文常青页面，覆盖全部主拍/仅重音、三档强度、主拍与细分边界、自动关闭、不拍照与频闪安全说明，并导向 Metronome 自定产品页。
8. 新增 Tap Tempo、Swing、渐进加速、吉他六弦调音和和弦指法查询 5 个高意图主题的中英文版本；各页使用独立 Campaign、对应 Tuner/Metronome/Chord 自定产品页和移动端固定下载入口。
9. 新增 3 张竖版平台封面、三组中文平台稿、三条短视频脚本、英文短帖和 30 天内容发布 CSV；文件位于上级目录 `资料归档/03-市场研究/03-推广素材/平台社交内容包/`。

2026-08-27 本轮再新增的两个双语内容主题：

1. 给吉他/尤克里里学生分享准确和弦图的教学流程
2. Apple Watch 节拍器将声音时钟与界面刷新分离的工程复盘

2026-08-27 为 1.0.7 新增的两个双语功能主题：

1. 和弦卡片预览、保存到照片与系统分享
2. Apple Watch 落腕、屏幕变暗或 App 非活跃后继续播放声音节拍

2026-08-26 新增的 6 个双语主题：

1. Drop D tuning
2. DADGAD tuning
3. Open G tuning
4. Half-step down / 吉他降半音
5. Chromatic tuner / 十二平均律调音器
6. Ukulele High-G 与 Low-G GCEA

2026-08-26 第二轮新增的 4 个双语主题：

1. 吉他六根弦标准、Drop D 与降半音频率表
2. 变调夹移调表与和弦换算
3. 节拍器渐进提速与节奏训练方法
4. 4/4、3/4、6/8 等拍号与数拍方法

主要文件：

- `app/lib/landing-pages.ts`：原有高意图页面数据与聚合入口。
- `app/lib/tuning-pages.ts`：本轮新增的 12 个双语调弦页面。
- `app/lib/practice-pages.ts`：频率、变调夹、节奏训练和拍号的 8 个双语页面。
- `app/lib/feature-pages.ts`：和弦卡片、Watch 后台声音、教学流程、工程复盘与视觉节拍器共 10 个中英文常青页面；页面正文使用当前事实口径，不硬编码已经过时的发布状态。
- `app/lib/intent-pages.ts`：Tap Tempo、Swing、渐进加速、吉他六弦调音和和弦指法查询 5 个主题的中英文高意图页面。
- `scripts/build-platform-social-covers.mjs`：从已跟踪的正式网站素材生成 3 张 1080 × 1920 平台封面；生成件只进入上级资料归档。
- `app/components/SupportPage.tsx`、`app/support/page.tsx`、`app/en/support/page.tsx`：双语技术支持与结构化 FAQ。
- `app/image-sitemap.xml/route.ts`：13 张本地化和弦分享图与 9 个编辑素材的图片 sitemap。
- `public/media-kit/`：公开媒体包、精选社交预览与网站轻量视频；高码率视频原片在上级目录 `资料归档/03-市场研究/03-推广素材/视频/`。
- `public/media-kit/video/GuitarTool-Full-Intro-{zh-Hans,en}-{854x480,480x854}.mp4`：四支 GitHub Pages 网页分发版；横屏/竖屏、语言和分辨率都写入文件名。对应 1080p 原片只在上级资料归档维护。
- `public/media-kit/GuitarTool-1.0.7-social-kit-13-locales.zip`：历史文件名保留以避免破坏既有链接；包内标题、清单和文案已改为不绑定 1.0.7 的常青口径。
- `public/*-chord-card-share.webp` 与 `public/chord-card-share.webp`：从 13 种语言真实上传截图生成的站点优化版素材；不要用单一语言图片覆盖其他语言。
- `app/lib/tuner-locales.ts`：13 种语言在线调音器文案与 metadata。
- `app/components/TunerTool.tsx`：浏览器本地音高检测、模式切换和麦克风生命周期。
- `app/lib/site.ts`：App Store Campaign 与三个自定产品页的下载链接分流。
- `app/components/LandingPageView.tsx`：指南页面、FAQ 和结构化数据。
- `app/sitemap.ts`、`app/robots.ts`：搜索引擎入口。
- `app/layout.tsx`：全局 metadata、App Links、Open Graph 与 Google 所有权验证。
- `scripts/submit-indexnow.mjs`：读取线上 sitemap 并提交全部 URL。
- `.github/workflows/pages.yml`：Pages 构建、部署和 IndexNow 通知。

## 3. App Store 免费推广状态

### 主 ASO

- 13 种商店语言的名称、副标题、关键词、描述、推广文本、更新说明和 URL 已完成。
- 关键词已覆盖调音器、节拍器、节奏、练习、吉他、尤克里里与和弦。
- 1.0.8 Build 8 已在 App Store 上线；13 种语言文案、审核备注、支持网址与 7 张复用截图构成当前公开发布基线。上线后的改动先积累数据，不为小幅措辞频繁改动主产品页。
- 主产品页当前使用 7 张截图，顺序为：节拍器、调音器、和弦库、和弦分享、四套主题、Widget、多设备。
- 1.0.8 推广文本、完整描述和更新说明均按当前完整改动更新；网站、Press Kit、支持页与归档推广文案统一使用后置闪光灯节拍及可靠性改进的事实口径。
- 1.0.8 继续复用 1.0.7 的 7 张截图，本轮不替换、不移动截图。
- App Preview 当前为 0；四支 36 秒完整介绍没有上传到 App Store。
- 2026-08-28 已保存并回读审核备注：除 Watch 后台声音说明外，中英文备注还包含 Flash Beat 的真机路径、后置闪光灯硬件条件、全部主拍/仅重音、三档强度、预设保留、停止/离页/后台自动关闭以及不拍照的安全边界。
- 简体中文与繁体中文的技术支持网址为 `https://weizhichao1027-collab.github.io/guitartool-website/support/`；英语、阿拉伯语、德语、俄语、法语、韩语、葡萄牙语（巴西）、日语、土耳其语、西班牙语（西班牙）和意大利语均为 `https://weizhichao1027-collab.github.io/guitartool-website/en/support/`。13 个语言已逐项回读，保存按钮最终为禁用态。

### 精选提名

- 已提交，Nomination ID：`bbacdffa-7dd1-4efd-9ecc-b7d7a2f73ecd`。
- 标题：`GuitarTool 1.0.7｜离线练习工具全面升级`。
- 类型：App 增强；建议日期：2026-09-01 GMT+8。
- 覆盖 iPhone、iPad、watchOS、全部地区和 13 种语言。
- 补充资料：https://weizhichao1027-collab.github.io/guitartool-website/press/
- 已提交的提名不能直接编辑；其更多操作只有导出、复制和归档。不要创建重复提名，功能材料变化统一通过上面的 Press Kit 补充网址更新。

### 自定产品页

| 页面 | ID | 深度链接 | 简体中文关键词 | 状态 |
| --- | --- | --- | --- | --- |
| Tuner Search Page | `cf763d83-4b2f-4897-86b1-42d9175c24dc` | `guitartool://tuner` | 调音器、音高 | 已批准 |
| Metronome Search Page | `ad230a27-b902-4645-b00d-3f2a5c3e3558` | `guitartool://metronome` | BPM、TAP、细分、拍号、三连音、Swing、渐进加速、速度训练 | 已批准，公开链接可用 |
| Chord Library Search Page | `67d874cf-ac10-412d-929b-b883f2039444` | `guitartool://chords` | 指板、指法图、和弦库、查询、多种按法、和弦卡片、分享、相册 | 已批准，公开链接可用 |

2026-08-28 已登录 App Store Connect 回读，三个页面全部进入“已批准”分组。它们均有 13 种语言推广文本，并分别把对应功能截图放到第一位；网站的 `ppid` 深链可直接展示对应页面。当天 17:02 曾为 Chord 与 Metronome 创建替代版本并提交，这一过程只作为历史记录保留；当前营销口径只引用三个已批准、可访问的公开页面。

Chord 新版本的简体中文关键词为“指板、指法图、和弦库、查询、多种按法、和弦卡片、分享、相册”，英语关键词为 `fretboard`、`fingering`、`chord card`、`share`、`photos`。Metronome 新版本的简体中文关键词为“BPM、TAP、细分、拍号、三连音、Swing、渐进加速、速度训练”，英语关键词为 `tempo`、`bpm`、`rhythm`、`tap`、`swing`、`meter`。Tuner 保持调弦、稳定度与本机处理主线，不创建替代版本。

### 产品页面优化与 App Preview

- 产品页面优化当前只有“创建测试”入口，没有正在运行或历史测试。
- 1.0.8 已上线，三个自定产品页均有已批准版本。当前下载样本仍不足以支撑稳定显著性，因此先保持基线并积累 7–14 天数据，不立即创建 A/B 测试。
- 中英文 24 秒 App Preview 候选与四支 36 秒完整介绍均已归档。36 秒横竖屏完整介绍用于官网、Press Kit、媒体嵌入和社交；App Store 只评估 24 秒 886 × 1920 候选，并在上传前按当期规范复核。

### 下载归因与页面分流

- 已在 App Store Connect Analytics 创建 Campaign Link，Provider Token 为 `128747267`。
- 网站首页、导航、Smart App Banner、Press Kit、调音器、节拍器和和弦页面分别使用 `site_home`、`site_nav`、`site_smart_banner`、`site_press`、`site_tuner`、`site_metronome`、`site_chords`。
- 调音器、节拍器和和弦入口同时携带对应自定产品页 `ppid`；三个页面已经批准，因此同一链接现在直接展示相应产品页。
- App 内和弦卡片采用“预览 → 保存到相册 / 分享图片”的流程，系统分享只发送图片，不附带 App Store 链接，因此不使用 `app_chord_share` Campaign。卡片的品牌名、乐器、功能标签与高把位起始品位覆盖全部 13 种语言；中文品牌名为“吉他工具”，乐器标题为“吉他和弦指法”或“尤克里里和弦指法”，和弦名称居中放在和弦图正上方，高把位示例为中文“5 品”、英文“5fr”。此功能最初在 1.0.7 公开，并继续包含在 1.0.8 中。
- 网站 `site_support` Campaign 已用于双语支持页；App Store Connect 的 13 个支持网址已按上方语言映射更新并回读，隐私政策继续使用独立隐私页 `https://weizhichao1027-collab.github.io/GuitarTool-Privacy/`。
- 2026-08-28 核对 Analytics 概览时，界面所选 90 天范围（数据更新至 8 月 26 日）显示 68 次首次下载、1,070 次展示、98 次产品页浏览和 9.3% 日均转化率；营销活动维度仍为“数据不足”。这些数值是时间范围快照，不应当作永久累计值。

## 4. 搜索引擎状态

- Google Search Console 的 URL-prefix 资源已完成 HTML meta 所有权验证。
- 验证 meta 在 `app/layout.tsx`，保持验证状态必须保留。
- `/sitemap.xml` 已于 2026-08-27 在 Search Console 重新提交一次，界面明确显示“已成功提交站点地图”；提交后即时状态仍为“无法抓取”，已发现网页 0、视频 0，属于等待 Google 异步处理的观察期。
- 新增 `/image-sitemap.xml`，已由 `robots.txt` 宣告并在线返回 HTTP 200；它不需要在同一天反复手动提交，先让 Google 随 robots 与主 sitemap 发现。
- 同一公开 sitemap 已从终端实测为 HTTP 200、`application/xml` 且 XML 校验通过。未来 24–72 小时只复查状态，不再次提交、删除或重建资源；只有 Google 返回稳定且可复现的具体错误时才排查站点实现。
- 首页已通过“网址检查”提交“请求编入索引”。Google 是否收录和排名由其系统决定。
- GitHub Pages 每次成功部署后都会运行 `notify-search-engines`；上次工作流的 `notify-search-engines` Job 已成功。本次新增双语页面后，主 sitemap 包含 175 个公开 URL。

建议在部署后 24–72 小时检查：

1. sitemap 状态是否成功；
2. 已发现网页数量是否开始增加；
3. 首页、在线节拍器、调音器指南和和弦目录是否进入索引；
4. 是否出现 canonical、移动可用性或结构化数据错误。

本轮重新提交已经完成，不要再次操作；后续只记录 Google 的抓取结果和已发现网页数量。

## 5. 构建与发布

```bash
npm install
npm run lint
npm run build:pages
npm run audit:pages
npm run build
git push github main
```

- `build:pages` 生成 GitHub Pages 的静态 `out/`。
- `audit:pages` 检查静态导出的全部 HTML 页面及其本地链接、图片、脚本和媒体目标。
- `build` 验证 Vinext/OpenAI Sites 生产构建。
- 推送 `main` 后，GitHub Actions 自动执行 build、deploy、notify-search-engines。

### 2026-08-28 当前发布基线

- 当前网站内容发布基线为 Git 提交 `340a79f3624cdca841ee5a25a0000a2db468500f`，包含“视觉节拍器 / Visual Metronome”中英文自然获客页与在线节拍器反向内链；交接文档后续提交只改变事实记录，不改变这条内容基线。
- GitHub Actions 工作流 `33155440462` 的 build、deploy、notify-search-engines 三个 Job 全部成功。
- 当前 Pages 工作流会对部分固定版本的 `actions/checkout`、`actions/setup-node`、`actions/configure-pages`、`actions/upload-artifact` 与 `actions/deploy-pages` 给出 Node.js 20 已弃用、由运行器强制使用 Node.js 24 的 annotation；这次不影响三个 Job 成功，但后续应在单独维护提交中升级到官方支持 Node.js 24 的 Action 版本并复跑完整门禁。
- 本次视觉节拍器双语页面的本地门禁全部通过：181 个静态路由、178 个 HTML、226 个本地目标、184 个外部目标；主 sitemap 175 个 URL，图片 sitemap 22 个图片条目；`lint`、`build:pages`、`audit:pages`、`build` 与 `git diff --check` 均无错误。
- 中英文视觉节拍器页面、主 sitemap 与带 `site_metronome` Campaign/Metronome `ppid` 的下载链接均已在线回读：两个页面返回 HTTP 200 `text/html`，sitemap 返回 HTTP 200 `application/xml` 并包含两个新增 URL。
- 中文首页、英文首页、Press Kit、中英文支持页以及四个网页视频均在线返回 HTTP 200；视频响应类型为 `video/mp4`，浏览器直接打开识别为媒体文档。
- 四支 36 秒网页视频为 H.264/AAC，分别是 854 × 480 与 480 × 854。向 GitHub 直接推送 1080p 大文件曾连续遭遇网络失败，因此 Pages 只保留小于约 0.7 MB 的网页分发版；不得把 1080p 原片加入 Pages 历史，也不得用网页版覆盖资料归档原片。
- 四支网页视频另备份在公开 GitHub Release [`media-kit-1.0.8`](https://github.com/weizhichao1027-collab/guitartool-website/releases/tag/media-kit-1.0.8)。网页主播放源使用同源 Pages MP4，以确保 MIME 类型和嵌入播放稳定。
- OpenAI Sites 是独立部署目标。当前线上为 Version 17，访问策略实测为公开；Sites 源仓库已同步至提交 `7485f170b40e68884fd119951f6b612e0d22b106`，但本轮没有保存或部署新版本。约 24 MB 的源码归档上传连续两次因网络失败，且公开生产部署必须取得明确授权；不要把“源码已同步”写成“新版已上线”。

### 2026-08-28 高意图获客与转化增量发布

- 新增 5 个双语高意图主题、逐页 Campaign 分流、功能页转化说明与移动端固定下载入口，并把首页和 Press Kit 统一为“1.0.8 已上线 / available now”。
- 内容提交 `5de8d988a85be1c83a284fcd9f3f5189c8c591c1` 已推送至 `main`；GitHub Actions 工作流 `33175093150` 的 build、deploy、notify-search-engines 三个 Job 全部成功，GitHub Pages 与 IndexNow 通知均已完成。
- 发布门禁全部通过：191 个静态页面/路由、188 个 HTML、238 个本地目标、199 个外部目标；主 sitemap 185 个 URL，图片 sitemap 22 个图片条目；`lint`、`build:pages`、`audit:pages`、`build` 与 `git diff --check` 均无错误。
- 发布后逐一回读 10 个新增中英文页面，并抽查首页、英文首页和 sitemap，全部返回 HTTP 200；线上 HTML 已确认独立 Campaign、目标产品页 ID 与移动端固定下载栏生效。OpenAI Sites 不在本次发布范围内。

### 2026-09-05 1.0.8 营销内容恢复

- 用户确认 1.0.8 已发布后，恢复审核期间隐藏的后置闪光灯节拍介绍，包括 13 种语言首页、中文/英文功能区和 FAQ、Press Kit、双语支持页、视觉节拍器双语专题、软件版本与功能结构化数据，以及平台素材生成脚本。
- 恢复内容严格对应 1.0.8 已发布功能：兼容 iPhone 的全部主拍/仅重音、三档强度、不跟随细分、预设保留、自动关闭、不拍照，以及相关设置、调音、Widget、Watch 和多设备可靠性说明。
- 未随 1.0.8 发布的 Morning Mist/完整主题画廊继续保持隐藏，没有写入首页、专题页、支持页、Press Kit、SEO 数据或素材脚本。
- GitHub Pages 首次发布被新增的 `fast-uri` 高危安全公告拦截；锁文件已把间接依赖从 3.1.5 更新到修复后的 3.1.7，依赖审计恢复为 0 项漏洞。
- 本地门禁通过：191 个静态路由、188 个 HTML 页面、238 个本地目标、199 个外部目标；`lint`、`build:pages`、`audit:pages`、`build` 与 `git diff --check` 均无错误。

### 历史发布记录

- 托管站全站导航修正：GitHub 提交 `ad547b7 Fix hosted site navigation`；Sites 源提交 `ea2d58b`。内部导航改用带部署路径适配的原生链接，避开 Vinext 的 RSC 预取异常。
- Google 验证、SEO 内容、自然获客与 Campaign 分流、在线调音器修正、和弦目录 metadata 校正对应提交依次为 `7022c8a`、`88db729`、`b03358c`、`423f162`、`1245450`。
- 1.0.7 推广与 SEO、本地化和弦卡片、媒体包与图片 SEO、完整素材包和网站视频优化对应提交依次为 `6c82b99`、`6a6dfb6`、`5debd82`、`9e4ed6b`、`5a646f1`。
- 工作流 `32984543950`、`32998815386`、`33026951090`、`33029409289`、`33029963848`、`33030157035`、`33031442573` 均曾完整通过。其路由与 sitemap 数量是当时快照，以“当前发布基线”的数字为准。
- OpenAI Sites Version 10、11、13、14 是历史部署记录；当时的 owner-only/custom 权限快照已经被当前 Version 17 的公开访问状态覆盖，不能据此判断现状。

## 6. 内容与 SEO 维护规则

1. 新增搜索主题时必须提供真正独立、有用的正文，不批量制造只替换关键词的薄页面。
2. 新的指南至少提供中文与英文版本，并保持相同 slug。
3. 同时维护 title、description、canonical、hreflang、FAQ、BreadcrumbList、相关页面链接和 sitemap。
4. 产品数字必须来自当前 App 事实：吉他 855 个和弦名称/12,415 个指法，尤克里里 855 个名称/6,829 个指法，合计 19,244；节拍器 20–500 BPM；A4 430–446 Hz。
5. 不声明尚未上线的主题购买、订阅、云同步或社区功能。
6. 1.0.8 可以推广后置闪光灯节拍、和弦卡片分享与 Watch 后台声音。闪光灯必须说明仅限兼容 iPhone、全部主拍/仅重音、三档强度、不跟随细分、自动关闭且不拍照；Watch 必须说明仅继续声音，界面和触觉刷新会暂停，部分旧型号可能需要蓝牙音频路线。
7. 1.1.0 起六套完整主题已上架并可展示真实界面；每套单独购买，四款基础主题仍免费。早期未发布预览的限制仅适用于当时的历史版本。
8. 不移除 Google verification meta、IndexNow key 文件或 sitemap/robots 路由。
9. 不改变公开 canonical 域名，除非同时迁移 App Store 营销 URL、Search Console、sitemap、robots、hreflang 和全部绝对链接。
10. 1080p 视频只在上级资料归档保存；Pages 只使用文件名含语言与分辨率的四个网页版，并在每次发布后确认 HTTP 200、`video/mp4` 和浏览器可播放。公开 Release 是下载备份，不替代同源网页播放地址。
11. 每次公开发布后，在本文件同步日期、内容提交、交接提交、Actions 工作流、页面/链接/sitemap 数量与线上抽样结果；不要沿用历史快照。

## 7. 明确不做与当前边界

- 暂不做付费广告或付费媒体投放。
- 暂不做完成操作后的自动评分邀请；该交互被认为会干扰练习体验。
- 暂不做 App Store A/B 测试；三个自定产品页虽已批准，但当前仍没有足够样本支撑稳定显著性，不是素材缺失。
- 已完成 20 个教师、媒体、创作者、社区与目录的定向对象清单和逐对象联系稿；在上级目录 `资料归档/03-市场研究/03-推广素材/联络包/`。没有冒充账号持有人群发、建号或绕过社区规则。
- 社交与视频素材已经齐备，但持续发布、评论回复、邮箱/私信发送与个人账号型目录提交仍需要账号持有人本人执行。中文/英文模板、归因命名与 30 天节奏维护在上级目录的 `GuitarTool-常青推广内容与渠道总表.md`。
- 个性化页面原有“分享 APP”入口继续保留，没有重复增加。和弦库新增的是用户主动点击后分享当前指法卡片，不自动弹出、不打断练习。
- App Store 精选提名已提交，但 Apple 是否推荐不可控。
- Google sitemap 和索引请求已提交，但不保证即时收录和排名。
- OpenAI Sites 已停止公开维护，仅所有者可访问；GitHub Pages 是现行发布目标。
- 四支 36 秒视频只用于官网、Press Kit、媒体嵌入和社交，不是 App Preview；App Store 当前 App Preview 为 0，只有 24 秒 886 × 1920 文件可作为规格复核后的候选。
- 社交预览图以已跟踪的 `public/og.png` 为唯一来源；曾存在的根目录同内容副本已在项目归档整理时移除。

### 免费目录与媒体渠道结论

- Product Hunt 需要个人账号、完成账号 onboarding，并要求发布后参与首条评论与社区互动；它不符合“完全不需要账号持有人参与运营”的约束，本轮未代建账号或发布。
- AlternativeTo 要求注册并验证邮箱后才能提交；本轮未使用开发者个人邮箱创建第三方账号。
- AppleVis 适合突出 VoiceOver、Large Text 等辅助功能，但提交目录内容同样需要网站账号；在没有现成登录态时不代建账号。
- BetaList 已取消免费提交，且不接受免费托管子域作为产品主域，因此按“暂不付费”要求排除。
- AppAdvice 等聚合站通过 App Store 数据接口自动生成页面，不需要也没有必要重复人工提交。
- Press Kit、公开营销站、结构化数据、sitemap、IndexNow 和 13 种语言在线工具已经覆盖无需账号、无需持续人工运营且能长期积累的站外获客路径。

## 8. 下一位维护者检查清单

1. 先读本文件和上级 `APP交接文档.md` 第 33 节；较早章节保留为历史与阶段记录，状态冲突时以第 33 节和本文件“当前发布基线”为准。
2. 使用 `git status --short`，确认没有重复的根目录社交预览图或构建产物混入提交。
3. 以已上线的 App Store 1.1.1 / Build 16 为基线；13 种语言、支持网址和当前版本说明保持一致。
4. 三个已批准自定产品页与公开 `ppid` 链接继续保持启用；历史替代版本提交不再作为对外发布状态。
5. 检查 Search Console sitemap 与索引报告；Google 仍在初次处理时先等待，不反复重建资源。
6. 修改站点后依次运行 `npm run lint`、`npm run build:pages`、`npm run audit:pages` 与 `git diff --check`；推送后确认 Actions 三个 Job、核心页面和四个视频，再更新日期、库存、两类 sitemap 数、提交与工作流。
7. 在 App Store Analytics 按各 `site_*` Campaign 比较点击后的下载表现；图片分享不附带商店链接，不能用 Campaign 直接归因，不要为了归因重新强制添加下载链接。
8. 每周比较 Tuner、Metronome、Chord 三类 `ppid` 页面与 Campaign 的真实下载表现；只有样本足够且差异稳定时才调整页面，不创建重复精选提名。
9. 对外联系时从 `联络包/20个定向推广对象.csv` 逐条选择，不把 20 份个性化稿合并成群发；Product Hunt、AlternativeTo 和社区发布必须由真实个人账号参与。
10. 核对上级目录的 30 天推广看板、1.0.8 渠道总表、B 站文案与 13 语言社交文案；版本或渠道事实变化时四处同步，避免继续使用旧口径。
