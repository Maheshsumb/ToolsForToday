import type { Metadata } from "next";
import { AnalyticsPageView } from "@/components/analytics/analytics-consent";
import { ToolGuideLink } from "@/components/guides/tool-guide-link";
import { MetadataRemover } from "@/components/tools/metadata-remover";
import { ToolHelpSection } from "@/components/tools/tool-help-section";
import { ToolPageShell } from "@/components/tools/tool-page-shell";
import { tools } from "@/config/tools";
import { createPageMetadata } from "@/lib/seo-metadata";

const tool = tools.find((entry) => entry.id === "metadata-remover") as (typeof tools)[number];

export const metadata: Metadata = createPageMetadata({
  title: "Free Online Metadata Remover for Images & PDFs | ToolsForToday",
  description: "Remove EXIF data from JPG, PNG and WebP images or clear basic PDF properties such as author and title. Check what was removed in your browser without uploading files.",
  path: "/tools/metadata-remover/",
});

export default function MetadataRemoverPage() {
  return (
    <>
      <AnalyticsPageView page="metadataRemover" />
      <ToolPageShell tool={tool}>
        <MetadataRemover />
        <ToolHelpSection
          id="metadata-remover-help"
          title="How to remove metadata from an image or PDF"
          steps={["Select a JPEG, PNG, WebP, or PDF file no larger than 20 MB. The file's contents are checked locally.", "Review the inspection results. All detected categories start selected. Uncheck anything you want to keep.", "Choose Remove selected metadata. Compare Confirmed removed with Still present, then open the downloaded copy before sharing it."]}
          limitations={["JPEG EXIF, standard XMP segments, IPTC APP13 segments, and comments are supported. PNG eXIf, text, and timestamp chunks and WebP EXIF and XMP chunks are supported.", "PDF support is limited to standard document information fields such as title, author, subject, keywords, creator, producer, and dates. XMP packets, embedded files, annotations, signatures, and historical revisions are not fully inspected or cleaned.", "Signed PDFs are not modified. PDF rewriting can affect signatures or interactive features. Encrypted, malformed, or unsupported PDFs fail without a download.", "C2PA Content Credentials and provenance are not validated, removed, or replaced. Marker detection is limited and cannot confirm authenticity.", "Metadata is not the same as visible or invisible watermarks or identifying image content. This tool does not remove watermarks or make files undetectable."]}
          faqs={[
            { question: "Can I remove GPS data without losing the photo date?", answer: "If both are stored in EXIF, removing that block removes both. This tool cannot delete individual GPS fields. Keep the original and check the orientation of the copy." },
            { question: "Will removing the PDF author hide my name everywhere?", answer: "No. Clearing the author property leaves your name in page text, comments or other records where it may also appear." },
            { question: "Does metadata prove that an image came from ChatGPT?", answer: "No. Software or creator fields can be edited or absent. Their presence does not prove who created a file, and their absence does not prove it was made by a person." },
            { question: "Does removing metadata guarantee anonymity?", answer: "No. Other identifying information can remain in visible content, uninspected containers, document objects, provenance records, or embedded signals." },
          ]}
        />
        <ToolGuideLink href="/guides/how-to-remove-photo-metadata/" title="How to Remove EXIF Data From Photos Before Sharing" />
      </ToolPageShell>
    </>
  );
}
