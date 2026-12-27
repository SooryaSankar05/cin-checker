import type { Checked } from './checkList.ts'

export function looksLikeLlpin(text: string): boolean {
  return /^(?=[A-Z][A-Z0-9]{4,8}$)(?=(?:.*[A-Z]){2})(?=(?:.*\d){2})/.test(text)
}

export function checkLlpin(text: string): Checked {
  const number = text.replace(/^([A-Z]+)(\d+)$/, '$1-$2')
  const parts = number.includes('-') ? number.split('-') : undefined
  if (/^[A-Z]{3}\d{4}$/.test(text)) return { number, valid: true, errors: [], bad: [], parts, kind: 'LLP' }

  const digits = text.replace(/\D/g, '').length
  const letters = text.length - digits
  const problem =
    letters === 3 && digits === 4
      ? 'The 3 letters should come first.'
      : `This has ${letters} letters and ${digits} digits.`
  return {
    number,
    valid: false,
    errors: [`An LLPIN is 3 letters and 4 digits, like AAA-1234. ${problem}`],
    bad: [],
    parts,
  }
}
