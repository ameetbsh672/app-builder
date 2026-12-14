import { test, expect } from '@playwright/test';
import { SCREENS, THEMES, VIEWPORTS } from '../src/config.ts';

// SHOTS names the output folder, e.g. SHOTS=M1-TASK2. Add dialogs and empty states to EXTRA.
const dir = `screenshots/${process.env.SHOTS ?? 'latest'}`;
const EXTRA: { name: string; path: string; setup?: (page: import('@playwright/test').Page) => Promise<unknown> }[] = [
  { name: 'home-empty', path: '/', setup: p => p.route('**/api/items', r => r.fulfill({ json: [] })) },
];

for (const screen of [...SCREENS, ...EXTRA])
  for (const [viewport, size] of Object.entries(VIEWPORTS))
    for (const theme of THEMES)
      test(`${screen.name} ${viewport} ${theme}`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', m => m.type() === 'error' && errors.push(m.text()));
        await page.setViewportSize(size);
        await page.addInitScript(t => localStorage.setItem('theme', t), theme);
        await (screen as (typeof EXTRA)[number]).setup?.(page);
        await page.goto('shot' in screen && screen.shot ? screen.shot : screen.path);
        await page.waitForLoadState('networkidle');
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'horizontal overflow').toBeLessThanOrEqual(0);
        await page.screenshot({ path: `${dir}/${screen.name}-${viewport}-${theme}.png`, fullPage: true });
        expect(errors).toEqual([]);
      });
