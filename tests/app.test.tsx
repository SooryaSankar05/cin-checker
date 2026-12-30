import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from '../src/App.tsx'
import { Detail } from '../src/components/Detail.tsx'
import { Results } from '../src/components/Results.tsx'
import { checkList } from '../src/rules/checkList.ts'

const words = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
const showList = (text: string, cards = false) => {
  const results = checkList(text, 2026)
  const nothing = () => {}
  return renderToStaticMarkup(
    <Results
      all={results}
      checking={0}
      unchecked={0}
      matching={results}
      limit={50}
      onMore={nothing}
      onShowAll={nothing}
      selected={results[0]}
      onSelect={nothing}
      onEdit={nothing}
      cards={cards}
    />,
  )
}
const showDetail = (text: string) => renderToStaticMarkup(<Detail result={checkList(text, 2026)[0]} />)

test('the empty page explains an example and shows no results', () => {
  const page = words(renderToStaticMarkup(<App />))
  expect(page).toContain('Read any CIN or LLPIN')
  expect(page).toContain('Try an example')
  expect(page).toContain('What a CIN tells you')
  expect(page).not.toContain('Clear list')
  expect(page).not.toContain('fixing')
})

test.each([
  ['AAW-4761', 'This number looks right'],
  ['AAW-4761\nAAW-4762', 'All 2 look right'],
  ['AAW-4761\nAAA-123', '1 of 2 needs fixing'],
  ['hello\nAAA-123\nAAW-4761', '2 of 3 need fixing'],
])('summary of %j', (text, summary) => {
  expect(words(showList(text))).toContain(summary)
})

test.each([false, true])('a very long line is shortened (cards: %s)', (cards) => {
  const html = showList('x'.repeat(5000), cards)
  expect(html).toContain('…')
  expect(html).not.toContain('x'.repeat(61))
})

test('50 rows come first', () => {
  const list = (n: number) => Array(n).fill('AAW-4761').join('\n')
  expect(showList(list(50))).not.toContain('Show more')
  const html = showList(list(51))
  expect(html.match(/<tr/g)).toHaveLength(51) // 50 and the heading
  expect(html).toContain('Same as line 1')
  expect(html).toContain('Show more')
})

test('pasted text is never read as HTML', () => {
  expect(showList('<img src=x onerror=alert(1)>')).not.toContain('<img')
})

test('the FileSure link is only for valid numbers', () => {
  expect(showDetail('aaw4761')).toContain('href="https://www.filesure.in/company/x/AAW-4761"')
  expect(showDetail('AAA-123')).not.toContain('href')
})

test('the detail marks the wrong part and explains the others', () => {
  const detail = words(showDetail('L85110KA1981PLC01311'))
  expect(detail).toContain('KA Karnataka State')
  expect(detail).toContain('01311 Check this Registration')
  expect(words(showDetail('AAA-123'))).toContain('123 Check this 4 digits')
})
