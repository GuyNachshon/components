import {test,expect} from '@playwright/test';
test('original model fit uses caller sizes and quantization',async({page})=>{await page.goto('/#ModelFit');const f=page.locator('[data-example="ModelFit"]');await f.getByRole('radio',{name:'Q8',exact:true}).click();await expect(f.locator('output')).toHaveText('Selected q8');await expect(f.getByText('1 of 2 fit at Q8')).toBeVisible();});
