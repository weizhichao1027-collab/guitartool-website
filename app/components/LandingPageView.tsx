import { RELEASE_1_1_3_GUIDE_SLUGS } from "@/app/lib/release-1.1.3-pages";
import Image from "next/image";
import { SiteLink as Link } from "@/app/components/SiteLink";
import { AcquisitionFooter, AcquisitionHeader } from "@/app/components/AcquisitionChrome";
import { JsonLd } from "@/app/components/JsonLd";
import { LandingLanguage, LandingPage, getLandingPage } from "@/app/lib/landing-pages";
import {
  APP_STORE_URL,
  APP_NAME,
  RELEASE_VERSION,
  RELEASE_UPDATED,
  PREVIOUS_RELEASE_UPDATED,
  PRIVACY_NOTICE_UPDATED,
  PRIVACY_NOTICE_GUIDE_SLUGS,
  absoluteUrl,
  appStoreCampaignForGuide,
  appStoreDestinationForGuide,
  appStoreLinkForGuide,
  assetPath,
} from "@/app/lib/site";

export function LandingPageView({ page, language }: { page: LandingPage; language: LandingLanguage }) {
  const isZh = language === "zh";
  const prefix = isZh ? "/guides" : "/en/guides";
  const canonical = absoluteUrl(`${prefix}/${page.slug}/`);
  const downloadUrl = appStoreLinkForGuide(page.slug);
  const downloadCampaign = appStoreCampaignForGuide(page.slug);
  const downloadDestination = appStoreDestinationForGuide(page.slug);
  const destinationLabel = {
    home: isZh ? "App Store 产品页" : "App Store product page",
    tuner: isZh ? "调音器功能页" : "tuner product page",
    metronome: isZh ? "节拍器功能页" : "metronome product page",
    chords: isZh ? "和弦功能页" : "chord product page",
  }[downloadDestination];

  const structuredData: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      ...(PRIVACY_NOTICE_GUIDE_SLUGS.some((slug) => slug === page.slug) || ["guitartool-1-1-6", "guitartool-1-1-5", "themes-and-purchases", "guitartool-1-1-4", ...RELEASE_1_1_3_GUIDE_SLUGS, "silent-bar-metronome", "staged-tempo-training", "progressive-tempo-training", "online-metronome", "apple-watch-metronome-audio-design"].some((slug) => slug === page.slug) ? { dateModified: PRIVACY_NOTICE_GUIDE_SLUGS.some((slug) => slug === page.slug) ? PRIVACY_NOTICE_UPDATED : page.slug === "guitartool-1-1-6" || page.slug === "guitartool-1-1-5" || page.slug === "themes-and-purchases" ? RELEASE_UPDATED : PREVIOUS_RELEASE_UPDATED } : {}),
      name: page.title,
      description: page.description,
      url: canonical,
      inLanguage: isZh ? "zh-CN" : "en",
      isPartOf: { "@type": "WebSite", name: APP_NAME, url: absoluteUrl("/") },
      about: { "@type": "SoftwareApplication", name: APP_NAME, softwareVersion: RELEASE_VERSION, operatingSystem: "iOS, iPadOS, watchOS", url: APP_STORE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: isZh ? "GuitarTool 首页" : "GuitarTool home", item: absoluteUrl(isZh ? "/" : "/en/") },
        { "@type": "ListItem", position: 2, name: isZh ? "练习指南" : "Practice guides", item: absoluteUrl(`${prefix}/`) },
        { "@type": "ListItem", position: 3, name: page.title, item: canonical },
      ],
    },
  ];

  if (page.showcase) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      name: page.showcase.alt,
      caption: page.showcase.caption,
      contentUrl: absoluteUrl(page.showcase.image),
      width: page.showcase.width ?? 833,
      height: page.showcase.height ?? 1800,
      representativeOfPage: true,
      creator: { "@type": "Organization", name: APP_NAME },
      creditText: APP_NAME,
      acquireLicensePage: absoluteUrl("/press/"),
    });
  }

  return (
    <main className="acqPage" lang={isZh ? "zh-CN" : "en"}>
      <JsonLd data={structuredData} />
      <AcquisitionHeader language={language} />
      <article>
        <header className="acqHero shell">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href={isZh ? "/" : "/en/"}>{isZh ? "首页" : "Home"}</Link>
            <span>/</span>
            <Link href={isZh ? "/guides/" : "/en/guides/"}>{isZh ? "练习指南" : "Practice guides"}</Link>
          </nav>
          <p className="acqEyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="acqLead">{page.lead}</p>
          <div className="acqActions">
            {page.slug === "online-metronome" ? (
              <Link className="primaryButton" href={isZh ? "/online-metronome/" : "/en/online-metronome/"}>
                {isZh ? "打开在线节拍器" : "Open the online metronome"}<span>→</span>
              </Link>
            ) : null}
            <a className={page.slug === "online-metronome" ? "textCta" : "primaryButton"} href={downloadUrl} data-campaign={downloadCampaign}>
              {isZh ? "在 App Store 免费下载" : "Download free on the App Store"}<span>↗</span>
            </a>
          </div>
          <p className="conversionNote">
            {isZh ? `核心工具免费且离线 · 无广告 · 前往${destinationLabel}` : `Core tools free and offline · no ads · opens the ${destinationLabel}`}
          </p>
          {["guitartool-1-1-4", "themes-and-purchases"].includes(page.slug) ? <p className="conversionNote">
            {isZh ? "更新：2026-10-26 · 官方资料：" : "Updated 26 October 2026 · Official sources: "}
            <a href={APP_STORE_URL}>App Store</a> · <Link href={isZh ? "/support/" : "/en/support/"}>{isZh ? "技术支持" : "Support"}</Link> · <a href={isZh ? "https://weizhichao1027-collab.github.io/GuitarTool-Privacy/" : "https://weizhichao1027-collab.github.io/GuitarTool-Privacy/en/"}>{isZh ? "隐私政策" : "Privacy policy"}</a>
          </p> : null}
          <ul className="proofStrip">
            {page.proof.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </header>

        {page.showcase ? (
          <figure className="guideShowcase shell">
            <Image src={assetPath(page.showcase.image)} alt={page.showcase.alt} width={page.showcase.width ?? 833} height={page.showcase.height ?? 1800} sizes="(max-width: 700px) 88vw, 620px" />
            <figcaption>{page.showcase.caption}</figcaption>
          </figure>
        ) : null}

        <div className="acqBody shell">
          {page.sections.map((section, index) => (
            <section className="contentBlock" key={section.title}>
              <span className="contentIndex">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </section>
          ))}

          <section className="resourceCta">
            <p>{isZh ? "一个 APP，覆盖整段练习流程" : "One app for the full practice flow"}</p>
            <h2>{isZh ? "先调准，再跟拍，然后找到下一个和弦。" : "Tune first. Keep time. Find the next chord."}</h2>
            <a className="primaryButton coral" href={downloadUrl} data-campaign={downloadCampaign}>{isZh ? "免费下载 GuitarTool" : "Download GuitarTool free"}<span>↗</span></a>
          </section>

          <section className="acqFaq">
            <div><p className="acqEyebrow">FAQ</p><h2>{isZh ? "常见问题" : "Common questions"}</h2></div>
            <div className="faqList">
              {page.faq.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<b>＋</b></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="relatedResources">
            <p className="acqEyebrow">{isZh ? "继续了解" : "KEEP EXPLORING"}</p>
            <div>
              {page.related.map((slug) => {
                const related = getLandingPage(language, slug);
                return related ? <Link key={slug} href={`${prefix}/${slug}/`}><span>↗</span><strong>{related.title}</strong><small>{related.description}</small></Link> : null;
              })}
            </div>
          </section>
        </div>
      </article>
      <AcquisitionFooter language={language} />
      <aside className="mobileDownloadBar" aria-label={isZh ? "下载 GuitarTool" : "Download GuitarTool"}>
        <div>
          <strong>GuitarTool</strong>
          <small>{isZh ? `免费 · 离线 · ${destinationLabel}` : `Free · offline · ${destinationLabel}`}</small>
        </div>
        <a href={downloadUrl} data-campaign={downloadCampaign}>{isZh ? "获取" : "Get"}<span>↗</span></a>
      </aside>
    </main>
  );
}
