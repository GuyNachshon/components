import { test, expect } from '@playwright/test';

test('uiKit cards switch text and buttons to light colors in dark mode', async ({ page }) => {
  await page.goto('/#ApprovalRequest');
  const card = page.locator('[data-example="ApprovalRequest"] .ui-agent').first();
  await expect(card.locator('h3').first()).toHaveCSS('color', 'rgba(0, 0, 0, 0.88)');
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await expect(card.locator('h3').first()).toHaveCSS('color', 'rgba(255, 255, 255, 0.9)');
  await expect(card).toHaveCSS('color', 'rgba(255, 255, 255, 0.62)');
  // Text set by the component's own rules, not only the shared kit
  for (const el of await card.locator('p, dt, span').all()) expect(await el.evaluate(e => getComputedStyle(e).color)).not.toMatch(/^rgba?\(0, 0, 0/);
  await card.screenshot({ path: '/private/tmp/claude-501/s/596754252231/scratchpad/uikit-dark.png' });
});
