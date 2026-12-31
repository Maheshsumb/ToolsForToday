import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo-metadata";
import { AnalyticsPageView } from "@/components/analytics/analytics-consent";
import { PdfCompressor } from "@/components/tools/pdf-compressor";
import { ToolPageShell } from "@/components/tools/tool-page-shell";
import { tools } from "@/config/tools";

const tool = tools.find((entry) => entry.id === "pdf-compressor") as (typeof tools)[number];
export const metadata: Metadata = createPageMetadata({
  title: "PDF Compressor – Reduce PDF File Size | ToolsForToday",
  description: "Compress PDFs locally with a text-preserving rewrite or image-based compression. Compare sizes before downloading.",
  path: "/tools/pdf-compressor/",
});
export default function PdfCompressorPage() {
  return <><AnalyticsPageView page="pdfCompressor" /><ToolPageShell tool={tool}><PdfCompressor /></ToolPageShell></>;
}
