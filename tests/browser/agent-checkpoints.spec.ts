import {test,expect} from '@playwright/test';
import {mkdirSync} from 'node:fs';
test('checkpoint branch graph supports keyboard rewind and controlled head',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width:1440,height:1000});await page.goto('/#AgentCheckpoints');
 const preview=page.locator('[data-example="AgentCheckpoints"]');
 await expect(preview.locator('.ui-ackc__row')).toHaveCount(9);
 await expect(preview.locator('.ui-ackc__line[data-fork]')).toHaveCount(1);
 const current=preview.locator('.ui-ackc__row[aria-current="step"]');
 await expect(current).toContainText('Opened the pull request');
 await current.focus();await page.keyboard.press('Home');
 await expect(preview.locator('.ui-ackc__row').first()).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(current).toContainText('Read the brief');
 await expect(preview.getByRole('status')).toHaveText('Rewound to Read the brief');
 await preview.getByRole('button',{name:'Return to latest'}).click();
 await expect(current).toContainText('Opened the pull request');
 await current.focus();await page.keyboard.press('ArrowUp');
 await expect(preview.locator('.ui-ackc__row').nth(7)).toBeFocused();
 await page.keyboard.press(' ');
 await expect(current).toContainText('Tests pass – 12 of 12');
 await preview.getByRole('button',{name:'Return to latest'}).click();
 mkdirSync('artifacts/component-review',{recursive:true});
 await preview.screenshot({path:'artifacts/component-review/AgentCheckpoints.png',animations:'disabled'});
 expect(errors).toEqual([]);
});

test('original reference checkpoint composition remains the comparison baseline',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.route('**/examples/AgentCheckpoints.tsx', route=>route.fulfill({contentType:'application/javascript',body:"import Original from '/originals/AgentCheckpoints.jsx'; export default Original;"}));
 await page.goto('/#AgentCheckpoints');
 const reference=page.locator('[data-example="AgentCheckpoints"] .ui-ackc');
 await expect(reference.locator('.ui-ackc__line[data-fork]')).toHaveCount(1,{timeout:20000});
 await expect(reference.locator('.ui-ackc__row')).toHaveCount(9,{timeout:10000});
 mkdirSync('artifacts/component-review',{recursive:true});
 await reference.screenshot({path:'artifacts/component-review/AgentCheckpoints-original.png',animations:'disabled'});
});
