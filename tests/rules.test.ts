import { describe, expect, test } from 'vitest'
import { checkList } from '../src/rules/checkList.ts'
import { STATES, TYPES } from '../src/rules/codes.ts'

const YEAR = 2026
const check = (line: string) => checkList(line, YEAR)[0]
const message = (line: string) => {
  const r = check(line)
  expect(r.valid).toBe(false)
  return r.errors.join(' ')
}
const badText = (line: string) => {
  const r = check(line)
  return r.bad.map(([from, to]) => r.number.slice(from, to))
}
const NEITHER = 'This is not a CIN (21 characters) or an LLPIN (like AAA-1234).'

describe('the lines from the brief', () => {
  const company = (number: string, listing: string, type: string, state: string, year: number) =>
    ({ number, valid: true, errors: [], bad: [], kind: 'Company', listing, type, state, year })
  test.each([
    ['L17110MH1973PLC019786', company('L17110MH1973PLC019786', 'Listed', 'Public', 'Maharashtra', 1973)],
    ['cin: u62013 mh2023 ptc411571', company('U62013MH2023PTC411571', 'Unlisted', 'Private', 'Maharashtra', 2023)],
    ['aaw4761', { number: 'AAW-4761', valid: true, errors: [], bad: [], kind: 'LLP' }],
    ['U46909TS2025PTC194581', company('U46909TS2025PTC194581', 'Unlisted', 'Private', 'Telangana', 2025)],
    ['U65100MP2019PLN049726', company('U65100MP2019PLN049726', 'Unlisted', 'Public (Nidhi)', 'Madhya Pradesh', 2019)],
  ])('%s is valid', (line, expected) => {
    expect(check(line)).toMatchObject({ line: 1, pasted: line, ...expected })
  })

  test.each([
    ['L85110KA1981PLC01311', 'A CIN has 21 characters. This has 20. The registration number should be 6 characters, not 5.', ['01311']],
    ['L1711OMH1973PLC019786', 'The industry code (1711O) should be digits only. The letter O should probably be a zero.', ['O']],
    ['U72900XX2010PTC086596', 'XX is not a state code we recognise.', ['XX']],
    ['L17110MH2031PLC019786', 'The year 2031 is in the future.', ['2031']],
    ['AAA-123', 'An LLPIN is 3 letters and 4 digits, like AAA-1234. This has 3 letters and 3 digits.', []],
    ['27AAPFU0939F1ZV', 'This looks like a GSTIN, not a CIN or LLPIN.', []],
    ['Reliance Industries Limited', NEITHER, []],
  ])('%s is not valid', (line, expected, bad) => {
    expect(message(line)).toBe(expected)
    expect(badText(line)).toEqual(bad)
  })
})

describe('codes', () => {
  // Typed out from docs/plan.md, so a slip in codes.ts fails here.
  const states = {
    AN: 'Andaman & Nicobar', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam', BR: 'Bihar',
    CH: 'Chandigarh', CT: 'Chhattisgarh', DD: 'Daman & Diu', DL: 'Delhi', DN: 'Dadra & Nagar Haveli',
    GA: 'Goa', GJ: 'Gujarat', HP: 'Himachal Pradesh', HR: 'Haryana', JH: 'Jharkhand', JK: 'Jammu & Kashmir',
    KA: 'Karnataka', KL: 'Kerala', LD: 'Lakshadweep', LH: 'Ladakh', MH: 'Maharashtra', ML: 'Meghalaya',
    MN: 'Manipur', MP: 'Madhya Pradesh', MZ: 'Mizoram', NL: 'Nagaland', OD: 'Odisha', OR: 'Odisha',
    PB: 'Punjab', PN: 'Maharashtra (Pune)', PY: 'Puducherry', RJ: 'Rajasthan', SK: 'Sikkim', TG: 'Telangana',
    TS: 'Telangana', TN: 'Tamil Nadu', TR: 'Tripura', TZ: 'Tamil Nadu (Coimbatore)', UP: 'Uttar Pradesh',
    UR: 'Uttarakhand', UT: 'Uttarakhand', WB: 'West Bengal',
  }
  const types = {
    PTC: 'Private', PLC: 'Public', OPC: 'One person company', NPL: 'Section 8 (not for profit)',
    GOI: 'Central government company', SGC: 'State government company', FTC: 'Private, foreign subsidiary',
    FLC: 'Public, foreign subsidiary', ULT: 'Private, unlimited liability', ULL: 'Public, unlimited liability',
    GAT: 'Private, limited by guarantee', GAP: 'Public, limited by guarantee', PLN: 'Public (Nidhi)',
  }
  test('the tables hold exactly the codes in the plan', () => {
    expect(STATES).toEqual(states)
    expect(TYPES).toEqual(types)
  })
  test.each(Object.entries(states))('state %s is %s', (code, state) => {
    expect(check(`U62013${code}2023PTC411571`)).toMatchObject({ valid: true, state })
  })
  test.each(Object.entries(types))('type %s is %s', (code, type) => {
    expect(check(`U62013MH2023${code}411571`)).toMatchObject({ valid: true, type })
  })
  test.each(['CG', 'DH', 'ZZ', 'M1'])('state %s is rejected', (code) => {
    expect(message(`U62013${code}2023PTC411571`)).toBe(`${code} is not a state code we recognise.`)
  })
  test.each(['ABC', 'PTL', 'P1C'])('type %s is rejected', (code) => {
    expect(message(`U62013MH2023${code}411571`)).toBe(`${code} is not a company type we recognise.`)
  })
})

describe('CIN', () => {
  test.each([
    ['X17110MH1973PLC019786', 'The first character should be L (listed) or U (unlisted), not X.', ['X']],
    ['L17A10MH1973PLC019786', 'The industry code (17A10) should be digits only.', ['A']],
    ['L17110MH19O3PLC019786', 'The year (19O3) should be digits only. The letter O should probably be a zero.', ['O']],
    ['L17110MH1973PLCO1978O', 'The registration number (O1978O) should be digits only. The letter O should probably be a zero.', ['O', 'O']],
  ])('wrong character in %s', (line, expected, bad) => {
    expect(message(line)).toBe(expected)
    expect(badText(line)).toEqual(bad)
  })

  test('years', () => {
    const year = (y: number) => `L17110MH${y}PLC019786`
    expect(check(year(1850)).valid).toBe(true)
    expect(check(year(YEAR)).valid).toBe(true)
    expect(message(year(1849))).toBe('The year 1849 is too early for a company.')
    expect(message(year(1200))).toBe('The year 1200 is too early for a company.')
    expect(message(year(YEAR + 1))).toBe(`The year ${YEAR + 1} is in the future.`)
  })

  test.each([
    ['17110MH1973PLC019786', 20, 'listing letter should be 1 character, not 0'],
    ['L1711MH1973PLC019786', 20, 'industry code should be 5 characters, not 4'],
    ['L17110M1973PLC019786', 20, 'state code should be 2 characters, not 1'],
    ['L17110MH197PLC019786', 20, 'year should be 4 characters, not 3'],
    ['L17110MH1973PL019786', 20, 'company type should be 3 characters, not 2'],
    ['LL17110MH1973PLC019786', 22, 'listing letter should be 1 character, not 2'],
    ['L171100MH1973PLC019786', 22, 'industry code should be 5 characters, not 6'],
    ['L17110MHH1973PLC019786', 22, 'state code should be 2 characters, not 3'],
    ['L17110MH19733PLC019786', 22, 'year should be 4 characters, not 5'],
    ['L17110MH1973PLCC019786', 22, 'company type should be 3 characters, not 4'],
    ['L17110MH1973PLC0197866', 22, 'registration number should be 6 characters, not 7'],
  ])('%s has the wrong length', (line, length, part) => {
    expect(message(line)).toBe(`A CIN has 21 characters. This has ${length}. The ${part}.`)
  })

  test('lists every problem in the line', () => {
    expect(message('X17110XX2031ABC019786')).toBe(
      'The first character should be L (listed) or U (unlisted), not X. XX is not a state code we recognise. ' +
        'The year 2031 is in the future. ABC is not a company type we recognise.',
    )
    expect(badText('X17110XX2031ABC019786')).toEqual(['X', 'XX', '2031', 'ABC'])
    expect(message('L1711OXX1973PLC01978')).toBe(
      'A CIN has 21 characters. This has 20. The registration number should be 6 characters, not 5. ' +
        'The industry code (1711O) should be digits only. The letter O should probably be a zero. ' +
        'XX is not a state code we recognise.',
    )
  })

  test('a CIN cut short names the parts that are missing', () => {
    expect(message('L17110MH1973')).toBe(
      'A CIN has 21 characters. This has 12. The company type should be 3 characters, not 0. ' +
        'The registration number should be 6 characters, not 0.',
    )
  })
})

test('two numbers on one line', () => {
  expect(message('L17110MH1973PLC019786, U62013MH2023PTC411571')).toBe(
    'A CIN has 21 characters. This has 42. The registration number should be 6 characters, not 27.',
  )
})

describe('LLPIN', () => {
  test.each(['AAA-1234', 'AAA1234', 'aaa 1234', 'LLPIN: AAA-1234', 'CIN-1234'])('%s is valid', (line) => {
    expect(check(line)).toMatchObject({ valid: true, kind: 'LLP' })
    expect(check(line).number).toMatch(/^[A-Z]{3}-1234$/)
  })
  test.each([
    ['AAA-12345', '3 letters and 5 digits'],
    ['AA-1234', '2 letters and 4 digits'],
    ['AAAA-1234', '4 letters and 4 digits'],
    ['AAA-12O4', '4 letters and 3 digits'],
  ])('%s is not valid', (line, has) => {
    expect(message(line)).toBe(`An LLPIN is 3 letters and 4 digits, like AAA-1234. This has ${has}.`)
  })
  test('right characters in the wrong order', () => {
    expect(message('AA1A234')).toBe(
      'An LLPIN is 3 letters and 4 digits, like AAA-1234. The 3 letters should come first.',
    )
  })
})

describe('cleaning', () => {
  test.each([
    'l17110mh1973plc019786',
    ' L17110 MH 1973 PLC 019786 ',
    'CIN: L17110MH1973PLC019786',
    'CIN L17110MH1973PLC019786',
    '1. L17110MH1973PLC019786',
    '12) CIN: L17110MH1973PLC019786',
    '(3) L17110MH1973PLC019786',
    '• "L17110MH1973PLC019786",',
    'L17110-MH-1973-PLC-019786;',
    '\u200BL17110MH1973PLC019786\u00A0',
  ])('%j', (line) => {
    expect(check(line)).toMatchObject({ valid: true, number: 'L17110MH1973PLC019786', pasted: line })
  })
  test('a character from another script is not silently dropped', () => {
    expect(check('LÉ17110MH1973PLC019786').valid).toBe(false)
  })
})

describe('other numbers', () => {
  test.each([
    ['27AAPFU0939F1ZV', 'GSTIN'],
    ['AAPFU0939F', 'PAN'],
    ['00012345', 'DIN'],
    ['F12345', 'FCRN'],
  ])('%s looks like a %s', (line, name) => {
    expect(message(line)).toBe(`This looks like a ${name}, not a CIN or LLPIN.`)
  })
  test.each([
    'https://www.filesure.in/company/x/L17110MH1973PLC019786',
    'Reliance Industries Limited',
    'Tata Motors 1945 Limited',
    'CIN:',
    '---',
    '9876543210',
    'x'.repeat(5000),
    'A1'.repeat(2500),
  ])('%.40s is neither', (line) => {
    expect(message(line)).toBe(NEITHER)
    expect(check(line).number).toBe(line)
  })
})

test('a line of a million characters does not hang', () => {
  for (const line of ['1'.repeat(1e6), 'A' + '1'.repeat(1e6), ' '.repeat(1e6) + '-', 'L17110' + 'A'.repeat(1e6)]) {
    expect(check(line).valid).toBe(false)
  }
}, 2000)

describe('whole list', () => {
  test('keeps line numbers past blank lines and notes repeats of valid numbers', () => {
    const list = 'aaw4761\r\n\r\n  \nL17110MH1973PLC019786\nAAA-123\nAAA-123\nAAW-4761\ncin: l17110mh1973plc019786\naaw 4761'
    expect(checkList(list, YEAR).map((r) => [r.line, r.repeats])).toEqual([
      [1, undefined], [4, undefined], [5, undefined], [6, undefined], [7, 1], [8, 4], [9, 1],
    ])
  })
  test('an empty box has no results', () => {
    expect(checkList('')).toEqual([])
    expect(checkList(' \n\n')).toEqual([])
  })
  test('the example list has 4 of 9 to fix', () => {
    const list = `L17110MH1973PLC019786
U62013MH2023PTC411571
aaw4761
U46909TS2025PTC194581
L85110KA1981PLC01311
U72900XX2010PTC086596
AAA-123
U62013MH2023PTC411571
27AAPFU0939F1ZV`
    const results = checkList(list, YEAR)
    expect(results.filter((r) => !r.valid).map((r) => r.line)).toEqual([5, 6, 7, 9])
    expect(results[7].repeats).toBe(2)
  })
})

test('the parts of a number are kept, even when one is wrong', () => {
  expect(check('L85110KA1981PLC01311').parts).toEqual(['L', '85110', 'KA', '1981', 'PLC', '01311'])
  expect(check('aaw4761').parts).toEqual(['AAW', '4761'])
  expect(check('AAA-123').parts).toEqual(['AAA', '123'])
  expect(check('27AAPFU0939F1ZV').parts).toBeUndefined()
})
