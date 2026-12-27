import { useEffect, useMemo, useState } from 'react'
import { checkList, type Result } from './rules/checkList.ts'

export const LIMIT = 50_000
const DIRECT = 2_000

/** Keeps the first `limit` lines, and counts the numbers left out */
export function cut(text: string, limit = LIMIT) {
  let lines = 1
  let at = text.indexOf('\n')
  while (at !== -1 && lines < limit) {
    lines++
    at = text.indexOf('\n', at + 1)
  }
  if (at === -1) return { list: text, lines, unchecked: 0 }
  const rest = text.slice(at + 1).split('\n')
  return { list: text.slice(0, at), lines, unchecked: rest.filter((line) => line.trim()).length }
}

/** While a long list is being checked, `results` still holds the last answer. */
export function useCheckedList(text: string) {
  const { list, lines, unchecked } = useMemo(() => cut(text), [text])
  const long = lines > DIRECT
  const direct = useMemo(() => (long ? undefined : checkList(list)), [long, list])
  const [answer, setAnswer] = useState<{ list: string; results: Result[] }>()

  useEffect(() => {
    if (!long) return
    const worker = new Worker(new URL('./rules/worker.ts', import.meta.url), { type: 'module' })
    let current = true
    worker.onmessage = ({ data }: MessageEvent<Result[]>) => {
      if (current) setAnswer({ list, results: data })
    }
    // Slower, but better than no answer when a browser cannot start the worker
    worker.onerror = () => {
      if (current) setAnswer({ list, results: checkList(list) })
    }
    worker.postMessage(list)
    // The text has changed, so any answer still to come is out of date
    return () => {
      current = false
      worker.terminate()
    }
  }, [long, list])

  const ready = direct ?? (answer?.list === list ? answer.results : undefined)
  const [last, setLast] = useState<Result[]>([])
  if (ready && ready !== last) setLast(ready)

  return { results: ready ?? last, checking: ready ? 0 : lines, unchecked }
}
