import type { Result } from './rules/checkList.ts'

const HEADINGS = ['Line', 'Pasted text', 'Number', 'Valid', 'Problem', 'Kind', 'Listed', 'Type', 'State', 'Year', 'Repeat']

/** Quotes a value. The apostrophe stops a spreadsheet from running pasted text as a formula. */
function cell(value: string | number): string {
  const text = String(value)
  const safe = /^\s*[=+\-@＝＋－＠]/.test(text) ? `'${text}` : text
  return `"${safe.replaceAll('"', '""')}"`
}

export function toCsv(results: Result[]): string {
  const rows = results.map(({ line, pasted, number, valid, errors, kind, listing, type, state, year, repeats }) => {
    const missing = kind === 'LLP' ? 'Not in an LLPIN' : ''
    return [
      line,
      pasted,
      number,
      valid ? 'Yes' : 'No',
      errors.join(' '),
      kind ?? '',
      valid ? (listing === 'Listed' ? 'Yes' : 'No') : '',
      type ?? missing,
      state ?? missing,
      year ?? missing,
      repeats ? `Same as line ${repeats}` : '',
    ]
  })
  return [HEADINGS, ...rows].map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n'
}

export function downloadCsv(results: Result[]) {
  // The mark at the start tells Excel that the file is UTF-8
  const url = URL.createObjectURL(new Blob(['\uFEFF', toCsv(results)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'cin-llpin-results.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
