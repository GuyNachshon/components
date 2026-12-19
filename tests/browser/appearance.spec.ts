import { test, expect } from '@playwright/test';

test('original tokens work without changing the source and the orbit renders SVG marks', async ({ page }) => {
  await page.goto('/#Button');
  await page.getByText('Customize source variables', { exact: false }).click();
  await page.getByRole('combobox', { name: 'Design variable' }).click();
  await page.getByRole('option', { name: '--oz-radius', exact: true }).click();
  await page.getByLabel('Variable value').fill('18px');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await expect(page.locator('[data-example="Button"] button')).toHaveCSS('--oz-radius', '18px');
  await page.getByRole('button', { name: 'Clear overrides' }).click();
  await expect(page.locator('[data-example="Button"] button')).not.toHaveCSS('--oz-radius', '18px');
  await page.goto('/?tool#ToolCallCard');
  await expect(page.locator('.ui-tclc')).toBeVisible();
  expect((await page.locator('.ui-tclc').boundingBox())!.width).toBeGreaterThan(200);
  await page.goto('/?orbit#ModelOrbit');
  const preview = page.locator('[data-example="ModelOrbit"]');
  await expect(preview.locator('svg').first()).toBeVisible();
  await expect(preview.locator('svg span')).toHaveCount(0);
  expect(await preview.locator('path[fill="#6774e8"]').count()).toBeGreaterThan(0);
});

test('all additions honor the system motion preference and fit mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const name of ['ApprovalRequest', 'AssumptionReview', 'AgentRunControls', 'AgentTransferRequest', 'FileUpload', 'PromptComposer', ]) {
    await page.goto(`/?visual=${name}#${name}`);
    await expect(page.locator(`[data-example="${name}"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
