import type { Result } from './rules/checkList.ts'

export type Filter = 'All' | 'Not valid' | 'Valid' | 'Repeats'

export const FILTERS: Record<Filter, (result: Result) => boolean> = {
  All: () => true,
  'Not valid': (r) => !r.valid,
  Valid: (r) => r.valid,
  Repeats: (r) => r.repeats !== undefined,
}

// So that "aaw 4761" finds AAW-4761
const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')

export function search(results: Result[], filter: Filter, query: string): Result[] {
  const words = query.trim().toLowerCase()
  const number = plain(query)
  return results.filter(
    (r) =>
      FILTERS[filter](r) &&
      (!words ||
        (number && plain(r.number).includes(number)) ||
        [r.state, r.type, r.kind].some((field) => field?.toLowerCase().includes(words))),
  )
}
