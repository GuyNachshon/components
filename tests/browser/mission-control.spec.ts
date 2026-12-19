import { test, expect, type Page } from '@playwright/test';

// Counts animation frames during the connector re-measure that follows a filter change (narrow layout only).
async function framesAfterFilter(page: Page, motion: boolean) {
  await page.setViewportSize({ width: 700, height: 900 });
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame.bind(window);
    (window as any).__frames = 0;
    window.requestAnimationFrame = cb => { (window as any).__frames++; return raf(cb); };
  });
  await page.goto('/#MissionControl');
  const preview = page.locator('[data-example="MissionControl"]');
  await expect(preview.getByText('Support triage').first()).toBeVisible();
  if (!motion) await preview.getByLabel('Motion', { exact: true }).uncheck();
  await page.waitForTimeout(700);
  await page.evaluate(() => { (window as any).__frames = 0; });
  await preview.getByRole('button', { name: /Failed/ }).first().click();
  await page.waitForTimeout(700);
  return page.evaluate(() => (window as any).__frames as number);
}

test('motion on follows connectors for a few hundred ms after a filter change', async ({ page }) => {
  expect(await framesAfterFilter(page, true)).toBeGreaterThan(10);
});

test('motion off does not run the connector frame loop', async ({ page }) => {
  expect(await framesAfterFilter(page, false)).toBeLessThan(5);
});
