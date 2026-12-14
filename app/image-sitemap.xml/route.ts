import { absoluteUrl } from "@/app/lib/site";
import { localePages } from "@/app/lib/locales";
import { paidThemes, themeImage } from "@/app/lib/theme-gallery";

export const dynamic = "force-static";

type ImageEntry = {
  page: string;
  image: string;
  title: string;
  caption: string;
};

const localizedChordCards: ImageEntry[] = [
  { page: "/", image: "/chord-card-share.webp", title: "GuitarTool 和弦卡片预览", caption: "简体中文和弦卡片预览、保存到相册与系统分享界面。" },
  { page: "/en/", image: "/en-chord-card-share.webp", title: "GuitarTool chord card preview", caption: "English chord-card preview, Save to Photos and Share Image interface." },
  { page: "/zh-hant/", image: "/zh-hant-chord-card-share.webp", title: "GuitarTool 和弦卡片預覽", caption: "繁體中文和弦卡片預覽、儲存到照片與分享圖片介面。" },
  { page: "/es/", image: "/es-chord-card-share.webp", title: "Vista previa de tarjeta de acorde", caption: "Interfaz en español para previsualizar, guardar y compartir una tarjeta de acorde." },
  { page: "/pt-br/", image: "/pt-br-chord-card-share.webp", title: "Prévia do cartão de acorde", caption: "Interface em português do Brasil para visualizar, salvar e compartilhar um acorde." },
  { page: "/fr/", image: "/fr-chord-card-share.webp", title: "Aperçu de la carte d’accord", caption: "Interface française pour prévisualiser, enregistrer et partager une carte d’accord." },
  { page: "/de/", image: "/de-chord-card-share.webp", title: "Vorschau der Akkordkarte", caption: "Deutsche Oberfläche zum Anzeigen, Sichern und Teilen einer Akkordkarte." },
  { page: "/it/", image: "/it-chord-card-share.webp", title: "Anteprima della scheda accordo", caption: "Interfaccia italiana per visualizzare, salvare e condividere una scheda accordo." },
  { page: "/ja/", image: "/ja-chord-card-share.webp", title: "コードカードのプレビュー", caption: "コードカードを確認し、写真に保存または共有する日本語画面。" },
  { page: "/ko/", image: "/ko-chord-card-share.webp", title: "코드 카드 미리보기", caption: "코드 카드를 확인하고 사진에 저장하거나 공유하는 한국어 화면입니다." },
  { page: "/ru/", image: "/ru-chord-card-share.webp", title: "Предпросмотр карточки аккорда", caption: "Русский интерфейс предварительного просмотра, сохранения и отправки карточки аккорда." },
  { page: "/tr/", image: "/tr-chord-card-share.webp", title: "Akor kartı önizlemesi", caption: "Akor kartını önizleme, Fotoğraflar’a kaydetme ve paylaşma için Türkçe arayüz." },
  { page: "/ar/", image: "/ar-chord-card-share.webp", title: "معاينة بطاقة الوتر", caption: "واجهة عربية لمعاينة بطاقة الوتر وحفظها في الصور أو مشاركتها." },
];

const localizedWatchPreviews: ImageEntry[] = localePages.map((page) => ({
  page: `/${page.slug}/`,
  image: `/${page.slug}-watch-tuner.jpg`,
  title: `GuitarTool Apple Watch tuner · ${page.htmlLang}`,
  caption: `GuitarTool 1.1.1 Apple Watch tuner preview · ${page.htmlLang}`,
}));

const editorialImages: ImageEntry[] = [
  ...(["zh", "en"] as const).flatMap(language => ["themes", "hero", "training", "devices", "metronome", "chords", "widgets"].map(name => ({ page: language === "zh" ? "/" : "/en/", image: `/release-1.1.5/${language}-${name}.webp`, title: `GuitarTool 1.1.5 ${name} · ${language}`, caption: "App Store production artwork delivered for 1.1.5 on 2026-11-16 and still used on the public 1.1.6 listing." }))),
  ...(["zh", "en"] as const).map(language => ({ page: `${language === "zh" ? "/" : "/en/"}guides/guitartool-1-1-4/`, image: `/release-1.1.4/${language}-themes.webp`, title: `GuitarTool 1.1.4 themes · ${language}`, caption: "1.1.4 theme artwork kept for that release guide. Complete themes are separate purchases." })),
  ...localePages.map((page) => ({ page: `/${page.slug}/`, image: `/release-1.1.5/${page.slug}-themes.webp`, title: `GuitarTool 1.1.5 · ${page.htmlLang}`, caption: page.versionUpdate.screenshotCaption })),
  ...(["zh", "en"] as const).flatMap(language => ["", "guides/silent-bar-metronome/", "guides/staged-tempo-training/"].map(route => ({ page: `${language === "zh" ? "/" : "/en/"}${route}`, image: `/release-1.1.2/${language}-training.webp`, title: language === "zh" ? "GuitarTool 1.1.2 节奏训练" : "GuitarTool 1.1.2 rhythm training", caption: language === "zh" ? "真实界面：静音小节与分段速度训练。" : "Real native interface: silent bars and staged tempo practice." }))),
  { page: "/", image: "/release-1.1.1/zh-large-widget.png", title: "GuitarTool 1.1.1 大号节拍器小组件", caption: "可在主屏幕切换单拍、八分、三连、十六分和 Swing。" },
  { page: "/en/", image: "/release-1.1.1/en-large-widget.png", title: "GuitarTool 1.1.1 large metronome widget", caption: "Choose beat, eighth, triplet, sixteenth or Swing from the Home Screen." },
  ...paidThemes.flatMap((theme): ImageEntry[] => [
    { page: "/", image: themeImage(theme), title: `GuitarTool ${theme.zh}节拍器主题`, caption: `${theme.zh}付费主题的完整节拍器页面；每套主题分别购买。` },
    { page: "/en/", image: themeImage(theme), title: `GuitarTool ${theme.en} metronome theme`, caption: `${theme.slug === "kinetic-garden" || theme.slug === "pocket-jazz-theater" ? "1.1.5" : "1.1.4"} metronome, Chinese interface, in the separately purchased ${theme.en} theme.` },
  ]),
  { page: "/", image: "/zh-watch-tuner.jpg", title: "GuitarTool 1.1.1 Apple Watch 调音器", caption: "手表调音器支持吉他、尤克里里、贝斯和半音阶，需主动开始收音。" },
  { page: "/en/", image: "/en-watch-tuner.jpg", title: "GuitarTool 1.1.1 Apple Watch tuner", caption: "Watch tuning for guitar, ukulele, bass and chromatic mode starts only after a tap." },
  { page: "/guides/apple-watch-tuner/", image: "/zh-watch-tuner.jpg", title: "Apple Watch 吉他调音指南", caption: "GuitarTool 1.1.1 手表调音器商店预览。" },
  { page: "/en/guides/apple-watch-tuner/", image: "/en-watch-tuner.jpg", title: "Apple Watch guitar tuner guide", caption: "GuitarTool 1.1.1 Watch tuner App Store preview." },
  { page: "/", image: "/luthier-atlas.webp", title: "GuitarTool 琴匠测绘主题", caption: "1.1.0 已上架的琴匠测绘完整主题节拍器界面。" },
  { page: "/en/", image: "/en-luthier-atlas.webp", title: "GuitarTool Luthier Atlas theme", caption: "Luthier Atlas complete theme metronome interface in version 1.1.0." },
  { page: "/guides/share-chord-diagrams/", image: "/chord-card-share.webp", title: "保存与分享和弦图", caption: "GuitarTool 真实和弦卡片分享流程。" },
  { page: "/en/guides/share-chord-diagrams/", image: "/en-chord-card-share.webp", title: "Save and share chord diagrams", caption: "The real GuitarTool chord-card sharing flow." },
  { page: "/guides/chord-diagrams-for-students/", image: "/chord-card-share.webp", title: "把和弦指法图发给学生", caption: "选择准确把位、检查卡片并把图片交给学生。" },
  { page: "/en/guides/chord-diagrams-for-students/", image: "/en-chord-card-share.webp", title: "Share chord diagrams with students", caption: "Choose an exact voicing, check the card and send a useful image to a student." },
  { page: "/guides/apple-watch-metronome/", image: "/devices.webp", title: "Apple Watch 节拍器", caption: "GuitarTool 的 iPhone、iPad 与 Apple Watch 多设备体验。" },
  { page: "/en/guides/apple-watch-metronome/", image: "/en-devices.webp", title: "Apple Watch metronome", caption: "GuitarTool across iPhone, iPad and Apple Watch." },
  { page: "/guides/apple-watch-metronome-audio-design/", image: "/devices.webp", title: "Apple Watch 节拍器音频设计", caption: "声音计时与界面生命周期分离的多设备体验。" },
  { page: "/en/guides/apple-watch-metronome-audio-design/", image: "/en-devices.webp", title: "Apple Watch metronome audio design", caption: "A multi-device experience built around independent audio timing." },
  { page: "/press/", image: "/en-chord-card-share.webp", title: "GuitarTool press image", caption: "Official English chord-card product image for editorial coverage." },
];

const escapeXml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

export function GET() {
  const body = [...localizedChordCards, ...localizedWatchPreviews, ...editorialImages]
    .map((entry) => `  <url>\n    <loc>${escapeXml(absoluteUrl(entry.page))}</loc>\n    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(entry.image))}</image:loc>\n      <image:title>${escapeXml(entry.title)}</image:title>\n      <image:caption>${escapeXml(entry.caption)}</image:caption>\n    </image:image>\n  </url>`)
    .join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
