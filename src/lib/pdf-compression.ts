import { PDFDocument, PDFName, PDFNumber, PDFRawStream } from "@cantoo/pdf-lib";
import { validatePdfBytes, MAX_PDF_FILE_BYTES, MAX_PDF_TOTAL_PAGES } from "./pdf-merging.ts";

export const PDF_COMPRESSION_MAX_BYTES = MAX_PDF_FILE_BYTES;
export const PDF_COMPRESSION_MAX_PAGES = MAX_PDF_TOTAL_PAGES;
export type CompressionMode = "structure" | "balanced" | "small";
export const rasterSettings = {
  balanced: { scale: 1.5, quality: 0.82 },
  small: { scale: 1, quality: 0.65 },
} as const;
export const MAX_RASTER_PAGE_PIXELS = 12_000_000;
export const MAX_RASTER_TOTAL_PIXELS = 100_000_000;
export const MAX_COMPRESSED_BYTES = 50 * 1024 * 1024;

/** Decimal units match the size limits commonly shown by upload portals. */
export function parseTargetBytes(value: string, unit: "KB" | "MB"): number {
  if (!/^\d+(?:\.\d{1,6})?$/.test(value.trim())) throw new Error("Enter a positive target size.");
  const bytes = Math.floor(Number(value.trim()) * (unit === "KB" ? 1000 : 1_000_000));
  if (!Number.isSafeInteger(bytes) || bytes < 1024 || bytes > MAX_COMPRESSED_BYTES) {
    throw new Error("Enter a target between 1.024 KB and 50 MB.");
  }
  return bytes;
}

export const targetRasterSettings = [
  { scale: 1.5, quality: 0.82 }, { scale: 1.25, quality: 0.72 },
  { scale: 1, quality: 0.60 }, { scale: 0.8, quality: 0.48 },
  { scale: 0.65, quality: 0.35 },
] as const;

export function meetsTarget(size: number, target: number, original: number): boolean {
  return Number.isSafeInteger(size) && size > 0 && size <= target && size < original;
}

/** Re-encode only simple RGB JPEG image streams. Text and page drawing commands stay intact. */
export async function optimizePdfJpegs(bytes: Uint8Array, quality: number, signal?: AbortSignal): Promise<Uint8Array> {
  if (!Number.isFinite(quality) || quality < 0.35 || quality > 0.82) throw new Error("Invalid JPEG quality.");
  const { pageCount } = await inspectCompressiblePdf(bytes);
  const doc = await PDFDocument.load(bytes, { updateMetadata: false, throwOnInvalidObject: true });
  const key = PDFName.of;
  let totalPixels = 0;
  for (const [ref, object] of doc.context.enumerateIndirectObjects()) {
    if (signal?.aborted) throw new DOMException("Compression cancelled.", "AbortError");
    if (!(object instanceof PDFRawStream)) continue;
    const dict = object.dict;
    if (dict.get(key("Subtype"))?.toString() !== "/Image" || dict.get(key("Filter"))?.toString() !== "/DCTDecode" ||
      dict.get(key("ColorSpace"))?.toString() !== "/DeviceRGB" || dict.get(key("BitsPerComponent"))?.toString() !== "8" ||
      ["Decode", "DecodeParms", "SMask", "Mask", "ImageMask", "Alternates", "OPI"].some((name) => dict.has(key(name)))) continue;
    const width = dict.lookupMaybe(key("Width"), PDFNumber)?.asNumber();
    const height = dict.lookupMaybe(key("Height"), PDFNumber)?.asNumber();
    if (!width || !height) continue;
    try { totalPixels += rasterPixelBudget(width, height, totalPixels); } catch { continue; }
    const data = new Uint8Array(object.getContents());
    if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) continue;
    let bitmap: ImageBitmap;
    try { bitmap = await createImageBitmap(new Blob([data.buffer], { type: "image/jpeg" }), { imageOrientation: "none" }); } catch { continue; }
    const canvas = document.createElement("canvas");
    try {
      if (bitmap.width !== width || bitmap.height !== height) continue;
      canvas.width = width; canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) continue;
      context.drawImage(bitmap, 0, 0);
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
        (value) => value ? resolve(value) : reject(new Error("JPEG encoding failed.")), "image/jpeg", quality));
      if (blob.type !== "image/jpeg" || blob.size >= data.length) continue;
      const replacement = new Uint8Array(await blob.arrayBuffer());
      doc.context.assign(ref, PDFRawStream.of(dict.clone(doc.context), replacement));
    } finally {
      bitmap.close(); canvas.width = 0; canvas.height = 0;
    }
  }
  if (signal?.aborted) throw new DOMException("Compression cancelled.", "AbortError");
  const output = await doc.save({ useObjectStreams: true, addDefaultPage: false });
  if (output.length > MAX_COMPRESSED_BYTES || (await PDFDocument.load(output)).getPageCount() !== pageCount) {
    throw new Error("The optimized PDF could not be verified.");
  }
  return output;
}

export function rasterPixelBudget(width: number, height: number, used: number): number {
  const pixels = Math.ceil(width) * Math.ceil(height);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 ||
    !Number.isSafeInteger(pixels) || pixels > MAX_RASTER_PAGE_PIXELS || used + pixels > MAX_RASTER_TOTAL_PIXELS) {
    throw new Error("This PDF exceeds the raster processing limit. Try structural compression.");
  }
  return pixels;
}

export function compressionSavings(original: number, output: number) {
  if (!Number.isSafeInteger(original) || original <= 0 || !Number.isSafeInteger(output) || output <= 0) {
    throw new Error("Invalid PDF size.");
  }
  return { bytes: original - output, percent: (original - output) / original * 100, smaller: output < original };
}

export async function inspectCompressiblePdf(bytes: Uint8Array) {
  const result = await validatePdfBytes(bytes);
  const raw = new TextDecoder("latin1").decode(bytes);
  if (/\/ByteRange\b|\/FT\s*\/Sig\b|\/Type\s*\/Sig\b/u.test(raw)) {
    throw new Error("This PDF appears digitally signed. Rewriting could invalidate its signature.");
  }
  const doc = await PDFDocument.load(bytes, { updateMetadata: false, throwOnInvalidObject: true });
  // Compressed object streams can contain signature fields absent from the raw bytes.
  for (const [, object] of doc.context.enumerateIndirectObjects()) {
    if (object.toString().includes("/ByteRange") || /\/FT\s*\/Sig\b|\/Type\s*\/Sig\b/u.test(object.toString())) {
      throw new Error("This PDF appears digitally signed. Rewriting could invalidate its signature.");
    }
  }
  return result;
}

export async function compressPdfStructure(bytes: Uint8Array): Promise<Uint8Array> {
  const { pageCount } = await inspectCompressiblePdf(bytes);
  const doc = await PDFDocument.load(bytes, { updateMetadata: false, throwOnInvalidObject: true });
  const output = await doc.save({ useObjectStreams: true, addDefaultPage: false });
  if (output.length > MAX_COMPRESSED_BYTES) throw new Error("The result exceeds the output size limit.");
  const verified = await PDFDocument.load(output, { updateMetadata: false, throwOnInvalidObject: true });
  if (verified.getPageCount() !== pageCount) throw new Error("The output page count could not be verified.");
  return output;
}

/** Rasterize pages only after explicit user selection. Text and interactive features are lost. */
export async function compressPdfRaster(bytes: Uint8Array, mode: "balanced" | "small", signal?: AbortSignal,
  onProgress?: (completed: number, total: number) => void,
  customSettings?: { scale: number; quality: number }): Promise<Uint8Array> {
  const { pageCount } = await inspectCompressiblePdf(bytes);
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/pdfjs/pdf.worker.min.mjs";
  const loading = pdfjs.getDocument({ data: new Uint8Array(bytes), useSystemFonts: true });
  const abort = () => { void loading.destroy(); };
  const check = () => { if (signal?.aborted) throw new DOMException("Compression cancelled.", "AbortError"); };
  signal?.addEventListener("abort", abort, { once: true });
  try {
    check();
    const source = await loading.promise;
    if (source.numPages !== pageCount) throw new Error("The source page count could not be verified.");
    const output = await PDFDocument.create();
    const settings = customSettings ?? rasterSettings[mode];
    if (!Number.isFinite(settings.scale) || settings.scale < 0.65 || settings.scale > 1.5 ||
      !Number.isFinite(settings.quality) || settings.quality < 0.35 || settings.quality > 0.82) {
      throw new Error("Invalid image compression settings.");
    }
    let used = 0;
    for (let index = 1; index <= pageCount; index++) {
      check();
      const page = await source.getPage(index);
      const viewport = page.getViewport({ scale: settings.scale });
      used += rasterPixelBudget(viewport.width, viewport.height, used);
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      try {
        const context = canvas.getContext("2d");
        if (!context) throw new Error("The browser could not allocate a canvas.");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvas, canvasContext: context, viewport, annotationMode: pdfjs.AnnotationMode.DISABLE }).promise;
        check();
        const jpeg = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
          (blob) => blob ? resolve(blob) : reject(new Error("A page could not be encoded.")), "image/jpeg", settings.quality));
        const image = await output.embedJpg(await jpeg.arrayBuffer());
        const dimensions = page.getViewport({ scale: 1 });
        const target = output.addPage([dimensions.width, dimensions.height]);
        target.drawImage(image, { x: 0, y: 0, width: dimensions.width, height: dimensions.height });
      } finally {
        canvas.width = 0;
        canvas.height = 0;
        page.cleanup();
      }
      onProgress?.(index, pageCount);
    }
    check();
    const result = await output.save();
    if (result.length > MAX_COMPRESSED_BYTES) throw new Error("The result exceeds the output size limit.");
    if ((await PDFDocument.load(result)).getPageCount() !== pageCount) throw new Error("The output page count could not be verified.");
    return result;
  } finally {
    signal?.removeEventListener("abort", abort);
    await loading.destroy();
  }
}

/** Try structural compression first, then progressively flatten only with explicit permission. */
export async function compressPdfToTarget(bytes: Uint8Array, target: number, allowFlatten: boolean,
  signal?: AbortSignal, progress?: (message: string) => void): Promise<{ bytes: Uint8Array | null; flattened: boolean; smallest: number }> {
  if (!Number.isSafeInteger(target) || target < 1024 || target > MAX_COMPRESSED_BYTES) throw new Error("Invalid target size.");
  const check = () => { if (signal?.aborted) throw new DOMException("Compression cancelled.", "AbortError"); };
  check();
  if (bytes.length <= target) {
    await inspectCompressiblePdf(bytes);
    return { bytes: null, flattened: false, smallest: bytes.length };
  }
  progress?.("Trying text-preserving compression…");
  const structural = await compressPdfStructure(bytes);
  check();
  let smallest = Math.min(bytes.length, structural.length);
  if (meetsTarget(structural.length, target, bytes.length)) return { bytes: structural, flattened: false, smallest };
  if (bytes.length <= target) return { bytes: null, flattened: false, smallest };
  for (const quality of [0.82, 0.65, 0.48, 0.35]) {
    check();
    progress?.(`Optimizing embedded JPEG images at ${Math.round(quality * 100)}% quality…`);
    const candidate = await optimizePdfJpegs(bytes, quality, signal);
    smallest = Math.min(smallest, candidate.length);
    if (meetsTarget(candidate.length, target, bytes.length)) return { bytes: candidate, flattened: false, smallest };
  }
  if (allowFlatten) {
    for (const [index, settings] of targetRasterSettings.entries()) {
      check();
      progress?.(`Trying image compression ${index + 1} of ${targetRasterSettings.length}…`);
      const candidate = await compressPdfRaster(bytes, "small", signal, undefined, settings);
      smallest = Math.min(smallest, candidate.length);
      if (meetsTarget(candidate.length, target, bytes.length)) return { bytes: candidate, flattened: true, smallest };
    }
  }
  return { bytes: null, flattened: false, smallest };
}
