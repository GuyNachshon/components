import { test, expect } from '@playwright/test';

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
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeDisabled();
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
  await expect(page.getByRole('button', { name: 'Send message', exact: true })).toBeEnabled();
});

test('new examples fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const name of ['FileUpload', 'PromptComposer']) {
    await page.goto(`/#${name}`);
    await expect(page.locator(`[data-example="${name}"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
