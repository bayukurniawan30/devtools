import { useState } from 'react'
import { Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export function ImageToBase64() {
  const [dataUrl, setDataUrl] = useState('')
  const [includePrefix, setIncludePrefix] = useState(true)
  const [reading, setReading] = useState(false)
  const [status, setStatus] = useState('')
  const output = includePrefix ? dataUrl : dataUrl.slice(dataUrl.indexOf(',') + 1)

  function encodeImage(file: File) {
    setDataUrl('')
    if (!file.size || !file.type.startsWith('image/')) {
      setStatus('Choose a non-empty image file.')
      return
    }

    setReading(true)
    setStatus('Encoding image…')
    const reader = new FileReader()
    reader.onloadend = () => {
      setReading(false)
      if (typeof reader.result === 'string') {
        setDataUrl(reader.result)
        setStatus('Image encoded.')
      } else {
        setStatus('Could not read the image. Choose it again or try a different file.')
      }
    }
    reader.readAsDataURL(file)
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output)
      setStatus('Copied to clipboard.')
    } catch {
      setStatus('Clipboard unavailable. Select and copy the output manually.')
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle>Encode an image</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="base64-image">Image file</Label>
          <Input
            id="base64-image"
            type="file"
            accept="image/*"
            disabled={reading}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ''
              if (file) encodeImage(file)
            }}
          />
          <p className="text-xs text-muted-foreground">Your image is encoded in your browser.</p>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{status}</p>
        {dataUrl && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor="image-base64-output">Base64 output</Label>
              <Button variant="outline" size="sm" onClick={() => void copyOutput()}>
                <Copy /> Copy output
              </Button>
            </div>
            <Label className="flex w-fit items-center gap-2 font-normal">
              <input
                type="checkbox"
                checked={includePrefix}
                onChange={(event) => {
                  setIncludePrefix(event.target.checked)
                  setStatus('')
                }}
              />
              Include data URL prefix
            </Label>
            <Textarea id="image-base64-output" value={output} readOnly className="min-h-[120px] break-all font-mono" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
