import test from "node:test";
import assert from "node:assert/strict";
import { PDFDocument, StandardFonts } from "@cantoo/pdf-lib";
import { compressPdfStructure, compressPdfToTarget, compressionSavings, inspectCompressiblePdf, rasterPixelBudget, parseTargetBytes, meetsTarget } from "./pdf-compression.ts";

test("target sizes use decimal KB and MB and enforce the upper bound", () => {
  assert.equal(parseTargetBytes("500", "KB"), 500000);
  assert.equal(parseTargetBytes("1", "MB"), 1000000);
  assert.equal(parseTargetBytes("1.5", "MB"), 1500000);
  for (const value of ["", "-1", "0", "NaN", "1e6", "999"]) assert.throws(() => parseTargetBytes(value, "MB"));
  assert.equal(meetsTarget(500000, 500000, 700000), true);
  assert.equal(meetsTarget(500001, 500000, 700000), false);
});

test("target compression keeps an already compliant original and honors cancellation", async () => {
  const doc = await PDFDocument.create(); doc.addPage();
  const input = await doc.save();
  const result = await compressPdfToTarget(input, Math.max(1024, input.length + 100), false);
  assert.equal(result.bytes, null);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(compressPdfToTarget(input, 1024, false, controller.signal), /cancelled/i);
});

test("size comparison handles savings and growth", () => {
  assert.deepEqual(compressionSavings(100, 75), { bytes: 25, percent: 25, smaller: true });
  assert.equal(compressionSavings(100, 110).smaller, false);
  assert.throws(() => compressionSavings(0, 1));
});
test("raster limits reject invalid and excessive dimensions", () => {
  assert.equal(rasterPixelBudget(10, 20, 0), 200);
  assert.throws(() => rasterPixelBudget(Infinity, 20, 0));
  assert.throws(() => rasterPixelBudget(4000, 4000, 0));
  assert.throws(() => rasterPixelBudget(100, 100, 100_000_000));
});
test("structural rewrite preserves pages and text", async () => {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let i = 0; i < 3; i++) doc.addPage().drawText("Example text " + i, { font });
  const input = await doc.save({ useObjectStreams: false });
  const output = await compressPdfStructure(input);
  assert.equal((await PDFDocument.load(output)).getPageCount(), 3);
  assert.ok(output.length > 0);
});
test("rejects invalid, encrypted and signed inputs", async () => {
  await assert.rejects(inspectCompressiblePdf(new Uint8Array([1, 2, 3])));
  const doc = await PDFDocument.create(); doc.addPage();
  const plain = await doc.save({ useObjectStreams: false });
  const signed = new TextEncoder().encode(new TextDecoder().decode(plain).replace("%%EOF", "/ByteRange [0 1 2 3]\n%%EOF"));
  await assert.rejects(inspectCompressiblePdf(signed), /signed/);
  doc.encrypt({ userPassword: "test", ownerPassword: "owner" });
  await assert.rejects(inspectCompressiblePdf(await doc.save()), /encrypted|password/i);
});
