export type ToolCategory = 'Generators' | 'Encode / Decode' | 'Formatters' | 'Converters' | 'CSS' | 'Network'

export interface ToolDef {
  id: string
  name: string
  description: string
  category: ToolCategory
  // 'ready' = fully implemented, 'stub' = placeholder page (still static, no BE)
  status: 'ready' | 'stub'
}

export const categories: ToolCategory[] = ['Generators', 'Encode / Decode', 'Formatters', 'Converters', 'CSS', 'Network']

export const tools: ToolDef[] = [
  { id: 'password-generator', name: 'Password Generator', description: 'Random passwords, crypto.getRandomValues only.', category: 'Generators', status: 'ready' },
  { id: 'uuid-generator', name: 'UUID Generator', description: 'UUID v4 bulk generate.', category: 'Generators', status: 'ready' },
  { id: 'qr-generator', name: 'QR Generator', description: 'Text/URL → QR, SVG/PNG download.', category: 'Generators', status: 'ready' },
  { id: 'slug-generator', name: 'Slug Generator', description: 'Turn text into a lowercase, hyphen-separated slug.', category: 'Generators', status: 'ready' },
  { id: 'hash-generator', name: 'Hash Generator', description: 'MD5*, SHA-1/256/384/512 via WebCrypto.', category: 'Generators', status: 'ready' },
  { id: 'qr-to-text', name: 'QR to Text', description: 'Read a QR code from an image and copy the decoded text or URL.', category: 'Encode / Decode', status: 'ready' },
  { id: 'base64', name: 'Base64 Encode / Decode', description: 'Text ⇄ Base64, unicode-safe.', category: 'Encode / Decode', status: 'ready' },
  { id: 'image-to-base64', name: 'Image to Base64', description: 'Convert an image to raw Base64 or a data URL.', category: 'Encode / Decode', status: 'ready' },
  { id: 'base64-to-image', name: 'Base64 to Image', description: 'Preview and download an image from Base64 or a data URL.', category: 'Encode / Decode', status: 'ready' },
  { id: 'url-encoder', name: 'URL Encoder', description: 'encodeURIComponent / decode.', category: 'Encode / Decode', status: 'ready' },
  { id: 'html-entities', name: 'HTML Entity Encoder / Decoder', description: 'Escape HTML characters and decode named or numeric entities.', category: 'Encode / Decode', status: 'ready' },
  { id: 'query-string-builder', name: 'Query String Builder', description: 'Build a query string or URL from key-value pairs.', category: 'Encode / Decode', status: 'ready' },
  { id: 'jwt-decoder', name: 'JWT Decoder', description: 'Decode header + payload, verify HS* locally.', category: 'Encode / Decode', status: 'ready' },
  { id: 'text-cleanup', name: 'Text Cleanup', description: 'Trim lines, remove blanks or duplicates, and sort text.', category: 'Formatters', status: 'ready' },
  { id: 'json-formatter', name: 'JSON Formatter', description: 'Format, minify, validate, tree view.', category: 'Formatters', status: 'ready' },
  { id: 'regex-tester', name: 'Regex Tester', description: 'JS regex playground + cheatsheet.', category: 'Formatters', status: 'ready' },
  { id: 'timestamp-converter', name: 'Timestamp Converter', description: 'Unix ⇄ ISO ⇄ local date.', category: 'Converters', status: 'ready' },
  { id: 'unit-converter', name: 'Unit Converter', description: 'Length, weight, temp, data, speed.', category: 'Converters', status: 'ready' },
  { id: 'case-converter', name: 'Case Converter', description: 'Convert text to uppercase, lowercase, title case, camelCase, and more.', category: 'Converters', status: 'ready' },
  { id: 'csv-json', name: 'CSV ↔ JSON', description: 'Convert between CSV and JSON arrays of objects.', category: 'Converters', status: 'ready' },
  { id: 'yaml-converter', name: 'JSON ⇄ YAML', description: 'Convert both ways, errors shown.', category: 'Converters', status: 'ready' },
  { id: 'html-to-jsx', name: 'HTML → JSX Component', description: 'Convert HTML and SVG to JSX, with inline styles and a React component wrapper.', category: 'Converters', status: 'ready' },
  { id: 'svg-viewer', name: 'SVG Viewer', description: 'Paste or open SVG files, preview, zoom, and inspect on light or dark backgrounds.', category: 'Formatters', status: 'ready' },
  { id: 'number-base-converter', name: 'Number Base', description: 'Dec/hex/oct/bin + text⇄hex.', category: 'Converters', status: 'ready' },
  { id: 'subnet-calculator', name: 'Subnet Calculator', description: 'CIDR → network, mask, hosts.', category: 'Network', status: 'ready' },
  { id: 'color-converter', name: 'Color Converter', description: 'HEX ⇄ RGB ⇄ HSL + contrast.', category: 'Converters', status: 'ready' },
  { id: 'markdown-preview', name: 'Markdown Preview', description: 'GFM preview, sanitized, copy HTML.', category: 'Converters', status: 'ready' },
  { id: 'diff-checker', name: 'Diff Checker', description: 'Line-based text diff.', category: 'Formatters', status: 'ready' },
  { id: 'box-shadow-generator', name: 'Box-shadow Generator', description: 'Sliders + picker, live preview, copy CSS.', category: 'CSS', status: 'ready' },
  { id: 'gradient-generator', name: 'Gradient Generator', description: 'Linear/radial/conic, stops, copy CSS.', category: 'CSS', status: 'ready' },
  { id: 'easing-visualizer', name: 'Easing Visualizer', description: 'Cubic-bezier curve + live animation.', category: 'CSS', status: 'ready' },
]
