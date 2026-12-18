import { test, expect } from '@playwright/test';

test('command menu filters, skips disabled items, restores focus and retains failures', async ({ page }) => {
  await page.goto('/expansion-test.html');
  await page.getByRole('button', { name: 'Open commands' }).click();
  const search = page.getByRole('combobox', { name: 'Commands' });
  await expect(search).toBeFocused();
  await search.press('ArrowDown');
  await expect(page.getByRole('option', { name: 'Next command' })).toHaveAttribute('aria-selected', 'true');
  await search.press('Enter');
  await expect(page.getByRole('alert')).toHaveText('Request failed');
  await expect(search).toBeFocused();
  await search.fill('missing');
  await expect(page.getByText('No matching commands.')).toBeVisible();
  await search.press('Escape');
  await expect(page.getByRole('button', { name: 'Open commands' })).toBeFocused();
  await page.getByRole('checkbox').uncheck();
  await page.getByRole('button', { name: 'Open commands' }).click();
  await expect(search).toHaveValue('');
  await search.fill('run');
  await search.press('Enter');
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('upload validates files and exposes retryable callback errors', async ({ page }) => {
  await page.goto('/expansion-test.html');
  const input = page.locator('input[type=file]');
  await input.setInputFiles({ name: 'wrong.png', mimeType: 'image/png', buffer: Buffer.from('x') });
  await expect(page.getByRole('alert')).toContainText('not an accepted file type');
  await input.setInputFiles({ name: 'large.txt', mimeType: 'text/plain', buffer: Buffer.from('12345678901') });
  await expect(page.getByRole('alert')).toContainText('exceeds');
  const file = { name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') };
  await input.setInputFiles(file);
  await expect(page.getByRole('alert')).toHaveText('Request failed');
  await page.getByRole('checkbox').uncheck();
  await input.setInputFiles(file);
  await page.getByRole('button', { name: 'Retry note.txt' }).click();
  await expect(page.getByRole('region', { name: 'Add files' })).toContainText('complete');
  await page.getByRole('button', { name: 'Remove note.txt' }).click();
  await expect(page.getByRole('region', { name: 'Add files' })).not.toContainText('note.txt');
});

test('composer keeps drafts on errors, prevents duplicate sends and supports stopping', async ({ page }) => {
  await page.goto('/expansion-test.html');
  const message = page.getByRole('textbox', { name: 'Message', exact: true });
  await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeDisabled();
  await message.fill('Draft');
  await message.press('Enter');
  await expect(page.getByRole('alert')).toHaveText('Request failed');
  await expect(message).toHaveValue('Draft');
  await page.getByRole('checkbox').uncheck();
  await message.press('Shift+Enter');
  await expect(message).toHaveValue('Draft\n');
  await message.press('Enter');
  await message.press('Enter');
  await expect(page.getByLabel('Send count')).toHaveText('1');
  await message.fill('Next draft');
  await page.getByRole('button', { name: 'Complete send' }).click();
  await expect(message).toHaveValue('Next draft');
  await page.getByRole('button', { name: 'Stop', exact: false }).click();
  await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeEnabled();
});

test('source previews are accessible and unsafe links are not navigable', async ({ page }) => {
  await page.goto('/expansion-test.html');
  await expect(page.getByRole('link', { name: 'Unsafe source' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Local source' })).toHaveAttribute('href', '/docs');
  await page.getByText('Preview', { exact: true }).click();
  await expect(page.getByText('Source preview')).toBeVisible();
  await page.goto('/#ActivityTimeline');
  await page.getByText('Details', { exact: true }).first().click();
  await expect(page.getByText('Three documents were added to the workspace.', { exact: true })).toBeVisible();
});

test('new examples fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const name of ['FileUpload', 'PromptComposer', 'ActivityTimeline', 'SourceList', 'CommandMenu']) {
    await page.goto(`/#${name}`);
    await expect(page.locator(`[data-example="${name}"]`)).toBeVisible();
    if (name === 'CommandMenu') await page.getByRole('button', { name: 'Open commands' }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
