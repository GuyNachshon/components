import {test,expect} from '@playwright/test';
test('Ledger previews dependency impact and calls controlled undo/redo',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1600,height:1000});await page.goto('/#AgentLedger');const ledger=page.locator('.ui-ldgc');await expect(ledger).toBeVisible();await expect(ledger.locator('.ui-ldgc__row')).toHaveCount(5);
 const undo=ledger.getByRole('button',{name:/Undo: Changed price/});await undo.focus();await expect(ledger.locator('[data-chain="also"]')).toHaveCount(1);await expect(ledger.locator('[data-chain="kept"]')).toHaveCount(1);await ledger.screenshot({path:'/tmp/agent-ledger-desktop.png',animations:'disabled'});
 await undo.click();await expect(page.getByText('Undone: price, deals',{exact:true})).toBeVisible();await expect(ledger.locator('[data-undone]')).toHaveCount(2);await expect(ledger.locator('.ui-ldgc__row').filter({hasText:'Sent announcement'})).not.toHaveAttribute('data-undone','');
 await ledger.getByRole('button',{name:'Redo: Changed price Team plan',exact:true}).click();await expect(page.getByText('Restored: price, deals',{exact:true})).toBeVisible();await expect(ledger.locator('[data-undone]')).toHaveCount(0);
 await page.getByRole('button',{name:'Add recorded change',exact:true}).click();await expect(ledger.locator('.ui-ldgc__row')).toHaveCount(6);await expect(ledger.locator('.ui-ldgc__row').first()).toContainText('Updated guide');
 await page.setViewportSize({width:390,height:844});await ledger.screenshot({path:'/tmp/agent-ledger-mobile.png',animations:'disabled'});await page.getByRole('button',{name:'Reset ledger',exact:true}).click();await expect(ledger.locator('.ui-ldgc__row')).toHaveCount(5);expect(errors).toEqual([]);
});
