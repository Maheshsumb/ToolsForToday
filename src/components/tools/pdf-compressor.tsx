"use client";

import { useRef, useState } from "react";
import { FileDropzone } from "@/components/tools/file-dropzone";
import { ToolWorkspace } from "@/components/tools/tool-workspace";
import { ToolPrivacyNote } from "@/components/tools/tool-help-section";
import { Button } from "@/components/ui/button";
import { compressionSavings, compressPdfRaster, compressPdfStructure, compressPdfToTarget, parseTargetBytes, inspectCompressiblePdf, PDF_COMPRESSION_MAX_BYTES, type CompressionMode } from "@/lib/pdf-compression";

const types = [{ label: "PDF", mimeTypes: ["application/pdf"], extensions: [".pdf"] }];
const modes: { value: CompressionMode; title: string; description: string }[] = [
  { value: "structure", title: "Preserve text", description: "Rewrite PDF structure without rasterizing pages. Savings may be small or zero." },
  { value: "balanced", title: "Balanced image PDF", description: "Render pages at 108 DPI with JPEG quality 82%. Text becomes images." },
  { value: "small", title: "Smaller image PDF", description: "Render pages at 72 DPI with JPEG quality 65%. More detail may be lost." },
];
function size(bytes: number) { return bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(2)} MB`; }

export function PdfCompressor() {
  const [source, setSource] = useState<{ bytes: Uint8Array; pages: number; file: File } | null>(null);
  const [mode, setMode] = useState<CompressionMode>("structure");
  const [targetMode, setTargetMode] = useState(true);
  const [target, setTarget] = useState("500");
  const [unit, setUnit] = useState<"KB" | "MB">("KB");
  const [allowFlatten, setAllowFlatten] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Blob | null>(null);
  const generation = useRef(0);
  const controller = useRef<AbortController | null>(null);

  async function select(files: readonly File[]) {
    const id = ++generation.current;
    controller.current?.abort();
    setSource(null); setResult(null); setError(""); setMessage(""); setBusy(false);
    const file = files[0];
    if (!file) return;
    setBusy(true); setMessage("Checking PDF locally…");
    try {
      const checked = await inspectCompressiblePdf(new Uint8Array(await file.arrayBuffer()));
      if (id !== generation.current) return;
      setSource({ bytes: checked.bytes, pages: checked.pageCount, file });
      setMessage("PDF ready.");
    } catch (reason) {
      if (id === generation.current) { setError(reason instanceof Error ? reason.message : "Could not read this PDF."); setMessage(""); }
    } finally { if (id === generation.current) setBusy(false); }
  }

  async function compress() {
    if (!source || busy) return;
    const id = ++generation.current;
    const abort = new AbortController();
    controller.current = abort;
    setBusy(true); setResult(null); setError(""); setMessage("Compressing locally…");
    try {
      let bytes: Uint8Array;
      let flattened = false;
      if (targetMode) {
        const limit = parseTargetBytes(target, unit);
        if (source.file.size <= limit) {
          setMessage("The original already meets your target. No compression is needed.");
          return;
        }
        const attempt = await compressPdfToTarget(source.bytes, limit, allowFlatten, abort.signal, (text) => {
          if (id === generation.current) setMessage(text);
        });
        if (id !== generation.current) return;
        if (!attempt.bytes) {
          setMessage(`Target could not be reached. Smallest result tried: ${size(attempt.smallest)}. Try a larger limit${allowFlatten ? " or keep the original" : " or allow image-only pages"}.`);
          return;
        }
        bytes = attempt.bytes;
        flattened = attempt.flattened;
      } else bytes = mode === "structure" ? await compressPdfStructure(source.bytes)
        : await compressPdfRaster(source.bytes, mode, abort.signal, (done, total) => {
          if (id === generation.current) setMessage(`Processed ${done} of ${total} pages…`);
        });
      if (id !== generation.current) return;
      const buffer = new ArrayBuffer(bytes.length);
      new Uint8Array(buffer).set(bytes);
      const blob = new Blob([buffer], { type: "application/pdf" });
      if (!compressionSavings(source.file.size, blob.size).smaller) {
        setMessage("The result was not smaller. Your original file is unchanged.");
      } else { setResult(blob); setMessage(flattened ? "Target reached using image-only pages. Text and interactive features may be lost." : targetMode ? "Target reached. Review the output before sharing." : "Compression complete. Review the output before sharing."); }
    } catch (reason) {
      if (id === generation.current) { setError(reason instanceof Error ? reason.message : "Compression failed."); setMessage(""); }
    } finally { if (id === generation.current) { setBusy(false); controller.current = null; } }
  }
  function cancel() {
    ++generation.current; controller.current?.abort(); controller.current = null;
    setBusy(false); setResult(null); setMessage("Processing cancelled.");
  }
  function download() {
    if (!result) return;
    const url = URL.createObjectURL(result);
    const a = document.createElement("a"); a.href = url; a.download = "toolsfortoday-compressed.pdf"; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const savings = source && result ? compressionSavings(source.file.size, result.size) : null;
  return <>
    <ToolWorkspace id="pdf-compressor" title="Compress a PDF" description="Choose a PDF and a compression method. Files are processed in your browser.">
      <FileDropzone label="Choose a PDF" instructions="Select one unencrypted PDF, up to 25 MB and 300 pages." allowedTypes={types} maxFileSizeBytes={PDF_COMPRESSION_MAX_BYTES} onSelectionChange={(files) => { void select(files); }} />
      {source ? <div className="mt-5 space-y-4">
        <p className="break-words text-sm text-muted">{source.file.name} · {size(source.file.size)} · {source.pages} pages</p>
        <label className="flex items-center gap-3 text-sm font-medium text-text"><input type="checkbox" checked={targetMode} disabled={busy} onChange={(event) => { setTargetMode(event.target.checked); setResult(null); setMessage(""); }} />Compress to a target size</label>
        {targetMode ? <div className="space-y-3 rounded-xl border border-border p-4">
          <div className="flex flex-wrap items-end gap-3">
            <label className="min-w-0 flex-1 text-sm font-medium text-text">Maximum file size
              <input type="number" min="0.001024" step="any" value={target} disabled={busy} onChange={(event) => { setTarget(event.target.value); setResult(null); setMessage(""); }}
                className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-surface px-3 text-text" />
            </label>
            <label className="text-sm font-medium text-text">Unit
              <select value={unit} disabled={busy} onChange={(event) => { setUnit(event.target.value as "KB" | "MB"); setResult(null); setMessage(""); }}
                className="mt-1 block min-h-11 rounded-lg border border-border bg-surface px-3 text-text"><option>KB</option><option>MB</option></select>
            </label>
          </div>
          <p className="text-sm text-muted">500 KB means 500,000 bytes. 1 MB means 1,000,000 bytes. The download is offered only if the result meets the limit.</p>
          <label className="flex items-start gap-2 text-sm text-text"><input type="checkbox" className="mt-1" checked={allowFlatten} disabled={busy}
            onChange={(event) => { setAllowFlatten(event.target.checked); setResult(null); setMessage(""); }} />
            <span>Allow image-only pages if needed. Searchable text, links and forms may be lost.</span></label>
        </div> : <fieldset className="space-y-2"><legend className="mb-2 font-semibold text-text">Compression method</legend>
          {modes.map((item) => <label key={item.value} className="flex cursor-pointer gap-3 rounded-lg border border-border p-3">
            <input type="radio" name="pdf-compression-mode" value={item.value} checked={mode === item.value} disabled={busy}
              onChange={() => { setMode(item.value); setResult(null); setMessage(""); }} className="mt-1 accent-action-primary" />
            <span><span className="font-medium text-text">{item.title}</span><span className="block text-sm text-muted">{item.description}</span></span>
          </label>)}
        </fieldset>}
        <p className="rounded-lg border border-border p-3 text-sm text-muted">Rewriting may affect forms, links, annotations and accessibility. Image modes flatten pages and omit annotations. Signed PDFs are rejected. Keep your original and review the result.</p>
        <div className="flex flex-wrap gap-2"><Button onClick={() => { void compress(); }} disabled={busy}>Compress PDF</Button>
          {busy ? <Button variant="secondary" onClick={cancel}>Cancel</Button> : null}</div>
      </div> : null}
      {message ? <p role="status" className="mt-4 text-sm text-muted">{message}</p> : null}
      {error ? <p role="alert" className="mt-4 text-sm text-error">{error}</p> : null}
      {result && source && savings ? <div className="mt-4 rounded-xl border border-border p-4">
        <p className="text-sm text-text">Original {size(source.file.size)} · Result {size(result.size)} · Saved {savings.percent.toFixed(1)}%</p>
        <Button className="mt-3" onClick={download}>Download compressed PDF</Button>
      </div> : null}
    </ToolWorkspace>
    <ToolPrivacyNote id="pdf-compressor-privacy" message="PDF contents and filenames stay in your browser. No file is uploaded for compression." />
  </>;
}
