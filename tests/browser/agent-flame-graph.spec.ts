import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';

test('flame graph metrics, search, zoom and retry use consumer state', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 1500, height: 1000 });
  await page.goto('/#AgentFlameGraph');
  const graph = page.locator('.ui-afgc');
  await expect(graph.getByRole('treeitem')).toHaveCount(9);
  await graph.getByRole('radio', { name: 'Tokens', exact: true }).click();
  await expect(graph.getByRole('radio', { name: 'Tokens', exact: true })).toBeChecked();
  await graph.getByRole('radio', { name: 'Time', exact: true }).click();
  await graph.getByRole('searchbox', { name: 'Search blocks' }).fill('Read sources');
  await expect(graph.locator('[data-match]')).toHaveCount(1);
  await graph.getByRole('searchbox', { name: 'Search blocks' }).fill('');
  await graph.getByRole('treeitem', { name: /^Researcher, Agent/ }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Viewing Researcher' })).toBeVisible();
  await graph.getByRole('navigation', { name: 'Zoom path' }).getByRole('button', { name: 'Run', exact: true }).click();
  await graph.getByRole('treeitem', { name: /^Run tests, Tool call/ }).hover();
  await graph.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Retry requested: Run tests' })).toBeVisible();
  await page.getByRole('button', { name: 'Reset view', exact: true }).click();
  await expect(graph.getByRole('treeitem', { name: /^Run tests, Tool call, failed/ })).toBeVisible();
  await expect.poll(() => graph.evaluate(el => el.getAnimations({ subtree: true }).filter(a => Number.isFinite(a.effect?.getComputedTiming().iterations) && a.playState === 'running').length)).toBe(0);
  mkdirSync('artifacts/component-review', { recursive: true });
  await graph.screenshot({ path: 'artifacts/component-review/AgentFlameGraph.png', animations: 'disabled' });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(graph).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await graph.screenshot({ path: 'artifacts/component-review/AgentFlameGraph-mobile.png', animations: 'disabled' });
  expect(errors).toEqual([]);
});

test('original flame graph remains the visual comparison baseline', async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 1000 });
  await page.route('**/examples/AgentFlameGraph.tsx*', route => route.request().url().includes('raw') ? route.continue() : route.fulfill({ contentType: 'application/javascript', body: "import Original from '/originals/AgentFlameGraph.jsx';export default Original;" }));
  await page.goto('/#AgentFlameGraph');
  const graph = page.locator('.ui-afgc');
  await expect(graph.getByRole('treeitem').first()).toBeVisible();
  mkdirSync('artifacts/component-review', { recursive: true });
  await graph.screenshot({ path: 'artifacts/component-review/AgentFlameGraph-original.png', animations: 'disabled' });
});
