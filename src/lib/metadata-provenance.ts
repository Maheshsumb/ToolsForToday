export interface ProvenanceHint {
  label: string;
  value: string;
}

/** Descriptive matches in readable metadata only. These are never proof of origin. */
export function findSourceMentions(fields: readonly ProvenanceHint[]): string[] {
  const sources: readonly [string, RegExp][] = [
    ["OpenAI / ChatGPT", /\b(?:openai|chatgpt|dall[· -]?e)\b/iu],
    ["Google / Gemini", /\b(?:google|gemini|imagen)\b/iu],
    ["Adobe", /\badobe\b/iu],
    ["Midjourney", /\bmidjourney\b/iu],
  ];
  return sources.filter(([, pattern]) => fields.some(({ value }) => pattern.test(value)))
    .map(([label]) => label);
}

// Read only known XMP properties. Values are untrusted text and are rendered as text in React.
const properties: readonly [string, string][] = [
  ["dc:creator", "XMP creator"], ["dc:description", "XMP description"],
  ["xmp:CreatorTool", "XMP creator tool"], ["xmp:CreateDate", "XMP creation date"],
  ["xmp:ModifyDate", "XMP modification date"], ["photoshop:Credit", "XMP credit"],
  ["photoshop:Source", "XMP source"], ["Iptc4xmpExt:DigitalSourceType", "Digital source type"],
];

function decodeText(value: string): string {
  return value.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim().slice(0, 500);
}

/** Extract selected literal XMP values without resolving XML entities or loading external resources. */
export function readXmpHints(packet: Uint8Array): ProvenanceHint[] {
  if (packet.length > 1_000_000) return [];
  const xml = new TextDecoder().decode(packet);
  const result: ProvenanceHint[] = [];
  for (const [property, label] of properties) {
    const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const attribute = new RegExp(`\\s${escaped}\\s*=\\s*["']([^"']{1,1000})["']`, "u").exec(xml)?.[1];
    const element = new RegExp(`<${escaped}(?:\\s[^>]{0,500})?>([\\s\\S]{0,4000}?)</${escaped}\\s*>`, "u").exec(xml)?.[1];
    const value = decodeText(attribute ?? element?.replace(/<[^>]{0,500}>/g, " ") ?? "");
    if (value) result.push({ label, value });
  }
  return result;
}

/** Read bounded IPTC IIM datasets from a Photoshop APP13 resource block. */
export function readIptcHints(packet: Uint8Array): ProvenanceHint[] {
  const labels: Record<number, string> = {
    5: "IPTC object name", 25: "IPTC keywords", 55: "IPTC creation date",
    80: "IPTC byline", 85: "IPTC byline title", 90: "IPTC city",
    95: "IPTC province", 101: "IPTC country", 110: "IPTC credit",
    115: "IPTC source", 116: "IPTC copyright", 120: "IPTC caption",
  };
  const prefix = new TextDecoder("latin1").decode(packet.subarray(0, 14));
  if (prefix !== "Photoshop 3.0\0") return [];
  const result: ProvenanceHint[] = [];
  const view = new DataView(packet.buffer, packet.byteOffset, packet.byteLength);
  let cursor = 14;
  while (cursor + 12 <= packet.length) {
    if (new TextDecoder("latin1").decode(packet.subarray(cursor, cursor + 4)) !== "8BIM") break;
    const resource = view.getUint16(cursor + 4);
    const nameLength = packet[cursor + 6] + 1;
    const lengthOffset = cursor + 6 + nameLength + (nameLength % 2);
    if (lengthOffset + 4 > packet.length) break;
    const length = view.getUint32(lengthOffset);
    const start = lengthOffset + 4;
    const end = start + length;
    if (end > packet.length) break;
    if (resource === 0x0404) {
      let position = start;
      while (position + 5 <= end && result.length < 40) {
        if (packet[position] !== 0x1c) break;
        const record = packet[position + 1];
        const dataset = packet[position + 2];
        const size = view.getUint16(position + 3);
        position += 5;
        if ((size & 0x8000) || position + size > end) break;
        const label = record === 2 ? labels[dataset] : undefined;
        if (label && size) {
          const value = decodeText(new TextDecoder().decode(packet.subarray(position, position + Math.min(size, 1000))));
          if (value) result.push({ label, value });
        }
        position += size;
      }
    }
    cursor = end + (length % 2);
  }
  return result;
}
