import type { Metadata } from "next";
import { AnalyticsPageView } from "@/components/analytics/analytics-consent";
import { GuideArticle } from "@/components/guides/guide-article";
import { getGuide } from "@/content/guides";
import { createPageMetadata } from "@/lib/seo-metadata";

const guide = getGuide("how-to-extract-pages-from-pdf");
export const metadata: Metadata = createPageMetadata({ title: "How to Extract Pages From a PDF | ToolsForToday", description: guide.description, path: "/guides/how-to-extract-pages-from-pdf/" });

export default function ExtractPdfGuide() {
  return <><AnalyticsPageView page="guideExtractPdf" /><GuideArticle guide={guide} /></>;
}
