// Resize the 2026-11-16 App Store delivery artwork. Never redraw the UI.
// Run from marketing-site. Sources stay in the design delivery folder.
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const target = "public/release-1.1.5";
const phoneRoot = "../docs/design/app-store-2026-11-16/成品预览图/苹果手机";
const locales = {
  zh: "简体中文",
  en: "英语",
  "zh-hant": "繁体中文",
  es: "西班牙语",
  "pt-br": "巴西葡萄牙语",
  fr: "法语",
  de: "德语",
  it: "意大利语",
  ja: "日语",
  ko: "韩语",
  ru: "俄语",
  tr: "土耳其语",
  ar: "阿拉伯语",
};
const frames = {
  hero: "01-总览.png",
  metronome: "03-节拍器.png",
  chords: "04-和弦库.png",
  training: "05-练习训练.png",
  themes: "06-外观与主题.png",
  widgets: "07-手机小组件.png",
  devices: "08-多设备支持.png",
};

await mkdir(target, { recursive: true });
const manifest = [];

async function convert(source, name, provenance) {
  const output = `${target}/${name}.webp`;
  await sharp(source).resize({ width: 660, withoutEnlargement: true }).webp({ quality: 85 }).toFile(output);
  const { width, height } = await sharp(output).metadata();
  const hash = async (file) => createHash("sha256").update(await readFile(file)).digest("hex");
  manifest.push({
    source,
    output,
    width,
    height,
    provenance,
    sourceSha256: await hash(source),
    outputSha256: await hash(output),
  });
}

for (const [locale, folder] of Object.entries(locales)) {
  await convert(
    `${phoneRoot}/${folder}/${frames.themes}`,
    `${locale}-themes`,
    "App Store 1.1.5 phone screenshot 06-外观与主题, delivered 2026-11-16",
  );
}

for (const [locale, folder] of [["zh", "简体中文"], ["en", "英语"]]) {
  for (const [name, file] of Object.entries(frames)) {
    if (name === "themes") continue;
    await convert(
      `${phoneRoot}/${folder}/${file}`,
      `${locale}-${name}`,
      `App Store 1.1.5 phone screenshot ${file}, delivered 2026-11-16`,
    );
  }
}

await convert(
  "../docs/design/app-store-2026-11-16/native/phone/zh-Hans/garden.png",
  "zh-kinetic-garden",
  "Native 1.1.5 capture of Kinetic Garden, zh-Hans, used as the theme-gallery still",
);
await convert(
  "../docs/design/app-store-2026-11-16/native/phone/zh-Hans/jazz.png",
  "zh-pocket-jazz-theater",
  "Native 1.1.5 capture of Pocket Jazz Theater, zh-Hans, used as the theme-gallery still",
);

await writeFile(`${target}/sources.json`, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Prepared ${manifest.length} 1.1.5 web images.`);
for (const item of manifest) console.log(`${item.width}x${item.height} ${item.output}`);
