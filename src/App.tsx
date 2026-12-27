import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { Detail } from './components/Detail.tsx'
import { Header } from './components/Header.tsx'
import { PasteBox } from './components/PasteBox.tsx'
import { Results, summarise } from './components/Results.tsx'
import { checkList } from './rules/checkList.ts'

const [EXAMPLE] = checkList('L17110MH1973PLC019786')

const PHONE = '(width < 821px)'
const watchPhone = (update: () => void) => {
  const query = matchMedia(PHONE)
  query.addEventListener('change', update)
  return () => query.removeEventListener('change', update)
}

export default function App() {
  const [text, setText] = useState('')
  const [line, setLine] = useState<number>()
  const panel = useRef<HTMLElement>(null)
  const phone = useSyncExternalStore(watchPhone, () => matchMedia(PHONE).matches, () => false)
  const results = useMemo(() => checkList(text), [text])
  const selected = results.find((r) => r.line === line) ?? results[0]

  const select = (line: number) => {
    setLine(line)
    // Only moves the page when the panel is out of sight. On a phone the detail opens in the card instead.
    panel.current?.scrollIntoView({ block: 'nearest' })
  }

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
              <PasteBox text={text} onChange={setText} />
              {selected ? !phone && <Detail ref={panel} result={selected} /> : <Detail result={EXAMPLE} example />}
            </div>
          </div>
        </div>
        <p role="status" className="sr-only">
          {results.length > 0 && summarise(results)}
        </p>
        {selected && <Results results={results} selected={selected} onSelect={select} cards={phone} />}
      </main>
    </>
  )
}
