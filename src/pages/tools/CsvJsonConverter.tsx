import { useState } from 'react'
import { Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { csvToJson, jsonToCsv } from '@/lib/csv-json'

export function CsvJsonConverter() {
  const [format, setFormat] = useState<'CSV' | 'JSON'>('CSV')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState('')
  const target = format === 'CSV' ? 'JSON' : 'CSV'

  function convert() {
    try {
      const result = format === 'CSV' ? csvToJson(input) : jsonToCsv(input)
      setOutput(result)
      setStatus(result ? '' : 'No columns to export.')
    } catch (error) {
      setOutput('')
      setStatus(error instanceof Error ? error.message : 'Conversion failed.')
    }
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
      <CardContent className="space-y-4 pt-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Conversion direction">
          {(['CSV', 'JSON'] as const).map((source) => (
            <Button
              key={source}
              size="sm"
              variant={format === source ? 'default' : 'outline'}
              aria-pressed={format === source}
              onClick={() => {
                if (source === format) return
                setFormat(source)
                setInput(output || input)
                setOutput('')
                setStatus('')
              }}
            >
              {source} → {source === 'CSV' ? 'JSON' : 'CSV'}
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {format === 'CSV'
            ? 'Use the first row for column names. Values are preserved as strings.'
            : 'Paste an array of objects. Nested objects and arrays are written as JSON inside CSV fields.'}
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="csv-json-input">{format} input</Label>
            <Textarea id="csv-json-input" value={input} onChange={(event) => {
              setInput(event.target.value)
              setOutput('')
              setStatus('')
            }} className="min-h-[240px] font-mono" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="csv-json-output">{target} output</Label>
            <Textarea id="csv-json-output" value={output} readOnly className="min-h-[240px] font-mono" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={convert} disabled={!input.trim()}>Convert to {target}</Button>
          <Button variant="outline" onClick={() => void copyOutput()} disabled={!output}><Copy /> Copy output</Button>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{status}</p>
      </CardContent>
    </Card>
  )
}
