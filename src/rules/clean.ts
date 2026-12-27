/** Reduces one pasted line to capital letters and digits, without its list number or label. */
export function clean(pasted: string): string {
  return (
    pasted
      .toUpperCase()
      // "1." or "(1)", only when something follows it
      .replace(/^\W*\d{1,6}[.)](?=.*[A-Z0-9])/, '')
      // "CIN:" or "LLPIN ", but CIN-1234 is itself a possible LLPIN
      .replace(/^\W*(?:CIN|LLPIN)(?:\s*:|(?!\W*\d{4}\W*$)\W)/, '')
      // Letters and digits of other scripts stay, so they fail the check instead of vanishing
      .replace(/[^\p{L}\p{N}]/gu, '')
  )
}
