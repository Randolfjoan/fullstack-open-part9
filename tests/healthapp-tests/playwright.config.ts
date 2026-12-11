import { defineConfig } from '@playwright/test';

// The official suite targets http://localhost:3000. The default below is the
// official one; the environment variable exists only so the suite can be run
// on a machine where port 3000 is already taken by another service (the
// verifier detects that case and reports it).
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: process.env.HEALTHAPP_BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',
  },
});
