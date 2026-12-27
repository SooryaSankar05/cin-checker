import { useState } from 'react'
import { checkList } from './rules/checkList.ts'

// A bare page to try the rules. Part 2 replaces it.
export default function App() {
  const [text, setText] = useState('')
  return (
    <main className="p-8 text-[#192839]">
      <h1 className="text-3xl font-semibold">Read any CIN or LLPIN</h1>
      <label htmlFor="numbers" className="mt-4 block">
        Your numbers, one per line
      </label>
      <textarea
        id="numbers"
        rows={12}
        spellCheck={false}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-2 w-full max-w-2xl border p-2 font-mono"
      />
      <ul className="mt-4 space-y-2">
        {checkList(text).map((r) => (
          <li key={r.line} className="break-words">
            Line {r.line}: <span className="font-mono">{r.number}</span>.{' '}
            <strong>{r.valid ? 'Valid' : 'Not valid'}.</strong>{' '}
            {r.valid ? [r.kind, r.listing, r.type, r.state, r.year].filter(Boolean).join(', ') : r.errors.join(' ')}
            {r.repeats && ` Same as line ${r.repeats}.`}
          </li>
        ))}
      </ul>
    </main>
  )
}
