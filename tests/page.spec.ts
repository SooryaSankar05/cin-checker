import { readFile } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'

const box = (page: Page) => page.getByLabel('Your numbers, one per line')
const row = (page: Page, line: number) => page.locator(`#row-${line}`)
const rows = (page: Page) => page.locator('[id^="row-"]')
const summary = (page: Page) => page.locator('#summary')

/** A real paste. For a very long list, Playwright's own `fill` takes over 30 seconds and a paste takes about one. */
async function paste(page: Page, text: string) {
  await page.evaluate((value) => navigator.clipboard.writeText(value), text)
  await box(page).focus()
  await page.keyboard.press('Control+A')
  await page.keyboard.press('Control+V')
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('main path: paste, select a row, filter, search and download', async ({ page, isMobile }) => {
  await expect(page.getByText('What a CIN tells you')).toBeVisible()
  await page.getByRole('button', { name: 'Try an example' }).click()
  await expect(summary(page)).toHaveText('4 of 9 need fixing')
  await expect(rows(page)).toHaveCount(9)

  await row(page, 5).click()
  const detail = page.getByRole('region', { name: 'Line 5 explained' })
  await expect(detail).toContainText('Karnataka')
  await expect(detail).toContainText('Check this')
  await expect(row(page, 5)).toHaveAttribute(isMobile ? 'aria-expanded' : 'aria-pressed', 'true')

  await page.getByRole('button', { name: 'Not valid 4' }).click()
  await expect(rows(page)).toHaveCount(4)
  await page.getByRole('button', { name: 'Repeats 1' }).click()
  await expect(page.getByText('Same as line 2')).toBeVisible()
  await page.getByRole('button', { name: 'All 9' }).click()

  const search = page.getByRole('searchbox')
  await search.fill('telangana')
  await expect(rows(page)).toHaveCount(1)
  await search.fill('zzz')
  await page.getByRole('button', { name: 'Show all numbers' }).click()
  await expect(rows(page)).toHaveCount(9)

  await page.getByRole('button', { name: 'Valid 5', exact: true }).click()
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download CSV' }).click(),
  ])
  const csv = await readFile(await download.path(), 'utf8')
  expect(csv.trim().split('\r\n')).toHaveLength(10) // the whole list and the headings, whatever the filter

  await page.getByRole('button', { name: 'Clear list' }).click()
  await expect(summary(page)).toHaveCount(0)
})

test('keyboard shortcuts', async ({ page, isMobile }) => {
  test.skip(isMobile, 'for a laptop')
  await box(page).fill('AAW-4761\nAAA-123\nAAW-4762')
  await page.keyboard.press('Control+Enter')
  await expect(row(page, 2)).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(row(page, 3)).toBeFocused()
  await page.keyboard.press('/')
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.keyboard.type('zzz')
  await page.keyboard.press('Escape')
  await expect(rows(page)).toHaveCount(3)
})

test('copy says what happened', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await box(page).fill('aaw4761')
  await page.getByRole('button', { name: 'Copy result' }).click()
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('AAW-4761: Valid.')

  await page.evaluate(() => (navigator.clipboard.writeText = () => Promise.reject(new Error('blocked'))))
  await box(page).fill('aaw4762')
  await page.getByRole('button', { name: 'Copy result' }).click()
  await expect(page.getByRole('button', { name: 'Your browser blocked copying' })).toBeVisible()
})

test('the theme is light by default and remembered', async ({ page }) => {
  const html = page.locator('html')
  await expect(html).not.toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Dark theme' }).click()
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
})

test('a very long list: background check, old answers ignored, limit shown', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const list = (n: number) => Array.from({ length: n }, (_, i) => `AAW-${1000 + (i % 9000)}`).join('\n')
  await paste(page, list(40_000))
  await paste(page, list(3_000))
  await expect(summary(page)).toHaveText('All 3,000 look right')
  await expect(rows(page)).toHaveCount(50)
  await page.getByRole('button', { name: 'Show more' }).click()
  await expect(rows(page)).toHaveCount(100)
  await paste(page, list(50_002))
  await expect(page.getByRole('alert')).toHaveText('The limit is 50,000 lines. 2 more lines were not checked.', { timeout: 20_000 })
})

test('nothing scrolls sideways from 320 to 1280 pixels', async ({ page }) => {
  await box(page).fill(`U65100TZ2019GAP049726\nU65100DN2019NPL049726\nAAA-123\n${'x'.repeat(5000)}\nL17110MH1973PLC${'9'.repeat(5000)}`)
  for (const width of [320, 360, 390, 600, 820, 821, 960, 961, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(page.locator(width > 820 ? 'table' : 'button[aria-expanded]').first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}px`).toBe(0)
  }
})

test('the four filters fit on one row on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.getByRole('button', { name: 'Try an example' }).click()
  const filters = page.getByRole('group', { name: 'Show' })
  await expect(filters.getByRole('button')).toHaveCount(4)
  expect((await filters.boundingBox())!.height).toBe(44)
})

test('edit a wrong line from its explanation', async ({ page, isMobile }) => {
  const lines = Array.from({ length: 40 }, (_, i) => `AAW-${4001 + i}`)
  lines[0] = 'not a number '.repeat(20) // wraps over many rows, so the box cannot rely on row height
  lines[29] = '  L1711OMH1973PLC019786 '
  await box(page).fill(lines.join('\n'))
  await page.getByRole('button', { name: 'Not valid 2' }).click()
  await row(page, 30).click()
  await page.getByRole('button', { name: 'Edit line 30' }).click()

  await expect(box(page)).toBeFocused()
  await expect(box(page)).toBeInViewport()
  const chosen = () => box(page).evaluate((b: HTMLTextAreaElement) => b.value.slice(b.selectionStart, b.selectionEnd))
  expect(await chosen()).toBe('L1711OMH1973PLC019786')
  // Line 30 is in sight: 10 rows and the 12px padding are below it, and the box shows at most 180px
  const below = await box(page).evaluate((b) => b.scrollHeight - b.clientHeight - b.scrollTop)
  expect(below).toBeLessThanOrEqual(10 * 25.6 + 12)
  expect(below).toBeGreaterThan(11 * 25.6 + 12 - 180)

  await page.keyboard.type('L17110MH1973PLC019786')
  await expect(box(page)).toHaveValue(/\n {2}L17110MH1973PLC019786 \n/)
  await expect(summary(page)).toHaveText('1 of 40 needs fixing')
  await expect(page.getByRole('button', { name: 'Edit line 30' })).toHaveCount(0)
  if (!isMobile) await expect(page.getByRole('region', { name: 'Line 30 explained' })).toContainText('A listed company in Maharashtra')
})

test('a tapped card stays in place', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'for a phone')
  await page.getByRole('button', { name: 'Try an example' }).click()
  const moved = await row(page, 5).evaluate((card: HTMLElement) => {
    card.scrollIntoView({ block: 'center' })
    const top = card.getBoundingClientRect().top
    card.click()
    return card.getBoundingClientRect().top - top
  })
  expect(Math.abs(moved)).toBeLessThan(2)
})

test('no pasted number leaves the browser', async ({ page, context, baseURL }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const requests: string[] = []
  page.on('request', (r) => requests.push(`${r.url()} ${r.postData() ?? ''}`))
  page.on('websocket', (s) => requests.push(s.url()))
  await page.reload()
  await paste(page, Array(2_001).fill('U62013MH2023PTC411571').join('\n')) // long enough for the Web Worker
  await expect(summary(page)).toHaveText('All 2,001 look right')
  await row(page, 2).click()
  await page.getByRole('searchbox').fill('U62013MH2023PTC411571')
  await page.getByRole('button', { name: 'Copy result' }).click()
  await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download CSV' }).click()])
  await page.waitForTimeout(500)
  expect(requests.length).toBeGreaterThan(0)
  for (const request of requests) {
    expect(request).not.toMatch(/U62013|411571/)
    if (!/^(data|blob):/.test(request)) expect(new URL(request.split(' ')[0]).origin).toBe(new URL(baseURL!).origin)
  }
  expect(await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]))).toBe('[{},{},""]')
})
