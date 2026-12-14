import { defineConfig } from '@playwright/test';
const PORT = Number(process.env.PORT ?? 3100);
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: `http://localhost:${PORT}` },
  // Screenshots run first, against the untouched seed; tests that change data run after, one at a time.
  projects: [
    { name: 'screens', testMatch: 'screens.spec.ts' },
    { name: 'e2e', testIgnore: 'screens.spec.ts', dependencies: ['screens'], workers: 1 },
  ],
  workers: process.env.CI ? 1 : 4,
  webServer: {
    command: 'node server/seed.ts && node server/index.ts',
    url: `http://localhost:${PORT}`,
    env: { DB_FILE: 'test.db', PORT: String(PORT) },
  },
});
