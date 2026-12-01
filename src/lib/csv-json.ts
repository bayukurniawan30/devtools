export function csvToJson(input: string) {
  const csv = input.replace(/^\uFEFF/, '')
  const rows: string[][] = []
  const field = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n|[\r\n]|$)/y
  let row: string[] = []
  let offset = 0
  while (offset < csv.length) {
    field.lastIndex = offset
    const match = field.exec(csv)
    if (!match) throw new Error(`Invalid CSV in row ${rows.length + 1}.`)
    row.push(match[1]?.replace(/""/g, '"') ?? match[2])
    offset = field.lastIndex
    if (match[3] !== ',') {
      rows.push(row)
      row = []
    }
  }
  if (row.length) rows.push([...row, ''])

  const [headers, ...data] = rows
  if (!headers || headers.some((header) => !header.trim()) || new Set(headers).size !== headers.length) {
    throw new Error('The first row must contain unique, non-empty column names.')
  }

  return JSON.stringify(data.map((values, index) => {
    if (values.length !== headers.length) {
      throw new Error(`Row ${index + 2} has ${values.length} fields. Expected ${headers.length}.`)
    }
    return Object.fromEntries(headers.map((header, column) => [header, values[column]]))
  }), null, 2)
}

export function jsonToCsv(input: string) {
  const rows: unknown = JSON.parse(input)
  if (!Array.isArray(rows) || rows.some((row) => row === null || typeof row !== 'object' || Array.isArray(row))) {
    throw new Error('Enter a JSON array of objects.')
  }

  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))]
  if (headers.some((header) => !header.trim())) throw new Error('Column names must be non-empty.')

  const escapeField = (value: string) => value === '' || /[",\r\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value
  const escapeValue = (value: unknown) => escapeField(
    typeof value === 'string' ? value : value == null ? '' : JSON.stringify(value),
  )
  if (!headers.length) return ''
  return [
    headers.map(escapeField).join(','),
    ...rows.map((row) => headers.map((header) => escapeValue(Object.prototype.hasOwnProperty.call(row, header) ? row[header] : null)).join(',')),
  ].join('\r\n')
}
