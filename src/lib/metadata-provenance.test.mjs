import assert from "node:assert/strict";
import test from "node:test";
import { findSourceMentions, readIptcHints, readXmpHints } from "./metadata-provenance.ts";
import { inspectMetadata, removeSelectedMetadata } from "./metadata-remover.ts";

test("XMP exposes selected source properties as bounded plain text", () => {
  const packet = Buffer.from('<rdf:Description xmp:CreatorTool="Example &amp; Co"><dc:creator><rdf:Seq><rdf:li>Example</rdf:li></rdf:Seq></dc:creator></rdf:Description>');
  assert.deepEqual(readXmpHints(packet), [
    { label: "XMP creator", value: "Example" },
    { label: "XMP creator tool", value: "Example & Co" },
  ]);
  assert.deepEqual(readXmpHints(Buffer.alloc(1_000_001)), []);
});

test("JPEG inspection reports XMP values and removes the selected packet", async () => {
  const payload = Buffer.from('http://ns.adobe.com/xap/1.0/\0<xmp:CreatorTool>Example Editor</xmp:CreatorTool>');
  const header = Buffer.alloc(4);
  header[0] = 0xff; header[1] = 0xe1; header.writeUInt16BE(payload.length + 2, 2);
  const input = Buffer.concat([Buffer.from([0xff, 0xd8]), header, payload, Buffer.from([0xff, 0xd9])]);
  const before = await inspectMetadata(input);
  assert.ok(before.fields.some((field) => field.label === "XMP creator tool" && field.value === "Example Editor"));
  const output = await removeSelectedMetadata(input, "jpeg", ["xmp"]);
  assert.deepEqual((await inspectMetadata(output)).options, []);
  assert.deepEqual([...output], [0xff, 0xd8, 0xff, 0xd9]);
});

test("IPTC reader handles malformed and unrelated APP13 data safely", () => {
  assert.deepEqual(readIptcHints(Buffer.from("Photoshop 3.0\0broken")), []);
  assert.deepEqual(readIptcHints(Buffer.from("unrelated")), []);
  const data = Buffer.concat([Buffer.from([0x1c, 2, 80, 0, 4]), Buffer.from("Test")]);
  const header = Buffer.alloc(12);
  header.write("8BIM"); header.writeUInt16BE(0x0404, 4); header.writeUInt32BE(data.length, 8);
  const packet = Buffer.concat([Buffer.from("Photoshop 3.0\0"), header, data, Buffer.from([0])]);
  assert.deepEqual(readIptcHints(packet), [{ label: "IPTC byline", value: "Test" }]);
});

test("source mentions are literal hints and do not infer a source from generic text", () => {
  assert.deepEqual(findSourceMentions([{ label: "Software", value: "ChatGPT image editor" }]), ["OpenAI / ChatGPT"]);
  assert.deepEqual(findSourceMentions([{ label: "Description", value: "A landscape" }]), []);
});
