import { test, expect } from '@playwright/test';
test('Issue stack supports controlled keyboard, navigation, cycle and cancelled swipe',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1600,height:1000});await page.goto('/#AgentIssueStack');const stack=page.locator('.ui-aisc');await expect(stack).toBeVisible();
 await stack.getByRole('button',{name:'Next issue'}).click();await expect(page.getByText('Selected issue: Add an export for selected records',{exact:true})).toBeVisible();
 const carousel=stack.getByRole('region');await carousel.focus();await page.keyboard.press('End');await expect(page.getByText('Selected issue: Publish the updated guide',{exact:true})).toBeVisible();await page.keyboard.press('Home');
 const card=stack.locator('article[data-pos="0"]');await card.dispatchEvent('pointerdown',{button:0,pointerId:1,clientX:200,clientY:100});await card.dispatchEvent('pointercancel',{pointerId:1});await expect(page.getByText('Selected issue: Restore access to the project',{exact:true})).toBeVisible();
 await stack.screenshot({path:'/tmp/agent-issue-stack-desktop.png',animations:'disabled'});
 await page.getByRole('button',{name:'Cycle',exact:true}).click();await expect(stack).toHaveAttribute('data-variant','cycle');await carousel.focus();await page.keyboard.press('ArrowRight');await expect(page.getByText('Selected issue: Add an export for selected records',{exact:true})).toBeVisible();
 await stack.screenshot({path:'/tmp/agent-issue-stack-cycle.png',animations:'disabled'});await page.setViewportSize({width:390,height:844});await stack.screenshot({path:'/tmp/agent-issue-stack-mobile.png',animations:'disabled'});expect(errors).toEqual([]);
});
