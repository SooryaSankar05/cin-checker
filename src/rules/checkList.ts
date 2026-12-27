import { checkCin, looksLikeCin } from './cin.ts'
import { clean } from './clean.ts'
import { checkLlpin, looksLikeLlpin } from './llpin.ts'

export interface Checked {
  /** The cleaned number, or the pasted text when it is no kind of number we know */
  number: string
  valid: boolean
  errors: string[]
  /** Start and end of each run of bad characters in `number`. The end is not included. */
  bad: [number, number][]
  /** The six parts of a CIN, or the letters and digits of an LLPIN, even when some are wrong */
  parts?: string[]
  kind?: 'Company' | 'LLP'
  listing?: 'Listed' | 'Unlisted'
  state?: string
  year?: number
  type?: string
}

export interface Result extends Checked {
  line: number
  pasted: string
  /** The first line with the same valid number */
  repeats?: number
}

const OTHER_NUMBERS: [string, RegExp][] = [
  ['GSTIN', /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]{3}$/],
  ['PAN', /^[A-Z]{5}\d{4}[A-Z]$/],
  ['DIN', /^\d{8}$/],
  ['FCRN', /^F\d{5}$/],
]

function checkLine(pasted: string, currentYear: number): Checked {
  const text = clean(pasted)
  const invalid = (number: string, error: string): Checked => ({ number, valid: false, errors: [error], bad: [] })

  const other = OTHER_NUMBERS.find(([, pattern]) => pattern.test(text))
  if (other) return invalid(text, `This looks like a ${other[0]}, not a CIN or LLPIN.`)
  if (looksLikeCin(text)) return checkCin(text, currentYear)
  if (looksLikeLlpin(text)) return checkLlpin(text)
  return invalid(pasted.trim(), 'This is not a CIN (21 characters) or an LLPIN (like AAA-1234).')
}

export function checkList(text: string, currentYear = new Date().getFullYear()): Result[] {
  const firstLine = new Map<string, number>()
  const results: Result[] = []
  text.split(/\r\n|\r|\n/).forEach((pasted, i) => {
    if (!pasted.trim()) return
    const result: Result = { line: i + 1, pasted, ...checkLine(pasted, currentYear) }
    if (result.valid) {
      const first = firstLine.get(result.number)
      if (first) result.repeats = first
      else firstLine.set(result.number, result.line)
    }
    results.push(result)
  })
  return results
}
