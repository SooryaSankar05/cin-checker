import { useEffect, useState } from 'react'

export function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState('Copy result')

  useEffect(() => {
    if (label === 'Copy result') return
    const timer = setTimeout(() => setLabel('Copy result'), 3000)
    return () => clearTimeout(timer)
  }, [label])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setLabel('Copied')
    } catch {
      setLabel('Your browser blocked copying')
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 rounded-lg border border-panel-control px-4 text-[15px] font-medium"
    >
      <span aria-live="polite">{label}</span>
    </button>
  )
}
