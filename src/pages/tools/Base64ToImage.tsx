import { useState } from 'react'
import { Download } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const extensions: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/bmp': 'bmp',
  'image/x-icon': 'ico',
  'image/vnd.microsoft.icon': 'ico',
  'image/svg+xml': 'svg',
}

function detectImageType(bytes: string) {
  if (bytes.startsWith('\x89PNG\r\n\x1a\n')) return 'image/png'
  if (bytes.startsWith('\xff\xd8\xff')) return 'image/jpeg'
  if (/^GIF8[79]a/.test(bytes)) return 'image/gif'
  if (bytes.startsWith('RIFF') && bytes.slice(8, 12) === 'WEBP') return 'image/webp'
  if (bytes.slice(4, 8) === 'ftyp' && /avif|avis/.test(bytes.slice(8, 40))) return 'image/avif'
  if (bytes.startsWith('BM')) return 'image/bmp'
  if (bytes.startsWith('\x00\x00\x01\x00')) return 'image/x-icon'
  if (/^(?:\xef\xbb\xbf)?\s*</.test(bytes)) {
    const xml = new TextDecoder().decode(Uint8Array.from(bytes, (byte) => byte.charCodeAt(0)))
    const root = new DOMParser().parseFromString(xml, 'image/svg+xml').documentElement
    if (root.localName === 'svg') return 'image/svg+xml'
  }
  return ''
}

export function Base64ToImage() {
  const [input, setInput] = useState('')
  const [preview, setPreview] = useState<{ url: string; extension: string } | null>(null)
  const [status, setStatus] = useState('')
  const [decoding, setDecoding] = useState(false)

  async function decode() {
    setPreview(null)
    setDecoding(true)
    setStatus('Decoding image…')
    try {
      const value = input.trim()
      const dataUrl = /^data:(image\/[\w.+-]+)(?:;charset=[\w-]+)?;base64,/i.exec(value)
      const encoded = value.slice(dataUrl?.[0].length ?? 0).replace(/\s/g, '')
      const bytes = atob(encoded)
      const type = dataUrl?.[1].toLowerCase() ?? detectImageType(bytes)
      const extension = extensions[type]
      if (!extension || !bytes) throw new Error('Unsupported image')

      const url = `data:${type};base64,${encoded}`
      const image = new Image()
      image.src = url
      await image.decode()
      setPreview({ url, extension })
      setStatus('')
    } catch {
      setStatus('Could not decode an image. Check that the Base64 is complete and the image format is supported by your browser.')
    } finally {
      setDecoding(false)
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle>Decode an image</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="base64-image-input">Base64 or image data URL</Label>
          <Textarea
            id="base64-image-input"
            value={input}
            disabled={decoding}
            onChange={(event) => {
              setInput(event.target.value)
              setPreview(null)
              setStatus('')
            }}
            className="min-h-[120px] break-all font-mono"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => void decode()} disabled={decoding || !input.trim()}>Decode image</Button>
          {preview && (
            <a
              href={preview.url}
              download={`decoded-image.${preview.extension}`}
              className={buttonVariants({ variant: 'outline' })}
            >
              <Download /> Download image
            </a>
          )}
        </div>
        <p role="status" className="text-sm text-muted-foreground">{status}</p>
        {preview && (
          <div className="flex justify-center rounded-md border bg-muted/40 p-4">
            <img src={preview.url} alt="Decoded image" className="max-h-96 max-w-full object-contain" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
