import { useState } from 'react'
import { Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

async function decodeQrImage(file: File) {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()

    const canvas = document.createElement('canvas')
    const scale = Math.min(1, 2048 / Math.max(image.naturalWidth, image.naturalHeight))
    const width = Math.max(1, Math.round(image.naturalWidth * scale))
    const height = Math.max(1, Math.round(image.naturalHeight * scale))
    const padding = 16
    canvas.width = width + 2 * padding
    canvas.height = height + 2 * padding
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Canvas is unavailable')

    const { default: jsQR } = await import('jsqr')
    for (const background of ['#fff', '#000']) {
      context.fillStyle = background
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(image, padding, padding, width, height)
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
      const result = jsQR(pixels.data, pixels.width, pixels.height)
      if (result) return result.data
    }
    return null
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function QrToText() {
  const [text, setText] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const [decoding, setDecoding] = useState(false)

  async function readImage(file: File) {
    setDecoding(true)
    setText(null)
    setStatus('Reading QR code…')
    try {
      const decoded = await decodeQrImage(file)
      setText(decoded)
      setStatus(decoded === null ? 'No QR code found. Try a clearer image or crop around the code.' : 'QR code decoded.')
    } catch {
      setStatus('Could not read this image. Try a PNG, JPEG, or SVG file.')
    } finally {
      setDecoding(false)
    }
  }

  async function copyText(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('Text copied.')
    } catch {
      setStatus('Clipboard unavailable. Select and copy the decoded text below.')
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle>Read a QR image</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="qr-image">QR image</Label>
          <Input
            id="qr-image"
            type="file"
            accept="image/*,.svg"
            disabled={decoding}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ''
              if (file) void readImage(file)
            }}
          />
          <p className="text-xs text-muted-foreground">Images are decoded in your browser.</p>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{status}</p>
        {text !== null && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="qr-output">Decoded text</Label>
              <Button variant="outline" size="sm" onClick={() => void copyText(text)} disabled={!text}>
                <Copy /> Copy text
              </Button>
            </div>
            <Textarea id="qr-output" value={text} readOnly className="min-h-[100px] font-mono" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
