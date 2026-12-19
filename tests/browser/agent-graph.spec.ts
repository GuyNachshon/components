import {test,expect} from '@playwright/test';
import {mkdirSync} from 'node:fs';
test('graph preserves layout, opens details and receives real call updates',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1600,height:1100});await page.goto('/#AgentGraph');
 const preview=page.locator('[data-example="AgentGraph"]'),graph=preview.locator('.ui-aggc');
 await expect(graph.locator('.ui-aggc__disc')).toHaveCount(6);await expect(graph.locator('.ui-aggc__edge')).toHaveCount(6);
 await graph.getByRole('button',{name:/Researcher, agent/}).click();
 await expect(graph.getByRole('dialog',{name:'Researcher',exact:true})).toBeVisible();
 await expect(preview.getByRole('status')).toHaveText('Selected: Researcher');
 await expect(graph.getByRole('dialog')).toContainText('Find sources');
 await page.keyboard.press('Escape');await expect(graph.getByRole('dialog')).toHaveCount(0);await expect(preview.getByRole('status')).toHaveText('Selected: None');
 await preview.getByRole('button',{name:'Request outline review'}).click();
 await expect(graph.locator('.ui-aggc__sum')).toContainText('2 calls/min');
 await graph.getByRole('button',{name:'Writer needs you',exact:true}).click();
 await expect(graph.getByRole('dialog',{name:'Writer',exact:true})).toContainText('Review the outline');
 await expect(preview.getByRole('status')).toHaveText('Selected: Writer');
 await graph.getByRole('button',{name:'Close',exact:true}).click();
 await preview.getByRole('checkbox',{name:'Motion',exact:true}).uncheck();
 mkdirSync('artifacts/component-review',{recursive:true});await graph.screenshot({path:'artifacts/component-review/AgentGraph.png',animations:'disabled'});
 await page.setViewportSize({width:390,height:844});await expect(graph).toHaveAttribute('data-narrow','');await graph.screenshot({path:'artifacts/component-review/AgentGraph-mobile.png',animations:'disabled'});
 expect(errors).toEqual([]);
});
test('graph original reference visual comparison',async({page})=>{
 await page.setViewportSize({width:1600,height:1100});await page.route(/\/examples\/AgentGraph\.tsx(?:\?t=\d+)?$/,route=>route.fulfill({contentType:'application/javascript',body:"import Original from '/originals/AgentGraph.jsx';export default Original;"}));await page.goto('/#AgentGraph');const graph=page.locator('[data-example="AgentGraph"] .ui-aggc');await expect(graph).toBeVisible();await expect(graph.locator('.ui-aggc__disc')).not.toHaveCount(6);await page.emulateMedia({reducedMotion:'reduce'});mkdirSync('artifacts/component-review',{recursive:true});await graph.screenshot({path:'artifacts/component-review/AgentGraph-original.png',animations:'disabled'});
});
