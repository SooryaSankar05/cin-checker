import { expect, test } from 'vitest'
import { toCsv } from '../src/csv.ts'
import { FILTERS, search, type Filter } from '../src/filter.ts'
import { checkList } from '../src/rules/checkList.ts'

const LIST = `L17110MH1973PLC019786
U62013MH2023PTC411571
aaw4761
U46909TS2025PTC194581
L85110KA1981PLC01311
U72900XX2010PTC086596
AAA-123
U62013MH2023PTC411571
27AAPFU0939F1ZV`
const results = checkList(LIST, 2026)
const lines = (filter: Filter, query: string) => search(results, filter, query).map((r) => r.line)

test('filter counts', () => {
  expect(Object.values(FILTERS).map((f) => results.filter(f).length)).toEqual([9, 4, 5, 1])
})

test.each<[Filter, string, number[]]>([
  ['All', '', [1, 2, 3, 4, 5, 6, 7, 8, 9]],
  ['Not valid', '', [5, 6, 7, 9]],
  ['Repeats', '', [8]],
  ['All', 'telangana', [4]],
  ['All', ' Private ', [2, 4, 8]],
  ['All', 'llp', [3]],
  ['All', 'aaw 4761', [3]],
  ['All', 'u62013 mh', [2, 8]],
  ['Valid', '1981', []],
  ['All', '-', []],
  ['All', '(.*', []],
])('%s with search %j', (filter, query, expected) => {
  expect(lines(filter, query)).toEqual(expected)
})

/** Reads a CSV back, to check what a spreadsheet would see */
function read(csv: string): string[][] {
  const rows: string[][] = [[]]
  for (const [, value, end] of csv.matchAll(/"((?:[^"]|"")*)"(,|\r\n)/g)) {
    rows.at(-1)!.push(value.replaceAll('""', '"'))
    if (end !== ',') rows.push([])
  }
  return rows.slice(0, -1)
}

test('the CSV has every column', () => {
  const rows = read(toCsv(results))
  expect(rows).toHaveLength(10)
  expect(rows[0]).toEqual(['Line', 'Pasted text', 'Number', 'Valid', 'Problem', 'Kind', 'Listed', 'Type', 'State', 'Year', 'Repeat'])
  expect(rows[1]).toEqual(['1', LIST.split('\n')[0], LIST.split('\n')[0], 'Yes', '', 'Company', 'Yes', 'Public', 'Maharashtra', '1973', ''])
  expect(rows[3]).toEqual(['3', 'aaw4761', 'AAW-4761', 'Yes', '', 'LLP', 'No', 'Not in an LLPIN', 'Not in an LLPIN', 'Not in an LLPIN', ''])
  expect(rows[6]).toEqual(['6', 'U72900XX2010PTC086596', 'U72900XX2010PTC086596', 'No', 'XX is not a state code we recognise.', '', '', '', '', '', ''])
  expect(rows[8][10]).toBe('Same as line 2')
})

test.each(['=1+1', '+91 98765', '-5', '@SUM(A1)', '  =1+1', '\t=1+1', '＝1+1', '=HYPERLINK("http://x.example","a,b")'])(
  'the CSV makes %j safe',
  (pasted) => {
    const csv = toCsv(checkList(pasted, 2026))
    expect(read(csv)[1][1]).toBe(`'${pasted}`)
    for (const value of read(csv)[1]) expect(value).not.toMatch(/^\s*[=+\-@＝]/)
  },
)

test('the CSV keeps commas, quotes and very long lines whole', () => {
  const pasted = `Acme, "The Best" Ltd ${'x'.repeat(5000)}`
  const csv = toCsv(checkList(pasted, 2026))
  expect(csv).toContain('"Acme, ""The Best"" Ltd ')
  expect(read(csv)[1][1]).toBe(pasted)
})

test('a line break cannot start a new CSV row', () => {
  const [result] = checkList('AAW-4761', 2026)
  expect(toCsv([{ ...result, pasted: 'a\r\n=1+1' }])).toContain('"1","a\r\n=1+1","AAW-4761"')
})
