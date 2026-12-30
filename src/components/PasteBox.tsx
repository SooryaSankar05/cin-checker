import type { Ref } from 'react'

const EXAMPLE = `L17110MH1973PLC019786
U62013MH2023PTC411571
aaw4761
U46909TS2025PTC194581
L85110KA1981PLC01311
U72900XX2010PTC086596
AAA-123
U62013MH2023PTC411571
27AAPFU0939F1ZV`

interface Props {
  text: string
  onChange: (text: string) => void
  ref?: Ref<HTMLTextAreaElement>
}

export function PasteBox({ text, onChange, ref }: Props) {
  return (
    <div className="rounded-2xl border border-line bg-card p-[18px] shadow-[0_4px_16px_rgb(25_40_57/0.06)]">
      <label htmlFor="numbers" className="block text-[15px] font-semibold">
        Your numbers, one per line
      </label>
      <textarea
        ref={ref}
        id="numbers"
        aria-describedby="privacy"
        autoCapitalize="off"
        autoComplete="off"
        spellCheck={false}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2.5 block scroll-mt-12 h-45 min-h-28 w-full resize-y rounded-lg border border-control bg-page px-3.5 py-3 font-mono text-base/[1.6]"
      />
      {/* One button for both jobs, so keyboard focus is not lost when it changes */}
      <button
        type="button"
        onClick={() => onChange(text ? '' : EXAMPLE)}
        className={`mt-3 min-h-11 rounded-lg border px-4 text-[15px] font-medium ${
          text ? 'border-control bg-card' : 'border-main bg-main text-on-main'
        }`}
      >
        {text ? 'Clear list' : 'Try an example'}
      </button>
      <p id="privacy" className="mt-3 text-sm text-quiet">
        Your list stays in this browser. Nothing is uploaded.
      </p>
    </div>
  )
}
