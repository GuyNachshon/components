import {test,expect} from '@playwright/test';
test('Citations inspect real sources and report only successful clipboard writes',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('denied')}}}));
 await page.goto('/#CitedAnswer');const root=page.locator('.ui-cac');await root.locator('.ui-cac__marker').first().click();
 await expect(root.getByRole('region')).toContainText('Keeping people in control');
 const copy=root.getByRole('button',{name:'Copy quote'});await copy.click();await expect(copy).not.toHaveAttribute('data-done');
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(text:string)=>{(window as any).copiedQuote=text}}}));
 await copy.click();await expect(copy).toHaveAttribute('data-done','');expect(await page.evaluate(()=>(window as any).copiedQuote)).toContain('inspect evidence');
 await root.getByRole('button',{name:'Open source'}).click();await expect(page.getByText('Opened Keeping people in control',{exact:true})).toBeVisible();await page.keyboard.press('Escape');await expect(root.locator('.ui-cac__chip').first()).toBeFocused();
 await root.getByRole('button',{name:'Ask a follow-up'}).click();await expect(page.getByText('Follow-up requested',{exact:true})).toBeVisible();
});
