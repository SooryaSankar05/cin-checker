import { ArrowDownToLine, Search } from 'lucide-react'
import type { Ref } from 'react'
import { downloadCsv } from '../csv.ts'
import { FILTERS, type Filter } from '../filter.ts'
import type { Result } from '../rules/checkList.ts'

interface Props {
  results: Result[]
  checking: boolean
  filter: Filter
  onFilter: (filter: Filter) => void
  query: string
  onQuery: (query: string) => void
  searchRef: Ref<HTMLInputElement>
}

export function Filters({ results, checking, filter, onFilter, query, onQuery, searchRef }: Props) {
  return (
    <div className="mb-3.5 flex flex-wrap gap-2.5">
      <div role="group" aria-label="Show" className="flex flex-wrap gap-1.5">
        {(Object.keys(FILTERS) as Filter[]).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => onFilter(name)}
            className={`min-h-11 rounded-lg border px-[11px] text-[15px] font-medium min-[821px]:px-3.5 ${
              name === filter ? 'border-main bg-selected' : 'border-control bg-card'
            }`}
          >
            {name} <span className="ml-1 font-normal text-quiet">{results.filter(FILTERS[name]).length.toLocaleString('en-IN')}</span>
          </button>
        ))}
      </div>
      <div className="relative min-w-0 basis-full min-[821px]:flex-1 min-[821px]:basis-40">
        <Search size={18} className="pointer-events-none absolute top-[13px] left-3.5 text-quiet" />
        <input
          ref={searchRef}
          type="search"
          aria-label="Search number, state or type"
          aria-keyshortcuts="/"
          placeholder="Search number, state or type"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          className="h-11 w-full rounded-lg border border-control bg-card pr-3 pl-10 text-base placeholder:text-quiet"
        />
        {!query && (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute top-[11px] right-3 grid size-[22px] place-items-center rounded border border-control bg-card font-sans text-xs text-quiet max-[820px]:hidden"
          >
            /
          </kbd>
        )}
      </div>
      <button
        type="button"
        // Not while a changed list is being checked, or the file would hold the old one
        disabled={checking}
        onClick={() => downloadCsv(results)}
        className="inline-flex disabled:cursor-default disabled:opacity-60 min-h-11 items-center gap-2 rounded-lg bg-main px-4 text-[15px] font-medium text-on-main"
      >
        <ArrowDownToLine size={18} />
        Download CSV
      </button>
    </div>
  )
}
