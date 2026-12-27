import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { Detail } from './components/Detail.tsx'
import { Filters } from './components/Filters.tsx'
import { Header } from './components/Header.tsx'
import { PasteBox } from './components/PasteBox.tsx'
import { checkingMessage, Results, summarise } from './components/Results.tsx'
import { search, type Filter } from './filter.ts'
import { checkList } from './rules/checkList.ts'
import { useCheckedList } from './useCheckedList.ts'

const [EXAMPLE] = checkList('L17110MH1973PLC019786')
const PAGE = 50

const PHONE = '(width < 821px)'
const watchPhone = (update: () => void) => {
  const query = matchMedia(PHONE)
  query.addEventListener('change', update)
  return () => query.removeEventListener('change', update)
}

export default function App() {
  const [text, setText] = useState('')
  const [line, setLine] = useState<number>()
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const panel = useRef<HTMLElement>(null)
  const searchBox = useRef<HTMLInputElement>(null)
  const phone = useSyncExternalStore(watchPhone, () => matchMedia(PHONE).matches, () => false)
  const { results, checking, unchecked } = useCheckedList(text)
  const matching = useMemo(() => search(results, filter, query), [results, filter, query])
  const isSelected = (r: { line: number }) => r.line === line
  const selected = matching.find(isSelected) ?? matching[0] ?? results.find(isSelected) ?? results[0]

  const narrow = (newFilter: Filter, newQuery: string) => {
    setFilter(newFilter)
    setQuery(newQuery)
    setLimit(PAGE)
  }

  const changeText = (newText: string) => {
    setText(newText)
    if (newText.trim()) return
    setLine(undefined)
    narrow('All', '')
  }

  const select = (line: number) => {
    const top = () => document.getElementById(`row-${line}`)!.getBoundingClientRect().top
    const before = top()
    flushSync(() => setLine(line))
    // On a phone, keeps the tapped card in place when the detail above it closes
    if (phone) window.scrollBy(0, top() - before)
    // On a laptop, only moves the page when the panel is out of sight
    else panel.current?.scrollIntoView({ block: 'nearest' })
  }

  /** Selects a row from the keyboard and moves the focus there. `show` makes the row visible first if needed. */
  const goTo = (line: number, show?: () => void) => {
    flushSync(() => {
      show?.()
      setLine(line)
    })
    document.getElementById(`row-${line}`)?.focus()
  }

  const goToFirstProblem = () => {
    const problem = results.find((r) => !r.valid)
    if (!problem) return
    const shown = matching.slice(0, limit).includes(problem)
    goTo(problem.line, shown ? undefined : () => narrow('Not valid', ''))
  }

  const moveRow = (step: 1 | -1, fromSearch: boolean) => {
    const index = matching.indexOf(selected) + (fromSearch ? 0 : step)
    const next = matching[index]
    if (next) goTo(next.line, index < limit ? undefined : () => setLimit(limit + PAGE))
  }

  // Runs after every render, so the shortcuts always see the current list
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (e.isComposing || !results.length || target.closest('dialog')) return
      const inSearch = target === searchBox.current
      const typing = target.matches('textarea, input')
      const plainKey = !e.ctrlKey && !e.metaKey && !e.altKey

      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) goToFirstProblem()
      else if (e.key === '/' && plainKey && !typing) searchBox.current?.focus()
      else if (e.key === 'ArrowDown' && plainKey && !e.shiftKey && (!typing || inSearch)) moveRow(1, inSearch)
      else if (e.key === 'ArrowUp' && plainKey && !e.shiftKey && !typing) moveRow(-1, false)
      else if (e.key === 'Escape' && query) narrow(filter, '')
      else return
      e.preventDefault()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  })

  const narrowed = filter !== 'All' || query.trim() !== ''

  return (
    <>
      <Header />
      <main>
        <div className="relative isolate border-b border-line bg-band">
          <div aria-hidden="true" className="plus-grid absolute inset-0 -z-10 max-[820px]:hidden" />
          <div className="mx-auto max-w-[1320px] px-5 pt-9 pb-10 min-[821px]:px-10">
            <h1 className="text-[32px]/[1.1] font-semibold tracking-[-0.03em] min-[821px]:text-[44px]/[1.1]">
              Read any CIN or LLPIN
            </h1>
            <p className="mt-3 max-w-[680px] text-lg/[1.5] text-quiet">
              Paste a list of company and LLP numbers. See what each one means, and exactly what is wrong with the rest.
            </p>
            <div className="mt-6 grid gap-5 min-[961px]:grid-cols-[minmax(0,380fr)_minmax(0,800fr)]">
              <PasteBox text={text} onChange={changeText} />
              {selected ? !phone && <Detail ref={panel} result={selected} /> : <Detail result={EXAMPLE} example />}
            </div>
          </div>
        </div>
        <p role="status" className="sr-only">
          {checking ? checkingMessage(checking) : results.length > 0 && summarise(results)}
          {!checking && narrowed && `. ${matching.length.toLocaleString('en-IN')} shown`}
        </p>
        {!selected && checking > 0 && (
          <p className="mx-auto max-w-[1320px] px-5 py-9 text-2xl font-semibold tracking-tight min-[821px]:px-10">
            {checkingMessage(checking)}
          </p>
        )}
        {selected && (
          <Results
            checking={checking}
            unchecked={unchecked}
            all={results}
            matching={matching}
            limit={limit}
            onMore={() => setLimit(limit + PAGE)}
            onShowAll={() => {
              narrow('All', '')
              searchBox.current?.focus()
            }}
            selected={selected}
            onSelect={select}
            cards={phone}
          >
            <Filters
              checking={checking > 0}
              results={results}
              filter={filter}
              onFilter={(name) => narrow(name, query)}
              query={query}
              onQuery={(words) => narrow(filter, words)}
              searchRef={searchBox}
            />
          </Results>
        )}
      </main>
    </>
  )
}
