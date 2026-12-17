import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries:  2,

  workers: process.env.CI ? 3 : undefined,

  reporter: 'html',

  // Increase overall test timeout
  timeout: 60 * 1000,

  use: {
    trace: 'on-first-retry',

    baseURL: 'https://www.saucedemo.com/',


    // Increase page navigation timeout
    navigationTimeout: 60 * 1000,

    // Optional: useful while debugging
    headless: false,
  },

  projects: [
    // 1. Authentication setup
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // 2. Chromium tests
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});