import { ArrowUpRight } from 'lucide-react'
import type { Ref } from 'react'
import type { Result } from '../rules/checkList.ts'
import { STATES, TYPES } from '../rules/codes.ts'
import { CopyButton } from './CopyButton.tsx'
import { shorten } from './shorten.ts'

interface Part {
  text: string
  meaning?: string
  name: string
  wrong: boolean
}

function readParts({ parts, bad }: Result): Part[] {
  if (!parts) return []
  if (parts.length === 2) {
    const [letters, digits] = parts
    return [
      { text: letters, meaning: 'First part', name: '3 letters', wrong: letters.length !== 3 },
      { text: digits, meaning: 'Second part', name: '4 digits', wrong: digits.length !== 4 },
    ]
  }
  const [listing, , state, , type] = parts
  const labels = [
    [listing === 'L' ? 'Listed' : 'Unlisted', 'Listing'],
    ['Main activity', 'Industry code'],
    [STATES[state], 'State'],
    ['Incorporated', 'Year'],
    [TYPES[type], 'Company type'],
    ['Its own number', 'Registration'],
  ]
  let from = 0
  return parts.map((text, i) => {
    const start = from
    from += text.length
    const wrong = !text || bad.some(([a, b]) => a < from && b > start)
    return { text, meaning: labels[i][0], name: labels[i][1]!, wrong }
  })
}

function sentence({ valid, errors, kind, listing, state, year, type }: Result): string {
  if (!valid) return errors.join(' ')
  if (kind === 'LLP') return 'An LLPIN does not contain a state, year or type. LLPs are not listed.'
  return `${listing === 'Listed' ? 'A listed' : 'An unlisted'} company in ${state}, incorporated in ${year}. Type: ${type}.`
}

function hint({ valid }: Result, example: boolean, marked: boolean): string {
  if (example) return 'Paste your own list to check it.'
  if (valid) return 'Registration not checked here.'
  return `Correct ${marked ? 'the marked part' : 'this line'} in your list. The result updates as you type.`
}

interface Props {
  result: Result
  example?: boolean
  inCard?: boolean
  onEdit?: (line: number) => void
  ref?: Ref<HTMLElement>
}

/** `inCard` is the phone version, which sits under a card that already shows the line and its result. */
export function Detail({ result, example = false, inCard = false, onEdit, ref }: Props) {
  const parts = readParts(result)
  const { valid, number, line } = result
  return (
    <section
      ref={ref}
      aria-label={example ? 'Example number explained' : `Line ${line} explained`}
      className={`min-w-0 scroll-my-5 bg-panel text-white ${inCard ? 'rounded-xl p-[18px]' : 'rounded-2xl p-[18px] min-[821px]:p-[26px]'}`}
    >
      {!inCard && (
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <h2 className="font-semibold">{example ? 'What a CIN tells you' : `Line ${line}`}</h2>
          <p className={`text-[15px] ${example ? 'text-panel-quiet' : valid ? 'text-panel-valid' : 'text-panel-wrong'}`}>
            {example ? 'Example' : valid ? 'Valid' : 'Not valid'}
          </p>
        </div>
      )}

      {parts.length ? (
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-5 min-[821px]:flex min-[821px]:flex-wrap">
          {parts.map(({ text, meaning, name, wrong }, i) => (
            <li key={name} className={`min-w-0 ${parts.length === 6 ? 'min-[821px]:flex-auto' : 'min-[821px]:w-40'}`}>
              <span
                className={`block font-mono text-[22px]/[1.4] min-[821px]:text-[30px]/[1.4] ${wrong ? 'text-panel-wrong' : ''}`}
              >
                {shorten(text, 8) || '–'}
              </span>
              <span
                className={`mt-1 mb-3 block h-[3px] rounded-full ${
                  wrong ? 'bg-panel-wrong' : i % 2 ? 'bg-bar-grey' : 'bg-bar-pink'
                }`}
              />
              <span className={`block text-[15px] font-medium ${wrong ? 'text-panel-wrong' : ''}`}>
                {wrong ? 'Check this' : meaning}
              </span>
              <span className="block text-sm text-panel-quiet">{name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-mono text-xl wrap-anywhere">{shorten(number, 60)}</p>
      )}

      <p className={`mt-6 wrap-anywhere ${inCard ? 'text-base' : 'text-[17px]'}`}>{sentence(result)}</p>
      <p className="mt-2 text-sm text-panel-quiet">
        {hint(result, example, parts.some((part) => part.wrong))}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {valid && (
          <a
            href={`https://www.filesure.in/company/x/${number}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-[15px] font-medium text-panel-ink"
          >
            See record on FileSure
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight size={16} />
          </a>
        )}
        {!valid && onEdit && (
          <button
            type="button"
            onClick={() => onEdit(line)}
            className="min-h-11 rounded-lg bg-white px-4 text-[15px] font-medium text-panel-ink"
          >
            Edit line {line}
          </button>
        )}
        <CopyButton key={`${line} ${number}`} text={`${number}: ${valid ? 'Valid' : 'Not valid'}. ${sentence(result)}`} />
      </div>
    </section>
  )
}
