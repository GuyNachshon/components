import { test, expect } from '@playwright/test';
test('Fleet expands branches and resolves actual waiting/failed agents',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.setViewportSize({width:1800,height:1200});await page.goto('/#AgentFleet');const panel=page.locator('.ui-agfc');await expect(panel).toBeVisible();
 await expect(panel.getByRole('tree',{name:'Sub-agents of Release manager'})).toBeVisible();
 await expect(panel.locator('.ui-agfc__sub')).toHaveCount(3);
 await expect(panel.locator('.ui-agfc__link')).toHaveCount(3);
 await expect.poll(()=>panel.evaluate(el=>el.getAnimations({subtree:true}).filter(animation=>Number.isFinite(animation.effect?.getComputedTiming().iterations)&&animation.playState==='running').length)).toBe(0);
 await panel.screenshot({path:'/tmp/agent-fleet-desktop.png',animations:'disabled'});
 const writer=panel.locator('.ui-agfc__sub').filter({hasText:'Writer'});await writer.focus();await page.keyboard.press('Enter');
 const approval=panel.getByRole('dialog',{name:'Writer: Needs you'});await expect(approval).toBeVisible();await approval.getByRole('button',{name:'Approve',exact:true}).click();
 await expect(writer).toHaveAttribute('data-status','running');await expect(page.getByText('Writer: approve',{exact:true})).toBeVisible();
 await page.keyboard.press('Escape');
 const builder=panel.locator('.ui-agfc__sub').filter({hasText:'Builder'});await builder.click();const failure=panel.getByRole('dialog',{name:'Builder: Failed'});await failure.getByRole('button',{name:'Retry',exact:true}).click();await expect(builder).toHaveAttribute('data-status','running');
 await page.keyboard.press('Escape');await panel.getByRole('button',{name:/Research lead/}).click();await expect(panel.getByRole('tree',{name:'Sub-agents of Research lead'})).toBeVisible();await expect(panel.locator('.ui-agfc__sub')).toHaveCount(1);
 await page.setViewportSize({width:390,height:844});await panel.screenshot({path:'/tmp/agent-fleet-mobile.png',animations:'disabled'});
 await page.getByRole('button',{name:'Reset fleet',exact:true}).click();await expect(panel.getByRole('tree',{name:'Sub-agents of Release manager'})).toBeVisible();expect(errors).toEqual([]);
});
