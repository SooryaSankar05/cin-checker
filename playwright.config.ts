import { defineConfig, devices } from '@playwright/test'

// Tests the production build, or a site that is already online: LIVE_URL=https://... npm run test:page
const live = process.env.LIVE_URL

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  forbidOnly: true,
  fullyParallel: true,
  // Playwright's own browser takes many seconds to lay out a very long list. Real Chrome and Edge do not.
  use: { baseURL: live ?? 'http://localhost:4173', channel: 'chrome' },
  webServer: live
    ? undefined
    : { command: 'npm run build && npm run preview -- --port 4173 --strictPort', url: 'http://localhost:4173' },
  projects: [
    { name: 'laptop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
    { name: 'phone', use: devices['Pixel 7'] },
  ],
})
