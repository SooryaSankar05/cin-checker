/** Keeps a very long line from filling the screen */
export const shorten = (text: string, max: number) => (text.length > max ? `${text.slice(0, max)}…` : text)
