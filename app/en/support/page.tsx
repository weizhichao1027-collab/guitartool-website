import type { Metadata } from "next";
import { SupportPage } from "@/app/components/SupportPage";
import { absoluteUrl } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "GuitarTool Support | 1.1.6 Lock Screen, Watch face, themes and restore",
  description: "Official GuitarTool help for App Store 1.1.6: Lock Screen metronome, Watch face complications, install and restore. Google Play remains 1.1.5. Usage analytics stays disabled.",
  alternates: { canonical: absoluteUrl("/en/support/"), languages: { "zh-CN": absoluteUrl("/support/"), en: absoluteUrl("/en/support/"), "x-default": absoluteUrl("/en/support/") } },
  openGraph: { title: "GuitarTool Support", description: "Official GuitarTool help for App Store 1.1.6: Lock Screen metronome, Watch face complications, install and restore. Google Play remains 1.1.5. Usage analytics stays disabled.", url: absoluteUrl("/en/support/"), type: "website" },
};

export default function EnglishSupportPage() { return <SupportPage language="en" />; }
