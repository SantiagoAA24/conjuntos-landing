import { defineConfig, devices } from '@playwright/test'

const port = 4174
const basePath = '/propizona-landing'
const origin = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: 'e2e',
  testMatch: 'base-path.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: origin,
    trace: 'on-first-retry',
  },
  webServer: {
    command: [
      `VITE_BASE_PATH=${basePath}/`,
      'VITE_SITE_URL=https://example.github.io/propizona-landing',
      'VITE_API_URL=http://localhost:8000',
      'npm run build',
      `&& npx vite preview --host 127.0.0.1 --port ${port}`,
    ].join(' '),
    url: `${origin}${basePath}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
