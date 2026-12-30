import { Check, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { LIMIT } from '../useCheckedList.ts'
import type { Result } from '../rules/checkList.ts'
import { Detail } from './Detail.tsx'
import { shorten } from './shorten.ts'

const MAX_NUMBER = 40

export const checkingMessage = (lines: number) => `Checking ${lines.toLocaleString('en-IN')} lines…`

export function summarise(results: Result[]): string {
  const total = results.length.toLocaleString('en-IN')
  const wrong = results.filter((r) => !r.valid).length
  if (wrong) return `${wrong.toLocaleString('en-IN')} of ${total} ${wrong === 1 ? 'needs' : 'need'} fixing`
  return results.length === 1 ? 'This number looks right' : `All ${total} look right`
}

/** The number, with its bad characters highlighted */
function MarkedNumber({ number, bad }: Result) {
  const shown = shorten(number, MAX_NUMBER)
  const pieces: ReactNode[] = []
  let at = 0
  for (const [from, to] of bad) {
    if (from >= shown.length) break
    pieces.push(
      shown.slice(at, from),
      <mark key={from} className="bg-wrong-bg text-wrong underline underline-offset-4">
        {shown.slice(from, to)}
      </mark>,
    )
    at = to
  }
  return (
    <>
      {pieces}
      {shown.slice(at)}
    </>
  )
}

function Badge({ valid }: { valid: boolean }) {
  const Icon = valid ? Check : X
  return (
    <span
      className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-medium whitespace-nowrap min-[821px]:text-[15px] ${
        valid ? 'bg-valid-bg text-valid' : 'bg-wrong-bg text-wrong'
      }`}
    >
      <Icon size={14} />
      {valid ? 'Valid' : 'Not valid'}
    </span>
  )
}

interface ListProps {
  results: Result[]
  selected: Result
  onSelect: (line: number) => void
  onEdit: (line: number) => void
}

interface Props extends Omit<ListProps, 'results'> {
  all: Result[]
  /** How many lines are being checked, or 0 */
  checking: number
  /** How many numbers are over the limit */
  unchecked: number
  /** The part of the list that the filter and search leave */
  matching: Result[]
  limit: number
  onMore: () => void
  onShowAll: () => void
  cards: boolean
  /** The filters, between the summary and the list */
  children?: ReactNode
}

const BUTTON = 'min-h-11 rounded-lg border border-control bg-card px-4 text-[15px] font-medium'

export function Results({ all, checking, unchecked, matching, limit, onMore, onShowAll, selected, onSelect, onEdit, cards, children }: Props) {
  const shown = matching.slice(0, limit)
  const List = cards ? Cards : Table
  return (
    <section aria-labelledby="summary" className="mx-auto max-w-[1320px] px-5 py-9 min-[821px]:px-10">
      <div className="mb-3.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
        <h2 id="summary" className="text-2xl font-semibold tracking-tight">
          {checking ? checkingMessage(checking) : summarise(all)}
        </h2>
        <p className="text-[15px] text-quiet">This checks how each number is written, not whether the company is active.</p>
      </div>
      {unchecked > 0 && (
        <p role="alert" className="mb-3.5 rounded-lg bg-wrong-bg px-4 py-3 text-[15px] text-wrong">
          The limit is {LIMIT.toLocaleString('en-IN')} lines. {unchecked.toLocaleString('en-IN')} more{' '}
          {unchecked === 1 ? 'line was' : 'lines were'} not checked.
        </p>
      )}
      {children}
      {shown.length ? (
        <List results={shown} selected={selected} onSelect={onSelect} onEdit={onEdit} />
      ) : (
        <div className="rounded-2xl border border-line bg-card px-5 py-10 text-center">
          <p className="mb-4 font-medium">No numbers match</p>
          <button type="button" onClick={onShowAll} className={BUTTON}>
            Show all numbers
          </button>
        </div>
      )}
      {matching.length > shown.length && (
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button type="button" onClick={onMore} className={BUTTON}>
            Show more
          </button>
          <p className="text-sm text-quiet">
            Showing {shown.length.toLocaleString('en-IN')} of {matching.length.toLocaleString('en-IN')}
          </p>
        </div>
      )}
    </section>
  )
}

const COLUMNS = [
  ['Line', 'min-[961px]:w-[69px] pl-[18px]'],
  ['Number', 'min-[961px]:w-[242px]'],
  ['Result', 'min-[961px]:w-[126px]'],
  ['Kind', 'min-[961px]:w-[98px]'],
  ['Listed', 'min-[961px]:w-[94px]'],
  ['Company type', 'min-[961px]:w-[278px]'],
  ['State', 'min-[961px]:w-[226px]'],
  ['Year', 'pr-[18px]'],
]

function Table({ results, selected, onSelect }: ListProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      <table className="w-full text-left text-sm min-[961px]:text-[15px]">
        <thead className="bg-band text-sm text-quiet">
          <tr>
            {COLUMNS.map(([name, width]) => (
              <th key={name} scope="col" className={`h-11 pr-2 min-[961px]:pr-3 font-normal ${width}`}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.map((result) => {
            const { line, valid, errors, kind, listing, type, state, year, repeats } = result
            const isSelected = line === selected.line
            return (
              // The button in the row gives keyboard and screen reader users the same action
              <tr
                key={line}
                onClick={() => onSelect(line)}
                className={`cursor-pointer border-t align-top border-line transition-colors duration-150 motion-reduce:transition-none ${
                  isSelected ? 'bg-selected' : 'hover:bg-band'
                }`}
              >
                <td className="py-[15px] pl-[18px] text-quiet">{line}</td>
                <td className="pr-2 min-[961px]:pr-3">
                  <button
                    id={`row-${line}`}
                    type="button"
                    aria-pressed={isSelected}
                    className="min-w-[21.2ch] py-[14.5px] text-left font-mono text-sm/6 font-medium wrap-anywhere select-text min-[961px]:text-base/6"
                  >
                    <MarkedNumber {...result} />
                  </button>
                  {repeats && <p className="-mt-2 pb-3.5 text-sm text-quiet">Same as line {repeats}</p>}
                </td>
                <td className="py-[12.5px] pr-2 min-[961px]:pr-3">
                  <Badge valid={valid} />
                </td>
                {valid ? (
                  <>
                    <td className="py-[15px] pr-2 min-[961px]:pr-3">{kind}</td>
                    <td className="py-[15px] pr-2 min-[961px]:pr-3">{listing ?? 'No'}</td>
                    <td className="py-[15px] pr-2 min-[961px]:pr-3">{type ?? 'Not in an LLPIN'}</td>
                    <td className="py-[15px] pr-2 min-[961px]:pr-3">{state ?? 'Not in an LLPIN'}</td>
                    <td className="py-[15px] pr-[18px]">{year ?? '–'}</td>
                  </>
                ) : (
                  <td colSpan={5} className="py-[15px] pr-[18px] wrap-anywhere">
                    {errors.join(' ')}
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Cards({ results, selected, onSelect, onEdit }: ListProps) {
  return (
    <ul className="@container [overflow-anchor:none] overflow-hidden rounded-2xl border border-line bg-card">
      {results.map((result) => {
        const { line, valid, errors, kind, listing, type, state, year, repeats } = result
        const isSelected = line === selected.line
        const facts = kind === 'LLP' ? 'LLP' : [`${listing} company`, type, state, year].join(' · ')
        return (
          <li
            key={line}
            className={`border-line transition-colors duration-150 not-first:border-t motion-reduce:transition-none ${
              isSelected ? 'bg-selected' : ''
            }`}
          >
            <button
              id={`row-${line}`}
              type="button"
              aria-expanded={isSelected}
              onClick={() => onSelect(line)}
              className="block w-full px-[18px] py-3.5 text-left -outline-offset-2"
            >
              <span className="sr-only">Line {line}: </span>
              <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                {/* Shrinks a little so that a CIN and its result share one line from 360px wide */}
                <span className="font-mono text-[clamp(13px,8cqw-12px,16px)] font-medium wrap-anywhere">
                  <MarkedNumber {...result} />
                </span>
                <Badge valid={valid} />
              </span>
              <span className="mt-1 block text-[15px]/[1.5] wrap-anywhere">{valid ? facts : errors.join(' ')}</span>
              {repeats && <span className="block text-right text-sm text-quiet">Same as line {repeats}</span>}
            </button>
            {isSelected && (
              <div className="px-[18px] pb-3.5">
                <Detail result={result} inCard onEdit={onEdit} />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
