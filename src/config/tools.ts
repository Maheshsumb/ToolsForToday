export type ToolCategory = "image" | "pdf" | "utility" | "text" | "privacy";
export type ToolAvailability = "coming-soon" | "available";
export type ToolIcon =
  | "pdf-compressor"
  | "image-compressor"
  | "image-resizer"
  | "image-converter"
  | "merge-pdf"
  | "split-pdf"
  | "images-to-pdf"
  | "pdf-to-jpg"
  | "qr-code"
  | "text-counter"
  | "percentage"
  | "unit-converter"
  | "date-calculator"
  | "online-notepad"
  | "metadata-remover"
  | "text-cleaner";

export interface ToolDefinition {
  id: string;
  slug: string;
  title: string;
  category: ToolCategory;
  description: string;
  searchKeywords: readonly string[];
  icon: ToolIcon;
  availability: ToolAvailability;
  href?: `/${string}`;
  relatedToolIds?: readonly string[];
}

export const tools = [
  {
    id: "pdf-compressor", slug: "pdf-compressor", title: "PDF Compressor", category: "pdf",
    description: "Reduce PDF file size in your browser with a text-preserving rewrite or image-based compression. Compare sizes before downloading.",
    searchKeywords: ["compress pdf", "reduce pdf size", "shrink pdf", "pdf optimizer"],
    icon: "pdf-compressor", availability: "available", href: "/tools/pdf-compressor",
    relatedToolIds: ["merge-pdf", "split-pdf", "pdf-to-jpg"],
  },
  {
    id: "image-compressor",
    slug: "image-compressor",
    title: "Image Compressor",
    category: "image",
    description: "Compress JPG, PNG and WebP images directly in your browser. Adjust quality, compare file sizes, and download your optimized image.",
    searchKeywords: ["compress image", "reduce image size", "shrink photo", "optimize image", "jpg", "png"],
    icon: "image-compressor",
    availability: "available",
    href: "/tools/image-compressor",
    relatedToolIds: ["image-resizer-cropper", "image-format-converter", "metadata-remover"],
  },
  {
    id: "image-resizer-cropper",
    slug: "image-resizer-cropper",
    title: "Image Resizer & Cropper",
    category: "image",
    description: "Resize and crop JPG, PNG and WebP images online for free. Choose custom dimensions, lock aspect ratio, and download your edited image.",
    searchKeywords: ["resize image", "crop image", "change picture size", "dimensions", "photo"],
    icon: "image-resizer",
    availability: "available",
    href: "/tools/image-resizer-cropper",
    relatedToolIds: ["image-compressor", "image-format-converter"],
  },
  {
    id: "image-format-converter",
    slug: "image-converter",
    title: "JPG, PNG & WebP Image Converter",
    category: "image",
    description: "Convert JPG, PNG and WebP images online for free. Preview your image, choose the output format, and download the converted file instantly.",
    searchKeywords: ["convert image", "jpg to png", "png to jpg", "webp", "picture format"],
    icon: "image-converter",
    availability: "available",
    href: "/tools/image-converter",
    relatedToolIds: ["images-to-pdf", "image-compressor", "metadata-remover"],
  },
  {
    id: "merge-pdf",
    slug: "merge-pdf",
    title: "Merge PDF",
    category: "pdf",
    description: "Combine multiple PDF files into one document for free. Arrange your files in the order you want, merge them in your browser, and download your PDF.",
    searchKeywords: ["combine pdf", "join pdf", "pdf merger", "merge documents"],
    icon: "merge-pdf",
    availability: "available",
    href: "/tools/merge-pdf",
    relatedToolIds: ["split-pdf", "images-to-pdf", "metadata-remover"],
  },
  {
    id: "split-pdf",
    slug: "split-pdf",
    title: "Split PDF",
    category: "pdf",
    description: "Split PDF files online for free. Extract selected pages into a new PDF or separate each page into its own document, directly in your browser.",
    searchKeywords: ["extract pdf pages", "separate pdf", "divide pdf", "pdf splitter"],
    icon: "split-pdf",
    availability: "available",
    href: "/tools/split-pdf",
    relatedToolIds: ["merge-pdf", "pdf-to-jpg"],
  },
  {
    id: "images-to-pdf",
    slug: "images-to-pdf",
    title: "Images to PDF",
    category: "pdf",
    description: "Convert JPG, PNG and WebP images into one PDF. Arrange your images, choose page settings, and download your document for free.",
    searchKeywords: ["jpg to pdf", "jpeg to pdf", "png to pdf", "webp to pdf", "photos to pdf", "pictures to pdf", "image pdf"],
    icon: "images-to-pdf",
    availability: "available",
    href: "/tools/images-to-pdf",
    relatedToolIds: ["pdf-to-jpg", "merge-pdf", "split-pdf"],
  },
  {
    id: "pdf-to-jpg",
    slug: "pdf-to-jpg",
    title: "PDF to JPG Converter",
    category: "pdf",
    description: "Convert PDF pages into high-quality JPG images online for free. Select pages, adjust resolution and image quality, then download your JPG files.",
    searchKeywords: ["pdf to image", "pdf to jpeg", "pdf converter", "export pdf pages"],
    icon: "pdf-to-jpg",
    availability: "available",
    href: "/tools/pdf-to-jpg",
    relatedToolIds: ["images-to-pdf", "split-pdf"],
  },
  {
    id: "qr-code-generator",
    slug: "qr-code-generator",
    title: "QR Code Generator",
    category: "utility",
    description: "Create QR codes for text and website links instantly. Customize the colors and size, then download your QR code as PNG or SVG.",
    searchKeywords: ["qr", "quick response code", "link to qr", "url qr", "barcode"],
    icon: "qr-code",
    availability: "available",
    href: "/tools/qr-code-generator",
    relatedToolIds: ["image-format-converter", "image-resizer-cropper"],
  },
  {
    id: "word-character-counter",
    slug: "word-character-counter",
    title: "Word & Character Counter",
    category: "utility",
    description: "Count words, characters, and other useful text details.",
    searchKeywords: ["word count", "character count", "text counter", "letter count", "writing"],
    icon: "text-counter",
    availability: "available",
    href: "/tools/word-character-counter",
    relatedToolIds: ["online-notepad", "ai-text-cleaner", "qr-code-generator"],
  },
  {
    id: "percentage-calculator",
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    category: "utility",
    description: "Calculate percentages, find percentage changes, and increase or decrease numbers instantly with our free online percentage calculator.",
    searchKeywords: ["percent", "percentage change", "discount calculator", "increase", "decrease"],
    icon: "percentage",
    availability: "available",
    href: "/tools/percentage-calculator",
    relatedToolIds: ["unit-converter", "date-difference-age-calculator"],
  },
  {
    id: "unit-converter",
    slug: "unit-converter",
    title: "Unit Converter",
    category: "utility",
    description: "Convert length, weight, temperature, area, volume, and time units instantly with our free online unit converter.",
    searchKeywords: ["measurement", "length", "weight", "mass", "temperature", "area", "volume", "time", "convert units"],
    icon: "unit-converter",
    availability: "available",
    href: "/tools/unit-converter",
    relatedToolIds: ["percentage-calculator", "date-difference-age-calculator"],
  },
  {
    id: "date-difference-age-calculator",
    slug: "date-difference-age-calculator",
    title: "Date Difference & Age Calculator",
    category: "utility",
    description: "Calculate the difference between dates, your age, or days until a date with this free date calculator.",
    searchKeywords: ["date calculator", "days between dates", "age calculator", "time between", "birthday", "days until", "date difference"],
    icon: "date-calculator",
    availability: "available",
    href: "/tools/date-difference-age-calculator",
    relatedToolIds: ["percentage-calculator", "unit-converter"],
  },
  {
    id: "online-notepad",
    slug: "online-notepad",
    title: "Online Notepad",
    category: "utility",
    description: "Write and edit notes in your browser. Notes autosave to this browser only, with TXT and Markdown downloads.",
    searchKeywords: ["notepad", "notes", "text editor", "write online", "markdown editor", "local notes"],
    icon: "online-notepad",
    availability: "available",
    href: "/tools/online-notepad",
    relatedToolIds: ["word-character-counter", "ai-text-cleaner", "qr-code-generator"],
  },
  {
    id: "metadata-remover",
    slug: "metadata-remover",
    title: "Image & File Metadata Remover",
    category: "privacy",
    description: "Inspect and remove selected metadata from JPEG, PNG, WebP, and PDF files locally. Provenance records and invisible watermarks are not removed.",
    searchKeywords: ["metadata remover", "remove exif", "strip exif", "gps metadata", "remove image location", "pdf properties", "privacy"],
    icon: "metadata-remover",
    availability: "available",
    href: "/tools/metadata-remover",
    relatedToolIds: ["image-compressor", "image-format-converter", "merge-pdf"],
  },
  {
    id: "ai-text-cleaner",
    slug: "ai-text-cleaner",
    title: "AI Text Cleaner",
    category: "text",
    description: "Clean copied text formatting, whitespace, and selected invisible characters locally. This is a text-formatting tool, not an AI detector.",
    searchKeywords: ["clean text", "AI text formatting", "remove invisible characters", "clean copied text", "plain text", "markdown cleaner"],
    icon: "text-cleaner",
    availability: "available",
    href: "/tools/ai-text-cleaner",
    relatedToolIds: ["online-notepad", "word-character-counter"],
  },
] as const satisfies readonly ToolDefinition[];

export const toolCategories = {
  image: "Image Tools",
  pdf: "PDF Tools",
  utility: "Utilities",
  text: "Text & Writing",
  privacy: "Privacy & File Tools",
} satisfies Record<ToolCategory, string>;
