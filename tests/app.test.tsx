import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from '../src/App'

test('the start page shows its heading', () => {
  expect(renderToStaticMarkup(<App />)).toContain('Read any CIN or LLPIN')
})
