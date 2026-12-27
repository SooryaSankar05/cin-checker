import { Keyboard } from 'lucide-react'
import { useRef } from 'react'

const SHORTCUTS = [
  ['/', 'Go to search'],
  ['↑ ↓', 'Move between rows'],
  ['Ctrl + Enter', 'Go to the first problem (⌘ + Enter on a Mac)'],
  ['Esc', 'Clear the search'],
]

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-15 max-w-[1320px] items-center justify-between px-5 min-[821px]:px-10">
        <span className="text-lg font-semibold text-main">FileSure</span>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-[15px] font-medium max-[820px]:hidden"
        >
          <Keyboard size={18} />
          Shortcuts
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="shortcuts"
        className="m-auto w-[min(440px,calc(100%-40px))] rounded-2xl border border-line bg-card p-6 text-ink backdrop:bg-black/40"
      >
        <h2 id="shortcuts" className="text-lg font-semibold">
          Keyboard shortcuts
        </h2>
        <dl className="mt-4 grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-3 text-[15px]">
          {SHORTCUTS.map(([key, action]) => (
            <div key={key} className="contents">
              <dt>
                <kbd className="rounded border border-control px-2 py-0.5 font-sans text-sm whitespace-nowrap">{key}</kbd>
              </dt>
              <dd>{action}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="mt-6 min-h-11 rounded-lg border border-control px-4 text-[15px] font-medium"
        >
          Close
        </button>
      </dialog>
    </header>
  )
}
