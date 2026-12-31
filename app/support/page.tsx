import type { Metadata } from "next";
import { SupportPage } from "@/app/components/SupportPage";
import { absoluteUrl } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "GuitarTool 技术支持｜1.1.6 锁屏、表盘、主题与恢复购买",
  description: "GuitarTool 官方支持：App Store 1.1.6 的锁屏节拍器、手表表盘、安装与恢复购买；Google Play 已是 1.1.6。使用分析保持关闭。",
  alternates: { canonical: absoluteUrl("/support/"), languages: { "zh-CN": absoluteUrl("/support/"), en: absoluteUrl("/en/support/"), "x-default": absoluteUrl("/en/support/") } },
  openGraph: { title: "GuitarTool 技术支持", description: "GuitarTool 官方支持：App Store 1.1.6 的锁屏节拍器、手表表盘、安装与恢复购买；Google Play 已是 1.1.6。使用分析保持关闭。", url: absoluteUrl("/support/"), type: "website" },
};

export default function ChineseSupportPage() { return <SupportPage language="zh" />; }
