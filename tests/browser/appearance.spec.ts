import { test, expect } from '@playwright/test';

test('rich artwork, minimal base, accent and motion are independently configurable', async ({ page }) => {
  await page.goto('/#AgentPlan');
  const preview = page.locator('[data-example="AgentPlan"]');
  const surface = preview.locator('[data-oz-appearance]');
  await expect(surface).toHaveAttribute('data-oz-appearance', 'rich');
  await expect(preview.locator('.oz-art')).toBeVisible();
  await page.getByLabel('Accent color').fill('#d47843');
  await expect(surface).toHaveCSS('--oz-accent', '#d47843');
  await page.getByRole('checkbox', { name: 'Motion', exact: true }).uncheck();
  await expect(surface).toHaveAttribute('data-oz-motion', 'off');
  await expect(preview.locator('.oz-art__node')).toHaveCSS('animation-name', 'none');
  await page.getByLabel('Visual style').selectOption('minimal');
  await expect(preview.locator('.oz-art')).toBeHidden();
  await preview.getByRole('button', { name: 'Start plan' }).click();
  await expect(preview.getByText('running', { exact: true }).first()).toBeVisible();
  await page.getByLabel('Visual style').selectOption('rich');
  await page.getByRole('checkbox', { name: 'Artwork', exact: true }).uncheck();
  await expect(preview.locator('.oz-art')).toHaveCount(0);
  const example = await page.locator('.usage pre').innerText();
  expect(example).not.toContain('usePreviewAppearance');
  expect(example).toContain('"motion": false');
  expect(example).toContain('"illustration": false');
});

test('original tokens work without changing the source and the orbit renders SVG marks', async ({ page }) => {
  await page.goto('/#Button');
  await page.getByText('Customize source variables', { exact: false }).click();
  await page.getByLabel('Design variable').selectOption('--oz-radius');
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
  await expect(preview.locator('svg')).toBeVisible();
  await expect(preview.locator('svg span')).toHaveCount(0);
  expect(await preview.locator('path[fill="#6774e8"]').count()).toBeGreaterThan(0);
});

test('all additions honor the system motion preference and fit mobile', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const name of ['AgentPlan','ApprovalRequest','AssumptionReview','AgentRunControls','AgentHandoff','AgentResult','FileUpload','PromptComposer','ActivityTimeline','SourceList','CommandMenu']) {
    await page.goto(`/?visual=${name}#${name}`);
    if(name==='CommandMenu') await page.getByRole('button',{name:'Open commands'}).click();
    const surface = page.locator('[data-oz-appearance=rich]').first();
    await expect(surface).toBeVisible();
    for (const node of await surface.locator('.oz-art__node').all()) await expect(node).toHaveCSS('animation-name','none');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
});
