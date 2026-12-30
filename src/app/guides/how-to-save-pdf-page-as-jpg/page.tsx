import type { Metadata } from "next";
import { AnalyticsPageView } from "@/components/analytics/analytics-consent";
import { GuideArticle } from "@/components/guides/guide-article";
import { getGuide } from "@/content/guides";
import { createPageMetadata } from "@/lib/seo-metadata";

const guide = getGuide("how-to-save-pdf-page-as-jpg");
export const metadata: Metadata = createPageMetadata({ title: "How to Save a PDF Page as a JPG | ToolsForToday", description: guide.description, path: "/guides/how-to-save-pdf-page-as-jpg/" });

export default function PdfJpgGuide() {
  return <><AnalyticsPageView page="guidePdfJpg" /><GuideArticle guide={guide} /></>;
}
