import { useId, useState, type ReactNode } from 'react'
import { Copy, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

function CopyOutput({ value, label = 'Output' }: { value: string; label?: string }) {
  const id = useId()
  const [feedback, setFeedback] = useState<{ value: string; message: string } | null>(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setFeedback({ value, message: 'Copied to clipboard.' })
    } catch {
      setFeedback({ value, message: 'Clipboard unavailable. Select and copy the output manually.' })
    }
  }

  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} value={value} readOnly className="min-h-[150px] font-mono" />
      <Button variant="outline" size="sm" onClick={() => void copy()} disabled={!value}>
        <Copy /> Copy output
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {feedback?.value === value && feedback.message}
      </p>
    </div>
  )
}

function TextTransform({ input, setInput, output, children }: {
  input: string
  setInput: (value: string) => void
  output: string
  children?: ReactNode
}) {
  const id = useId()

  return (
    <Card>
      <CardContent className="space-y-4 pt-6">
        {children}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <Label htmlFor={id}>Input text</Label>
            <Textarea id={id} value={input} onChange={(event) => setInput(event.target.value)} className="min-h-[150px] font-mono" />
          </div>
          <CopyOutput value={output} />
        </div>
      </CardContent>
    </Card>
  )
}

const cleanupOptions = [
  ['trim', 'Trim each line'],
  ['blank', 'Remove blank lines'],
  ['duplicate', 'Remove duplicate lines'],
  ['sort', 'Sort A–Z'],
] as const

export function TextCleanup() {
  const [input, setInput] = useState('')
  const [options, setOptions] = useState({ trim: true, blank: false, duplicate: false, sort: false })
  let lines = input.split(/\r\n|\n|\r/)
  if (options.trim) lines = lines.map((line) => line.trim())
  if (options.blank) lines = lines.filter((line) => line.trim() !== '')
  if (options.duplicate) lines = [...new Set(lines)]
  if (options.sort) lines.sort((a, b) => a.localeCompare(b))

  return (
    <TextTransform input={input} setInput={setInput} output={lines.join('\n')}>
      <div className="flex flex-wrap gap-x-5 gap-y-3" role="group" aria-label="Cleanup options">
        {cleanupOptions.map(([key, label]) => (
          <Label key={key} className="flex items-center gap-2">
            <input type="checkbox" checked={options[key]} onChange={(event) => {
              setOptions({ ...options, [key]: event.currentTarget.checked })
            }} />
            {label}
          </Label>
        ))}
      </div>
    </TextTransform>
  )
}

const entities: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}

function decodeEntities(input: string) {
  const decoder = document.createElement('textarea')
  return input.replace(/&(?:#[0-9]+|#x[\da-f]+|[a-z][a-z0-9]*);/gi, (entity) => {
    decoder.innerHTML = entity
    return decoder.value
  })
}

export function HtmlEntityConverter() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'Encode' | 'Decode'>('Encode')
  const output = mode === 'Encode' ? input.replace(/[&<>"']/g, (character) => entities[character]) : decodeEntities(input)

  return (
    <TextTransform input={input} setInput={setInput} output={output}>
      <div className="flex gap-2" role="group" aria-label="Conversion direction">
        {(['Encode', 'Decode'] as const).map((option) => (
          <Button key={option} size="sm" variant={option === mode ? 'default' : 'outline'} aria-pressed={option === mode} onClick={() => setMode(option)}>
            {option}
          </Button>
        ))}
      </div>
    </TextTransform>
  )
}

export function SlugGenerator() {
  const [input, setInput] = useState('')
  const output = input.toLowerCase().normalize('NFC')
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, '-')
    .replace(/^-|-$/g, '')

  return <TextTransform input={input} setInput={setInput} output={output} />
}

function buildQueryUrl(base: string, rows: { key: string; value: string }[]) {
  const fragmentIndex = base.indexOf('#')
  const fragment = fragmentIndex === -1 ? '' : base.slice(fragmentIndex)
  const address = fragmentIndex === -1 ? base : base.slice(0, fragmentIndex)
  const queryIndex = address.indexOf('?')
  const params = new URLSearchParams()
  rows.forEach(({ key, value }) => {
    if (key) params.append(key, value)
  })
  const query = params.toString()
  if (!query) return base
  const separator = queryIndex === -1 ? '?' : address.endsWith('?') || address.endsWith('&') ? '' : '&'
  return address + separator + query + fragment
}

export function QueryStringBuilder() {
  const [base, setBase] = useState('')
  const [rows, setRows] = useState([{ key: '', value: '' }])

  function updateRow(index: number, field: 'key' | 'value', value: string) {
    setRows((current) => current.map((row, position) => position === index ? { ...row, [field]: value } : row))
  }

  return (
    <Card>
      <CardContent className="space-y-4 pt-6">
        <div className="space-y-2">
          <Label htmlFor="query-base">Base URL (optional)</Label>
          <Input id="query-base" value={base} onChange={(event) => setBase(event.target.value)} placeholder="https://example.com/search" />
        </div>
        <div className="space-y-2" role="group" aria-label="Query parameters">
          {rows.map((row, index) => (
            <div key={index} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2">
              <Input aria-label={`Key ${index + 1}`} placeholder="Key" value={row.key} onChange={(event) => updateRow(index, 'key', event.target.value)} />
              <Input aria-label={`Value ${index + 1}`} placeholder="Value" value={row.value} onChange={(event) => updateRow(index, 'value', event.target.value)} />
              <Button size="icon" variant="ghost" aria-label={`Remove parameter ${index + 1}`} onClick={() => {
                setRows((current) => current.filter((_, position) => position !== index))
              }}>
                <Trash2 />
              </Button>
            </div>
          ))}
          <Button size="sm" variant="outline" onClick={() => setRows((current) => [...current, { key: '', value: '' }])}>
            <Plus /> Add parameter
          </Button>
        </div>
        <CopyOutput value={buildQueryUrl(base.trim(), rows)} label={base.trim() ? 'URL' : 'Query string'} />
      </CardContent>
    </Card>
  )
}
