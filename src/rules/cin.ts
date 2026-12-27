import type { Checked } from './checkList.ts'
import { STATES, TYPES } from './codes.ts'

const PARTS = [
  { name: 'listing letter', length: 1, digits: false },
  { name: 'industry code', length: 5, digits: true },
  { name: 'state code', length: 2, digits: false },
  { name: 'year', length: 4, digits: true },
  { name: 'company type', length: 3, digits: false },
  { name: 'registration number', length: 6, digits: true },
]
const CIN_LENGTH = 21

export function looksLikeCin(text: string): boolean {
  if (/^[LU]\d{5}/.test(text)) return true
  const digits = text.replace(/\D/g, '').length
  return text.length >= 17 && text.length <= 25 && digits >= 10 && digits < text.length
}

/** Splits into the six parts. For a wrong length, finds the one part that explains it best. */
function split(text: string): string[] {
  const cut = (stretched: number) => {
    let at = 0
    return PARTS.map(({ length }, i) => {
      const size = i === stretched ? Math.max(0, length + text.length - CIN_LENGTH) : length
      return text.slice(at, (at += size))
    })
  }
  const misfits = (parts: string[]) =>
    parts.join('') === text
      ? parts.reduce((n, part, i) => n + part.replace(PARTS[i].digits ? /\d/g : /[A-Z]/g, '').length, 0)
      : Infinity
  // Starts from the last part, which also handles a number that was cut short
  let best = cut(5)
  for (const i of [4, 3, 2, 1, 0]) {
    const parts = cut(i)
    if (misfits(parts) < misfits(best)) best = parts
  }
  return best
}

export function checkCin(text: string, currentYear: number): Checked {
  const parts = split(text)
  const [listing, , state, year, type] = parts
  const errors: string[] = []
  const bad: [number, number][] = []

  if (text.length !== CIN_LENGTH) {
    const wrong = PARTS.flatMap(({ name, length }, i) =>
      parts[i].length === length
        ? []
        : [`The ${name} should be ${length} character${length === 1 ? '' : 's'}, not ${parts[i].length}.`],
    )
    errors.push([`A CIN has 21 characters. This has ${text.length}.`, ...wrong].join(' '))
  }

  let from = 0
  parts.forEach((part, i) => {
    const to = from + part.length
    const { name, length, digits } = PARTS[i]
    const fail = (error: string) => {
      errors.push(error)
      bad.push([from, to])
    }
    if (part.length !== length) {
      if (part) bad.push([from, to])
    } else if (i === 0 && !/[LU]/.test(part)) {
      fail(`The first character should be L (listed) or U (unlisted), not ${part}.`)
    } else if (i === 2 && !STATES[part]) {
      fail(`${part} is not a state code we recognise.`)
    } else if (i === 3 && /^\d+$/.test(part)) {
      if (Number(part) < 1850) fail(`The year ${part} is too early for a company.`)
      if (Number(part) > currentYear) fail(`The year ${part} is in the future.`)
    } else if (i === 4 && !TYPES[part]) {
      fail(`${part} is not a company type we recognise.`)
    }
    if (digits && part.length <= length && /\D/.test(part)) {
      const hint = part.includes('O') ? ' The letter O should probably be a zero.' : ''
      errors.push(`The ${name} (${part}) should be digits only.${hint}`)
      if (part.length === length) {
        for (const m of part.matchAll(/\D/g)) bad.push([from + m.index, from + m.index + m[0].length])
      }
    }
    from = to
  })

  if (errors.length) return { number: text, valid: false, errors, bad, parts }
  return {
    number: text,
    valid: true,
    errors,
    bad,
    parts,
    kind: 'Company',
    listing: listing === 'L' ? 'Listed' : 'Unlisted',
    state: STATES[state],
    year: Number(year),
    type: TYPES[type],
  }
}
