import { test, expect } from '@playwright/test';
import { execSync } from 'node:child_process';
import { THEMES } from '../src/config.ts';

// Every test starts from the same seeded data.
test.beforeEach(() => { execSync('node server/seed.ts', { env: { ...process.env, DB_FILE: 'test.db' } }); });

test('seeded items are listed', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('First sample item')).toBeVisible();
});

if (THEMES.length > 1) test('theme switch persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
