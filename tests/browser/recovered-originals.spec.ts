import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const references: {component: string}[] = JSON.parse(readFileSync('docs/reference-catalog.json', 'utf8'));

test('handoff preserves the original board, restores context, and assigns a task', async ({ page }) => {
  await page.goto('/#AgentHandoff');
  const board = page.locator('.ui-ahc');
  await expect(board.locator('.ui-ahc__agent')).toHaveCount(3);
  await expect(board.locator('.ui-ahc__col')).toHaveCount(2);
  await expect(board.locator('.ui-ahc__line')).toHaveCount(4);
  const card = board.locator('.ui-ahc__card').filter({ hasText: 'Reply to churned team' });
  await card.locator('.ui-ahc__card-main').click();
  await card.getByRole('button', { name: '3 user quotes', exact: true }).click();
  await card.getByRole('button', { name: 'Add back' }).click();
  await expect(card.getByRole('button', { name: '3 user quotes', exact: true })).not.toHaveAttribute('data-lost');
  await card.locator('.ui-ahc__card-main').press('Shift+Enter');
  await board.getByRole('button', { name: 'Give the task to Reviewer', exact: true }).click();
  await expect(board.locator('.ui-ahc__agent').last()).toHaveAttribute('data-status', 'working');
  await expect(card.getByText('With Reviewer')).toBeVisible();
});

test('activity log preserves branching rails and controlled decisions', async ({ page }) => {
  await page.goto('/#AgentActivityLog');
  const log = page.locator('.ui-aalc');
  await expect(log.locator('.ui-aalc__entry')).toHaveCount(8);
  await expect(log.locator('.ui-aalc__wire').first()).toBeAttached();
  await log.getByRole('button', { name: 'Approve', exact: true }).click();
  await expect(log.getByText('You approved')).toBeVisible();
  await expect(log.getByRole('button', { name: 'Approve', exact: true })).toHaveCount(0);
});

test('all restored original references mount without runtime errors', async ({ page }) => {
  test.skip(!references.length, 'Every original reference has a library API.');
  test.setTimeout(240_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#' + references[0].component);
  await expect(page.getByText('Original demo · API pending')).toBeVisible();
  for (const entry of references) {
    await page.evaluate(name => { location.hash = name; }, entry.component);
    const preview = page.locator(`[data-example="${entry.component}"]`);
    await expect(preview).toBeVisible();
    await expect(preview.getByText('Loading example…')).toHaveCount(0);
    await expect(preview).not.toContainText('This example could not render:');
    await expect(preview.locator(':scope > *').first()).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('cancelled pointer drags never assign a task', async ({ page }) => {
  await page.goto('/#AgentHandoff');
  const board = page.locator('.ui-ahc');
  const task = board.locator('.ui-ahc__card-main').filter({ hasText: 'Reply to churned team' });
  const reviewer = board.locator('.ui-ahc__agent').last();
  const start = (await task.boundingBox())!;
  const target = (await reviewer.boundingBox())!;
  await page.mouse.move(start.x + 30, start.y + 20);
  await page.mouse.down();
  await page.mouse.move(target.x + 30, target.y + 20, { steps: 5 });
  await expect(board.locator('.ui-ahc__ghost')).toBeVisible();
  await page.evaluate(({x,y}) => document.dispatchEvent(new PointerEvent('pointercancel', {clientX:x+30,clientY:y+20})), target);
  await page.mouse.up();
  await expect(board.locator('.ui-ahc__ghost')).toHaveCount(0);
  await expect(reviewer).toHaveAttribute('data-status', 'idle');
});

test('restored components fit mobile with reduced motion', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const name of ['AgentHandoff','AgentActivityLog']) {
    await page.goto(`/#${name}`);
    const preview = page.locator(`[data-example="${name}"]`);
    await expect(preview.locator(':scope > div')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const animated = preview.locator('.ui-ahc__spin,.ui-aalc__mark > i').first();
    await expect(animated).toHaveCSS('animation-name','none');
  }
});
