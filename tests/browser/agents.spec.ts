import { test, expect } from '@playwright/test';

test('approval needs acknowledgement, is single-submit, and resets safely for a new request', async ({ page }) => {
  await page.goto('/agents-test.html');
  const request = page.getByRole('region', { name: 'Publish notes' });
  await expect(request.getByRole('button', { name: 'Approve once' })).toBeDisabled();
  await request.getByRole('checkbox').check();
  await request.getByRole('button', { name: 'Approve once' }).click();
  await expect(request.getByRole('alert')).toHaveText('Request rejected');
  await page.getByLabel('Fail requests').uncheck();
  await page.getByLabel('Delay requests').check();
  await request.getByRole('button', { name: 'Approve once' }).click();
  await expect(request.getByRole('button', { name: 'Deny' })).toBeDisabled();
  await page.getByRole('button', { name: 'New revision' }).click();
  await expect(request.getByRole('checkbox')).not.toBeChecked();
  await page.getByRole('button', { name: 'Resolve request' }).click();
  await expect(request.getByRole('status')).toHaveCount(0);
  await expect(request.getByRole('button', { name: 'Deny' })).toBeEnabled();
  await expect(page.getByLabel('Requests', { exact: true })).toHaveText('["approval-1:approve"]');
});

test('assumption corrections retain drafts on failure and update controlled data', async ({ page }) => {
  await page.goto('/agents-test.html');
  const review = page.getByRole('region', { name: 'Check my assumptions' });
  await review.getByRole('button', { name: 'Correct', exact: true }).click();
  const input = review.getByRole('textbox', { name: 'Correct Audience' });
  await expect(input).toBeFocused();
  await input.fill('First-time users');
  await review.getByRole('button', { name: 'Save correction' }).click();
  await expect(review.getByRole('alert')).toHaveText('Request rejected');
  await expect(input).toHaveValue('First-time users');
  await page.getByLabel('Fail requests').uncheck();
  await review.getByRole('button', { name: 'Save correction' }).click();
  await expect(review.getByText('corrected', { exact: true })).toBeVisible();
  await expect(review.getByText('First-time users', { exact: true })).toBeVisible();
  await expect(review.getByRole('button', { name: 'Correct', exact: true })).toBeFocused();
});

test('run controls distinguish request acceptance from a confirmed pause', async ({ page }) => {
  await page.goto('/agents-test.html');
  const run = page.getByRole('region', { name: 'Research session' });
  await run.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(run.getByRole('alert')).toHaveText('Request rejected');
  await page.getByLabel('Fail requests').uncheck();
  await run.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(run.getByText('running', { exact: true })).toBeVisible();
  await expect(run.getByText('Request sent.', { exact: false })).toBeVisible();
  await expect(run.getByRole('button', { name: 'Pause', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Confirm pause' }).click();
  await expect(run.getByText('paused', { exact: true })).toBeVisible();
  await expect(run.getByRole('button', { name: 'Resume' })).toBeEnabled();
  await expect(page.getByRole('region', { name: 'Read-only session' }).getByRole('button', { name: 'Stop' })).toBeDisabled();
});

test('handoff exposes shared context and waits for confirmation', async ({ page }) => {
  await page.goto('/agents-test.html');
  const handoff = page.getByRole('region', { name: 'Transfer research' });
  await handoff.getByText('Context to share', { exact: false }).click();
  await expect(handoff.getByText('A summary for first-time users.')).toBeVisible();
  await handoff.getByRole('button', { name: 'Transfer task' }).click();
  await expect(handoff.getByRole('alert')).toHaveText('Request rejected');
  await page.getByLabel('Fail requests').uncheck();
  await handoff.getByRole('button', { name: 'Keep here' }).click();
  await expect(handoff.getByRole('status')).toContainText('Waiting for confirmation');
  await expect(page.getByLabel('Requests', { exact: true })).toHaveText('["handoff-1:decline"]');
  await expect(page.getByRole('region', { name: 'Expired permission' }).getByRole('button')).toHaveCount(0);
});

test('all agent examples fit mobile and remain usable with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const name of ['ApprovalRequest', 'AssumptionReview', 'AgentRunControls', 'AgentTransferRequest']) {
    await page.goto(`/?agent=${name}#${name}`);
    await expect(page.locator(`[data-example="${name}"] .ui-agent`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
