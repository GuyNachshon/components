import { test, expect } from '@playwright/test';
test('lanes preserve handoffs and controlled task decisions',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1500,height:1000});await page.goto('/#AgentLanes');const box=page.locator('[data-example=AgentLanes]'),panel=box.locator('.ui-alc');
 await expect(panel.locator('.ui-alc__lane')).toHaveCount(3);await expect(panel.locator('.ui-alc__curves path')).toHaveCount(2);
 await panel.screenshot({path:'artifacts/component-review/AgentLanes.png',animations:'disabled'});
 await panel.getByRole('button',{name:/Reviewer: Publish release notes/}).click();await panel.getByRole('button',{name:'Approve',exact:true}).click();await expect(box.getByRole('status')).toHaveText('Approved: Publish release notes');await expect(panel.locator('[data-task=check]')).toHaveAttribute('data-status','running');
 await box.getByRole('button',{name:'Reset lanes'}).click();await panel.getByRole('button',{name:/Reviewer: Publish release notes/}).click();await panel.getByRole('button',{name:'Reject',exact:true}).click();await expect(panel.locator('[data-task=check]')).toHaveAttribute('data-status','failed');
 await panel.getByRole('button',{name:/Researcher: Find sources/}).click();await panel.getByRole('button',{name:'Open',exact:true}).click();await expect(box.getByRole('status')).toHaveText('Opened: Find sources');await page.keyboard.press('Escape');await expect(panel.getByRole('tooltip')).toHaveCount(0);
 await page.setViewportSize({width:390,height:844});await panel.screenshot({path:'artifacts/component-review/AgentLanes-mobile.png',animations:'disabled'});expect(errors).toEqual([]);
});
test('lanes retain actual original composition',async({page})=>{
 await page.route('**/examples/AgentLanes.tsx*',async route=>{if(route.request().url().match(/[?&]raw(?:&|$)/))return route.continue();await route.fulfill({contentType:'application/javascript',body:"export {default} from '/originals/AgentLanes.jsx';"});});
 await page.setViewportSize({width:1500,height:1000});await page.goto('/#AgentLanes');await expect(page.locator('.ui-alc')).toBeVisible();await page.locator('.ui-alc').screenshot({path:'artifacts/component-review/AgentLanes-original.png',animations:'disabled'});
});
