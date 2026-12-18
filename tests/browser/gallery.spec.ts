import { test, expect } from '@playwright/test';
import { readFileSync, mkdirSync } from 'node:fs';
const inventory: {status: string; component?: string}[] = JSON.parse(readFileSync(new URL('../../docs/inventory.json', import.meta.url), 'utf8'));

test('every gallery example mounts without runtime errors', async ({page}) => {
  test.setTimeout(process.env.COMPONENT_SCREENSHOTS ? 240_000 : 120_000);
  if (process.env.COMPONENT_SCREENSHOTS) { mkdirSync(process.env.COMPONENT_SCREENSHOTS, {recursive:true}); await page.emulateMedia({reducedMotion:'reduce'}); }
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  for (const item of inventory.filter(item => item.status === 'included')) {
    const name = item.component!;
    await page.getByRole('navigation', {name: 'Components', exact: true}).getByRole('button', {name: name.replace(/([a-z])([A-Z])/g, '$1 $2'), exact: false}).first().click();
    const preview = page.locator(`[data-example="${name}"]`);
    await expect(preview).toBeVisible();
    await expect(preview.getByText('Loading example…', {exact:true})).toHaveCount(0);
    await expect(preview).not.toContainText('could not render');
    await expect(preview.locator(':scope > :not(style)').first()).toBeVisible();
    if (process.env.COMPONENT_SCREENSHOTS) await preview.screenshot({path: `${process.env.COMPONENT_SCREENSHOTS}/${name}.png`, animations:'disabled'});
  }
  expect(errors).toEqual([]);
});

test('search, button, input, keyboard select and dialog work', async ({page}) => {
  await page.goto('/#Button');
  await page.getByRole('button', {name:'Clicked 0 times'}).click();
  await expect(page.getByRole('button', {name:'Clicked 1 times'})).toBeVisible();
  const search=page.getByRole('searchbox');
  await search.fill('Text Field');
  await page.getByRole('navigation', {name:'Components',exact:true}).getByRole('button', {name:'Text Field'}).click();
  await page.getByRole('textbox', {name:'Project name'}).fill('New project');
  await expect(page.getByRole('textbox', {name:'Project name'})).toHaveValue('New project');
  await search.fill('Select');
  await page.getByRole('navigation', {name:'Components',exact:true}).getByRole('button', {name:'Select',exact:false}).click();
  await page.getByRole('combobox', {name:'Project status'}).focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('combobox', {name:'Project status'})).toContainText('Active');
  await search.fill('Dialog');
  await page.getByRole('navigation', {name:'Components',exact:true}).getByRole('button', {name:'Dialog'}).click();
  await page.getByRole('button', {name:'Open dialog'}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('button', {name:'Open dialog'})).toBeFocused();
});

test('gallery fits a narrow viewport and supports an empty search', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/#Button');
  await expect(page.getByRole('heading',{name:'Button',exact:true})).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('searchbox').fill('nothing matches this');
  await expect(page.getByText('No matches.', {exact:false})).toBeVisible();
});
