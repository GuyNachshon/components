import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/browser',
  // ponytail: lazy examples compile on first visit; under a parallel full run the dev server needs longer than the 5s default.
  expect: { timeout: 10_000 },
  use: { baseURL: 'http://127.0.0.1:4173', browserName: 'chromium', launchOptions: process.env.CI ? {} : { channel: 'chrome' } },
  webServer: { command: 'npm run dev -- --port 4173 --strictPort', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI },
});
