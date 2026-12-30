import type { Metadata } from "next";
import { AnalyticsPageView } from "@/components/analytics/analytics-consent";
import { GuideArticle } from "@/components/guides/guide-article";
import { getGuide } from "@/content/guides";
import { createPageMetadata } from "@/lib/seo-metadata";

const guide = getGuide("how-to-remove-photo-metadata");
export const metadata: Metadata = createPageMetadata({ title: "How to Remove EXIF Data From Photos | ToolsForToday", description: guide.description, path: "/guides/how-to-remove-photo-metadata/" });

export default function PhotoMetadataGuide() {
  return <><AnalyticsPageView page="guidePhotoMetadata" /><GuideArticle guide={guide} /></>;
}
