import { useState } from 'react'
import { Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

function capitalize(word: string) {
  return word.replace(/^\p{L}/u, (letter) => letter.toUpperCase())
}

function identifierWords(text: string) {
  return text
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
    .replace(/([\p{Ll}\p{M}\p{N}])(\p{Lu})/gu, '$1 $2')
    .toLowerCase()
    .match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) ?? []
}

const formats = {
  Uppercase: (text: string) => text.toUpperCase(),
  Lowercase: (text: string) => text.toLowerCase(),
  'Title Case': (text: string) => text.toLowerCase().replace(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’]*/gu, capitalize),
  'Sentence case': (text: string) => text.toLowerCase().replace(/(^|[.!?]["'”’)]*\s+|[。！？]|[\r\n]+)([^\p{L}\r\n]*)(\p{L})/gu,
    (_, boundary: string, prefix: string, letter: string) => boundary + prefix + letter.toUpperCase()),
  camelCase: (text: string) => {
    const [first = '', ...rest] = identifierWords(text)
    return first + rest.map(capitalize).join('')
  },
  PascalCase: (text: string) => identifierWords(text).map(capitalize).join(''),
  snake_case: (text: string) => identifierWords(text).join('_'),
  'kebab-case': (text: string) => identifierWords(text).join('-'),
  SCREAMING_SNAKE_CASE: (text: string) => identifierWords(text).join('_').toUpperCase(),
}

type CaseFormat = keyof typeof formats

export function CaseConverter() {
  const [input, setInput] = useState('')
  const [format, setFormat] = useState<CaseFormat>('Uppercase')
  const [status, setStatus] = useState('')
  const output = formats[format](input)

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
      <CardHeader><CardTitle>Convert text case</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Output case">
          {(Object.keys(formats) as CaseFormat[]).map((option) => (
            <Button
              key={option}
              size="sm"
              variant={format === option ? 'default' : 'outline'}
              aria-pressed={format === option}
              onClick={() => {
                setFormat(option)
                setStatus('')
              }}
            >
              {option}
            </Button>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="case-input">Input text</Label>
            <Textarea id="case-input" value={input} onChange={(event) => {
              setInput(event.target.value)
              setStatus('')
            }} className="min-h-[180px] font-mono" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="case-output">Converted text</Label>
            <Textarea id="case-output" value={output} readOnly className="min-h-[180px] font-mono" />
          </div>
        </div>
        <Button variant="outline" onClick={() => void copyOutput()} disabled={!output}><Copy /> Copy output</Button>
        {status && <p role="status" className="text-sm text-muted-foreground">{status}</p>}
      </CardContent>
    </Card>
  )
}
