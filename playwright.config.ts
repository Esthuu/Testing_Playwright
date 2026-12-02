import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

/* Loads the base url and other values from the env folder */
dotenv.config({ path: path.resolve(process.cwd(), 'env', '.env') });

export default defineConfig({
  testDir: './tests',
  timeout: 90 * 1000,
  expect: { timeout: 10 * 1000 },
  /* The flow depends on the previous step, so tests run one after another */
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL,
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});