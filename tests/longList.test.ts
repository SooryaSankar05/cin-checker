import { expect, test, vi } from 'vitest'
import { checkList, type Result } from '../src/rules/checkList.ts'
import { cut } from '../src/useCheckedList.ts'

test('the Web Worker gives the same results as the direct check', async () => {
  const page = { onmessage: (_: { data: string }) => {}, postMessage: vi.fn<(results: Result[]) => void>() }
  vi.stubGlobal('self', page)
  await import('../src/rules/worker.ts')
  const list = 'L17110MH1973PLC019786\n\naaw4761\nAAA-123\nAAW-4761\nU72900XX2010PTC086596\nhello\n'.repeat(500)
  page.onmessage({ data: list })
  // The browser copies the results between the worker and the page in the same way
  expect(structuredClone(page.postMessage.mock.calls[0][0])).toEqual(checkList(list))
  vi.unstubAllGlobals()
})

test.each([
  ['', '', 1, 0],
  ['a\nb', 'a\nb', 2, 0],
  ['a\nb\nc', 'a\nb\nc', 3, 0],
  ['a\nb\nc\n', 'a\nb\nc', 3, 0],
  ['a\nb\nc\nd\n\ne', 'a\nb\nc', 3, 2],
])('a limit of 3 lines on %j', (text, list, lines, unchecked) => {
  expect(cut(text, 3)).toEqual({ list, lines, unchecked })
})
