import {test,expect} from '@playwright/test';
import {mkdirSync} from 'node:fs';
test('inbox uses caller actions, layout and task details',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:1600,height:1100});await page.goto('/#AgentInbox');
 const preview=page.locator('[data-example="AgentInbox"]'),inbox=preview.locator('.ui-aic');
 await expect(inbox.locator('.ui-aic__card')).toHaveCount(4);
 mkdirSync('artifacts/component-review',{recursive:true});await inbox.screenshot({path:'artifacts/component-review/AgentInbox.png',animations:'disabled'});
 await inbox.getByRole('button',{name:/Approve the outline/}).click();await expect(inbox).toContainText('Prepared the outline');
 await inbox.getByRole('button',{name:'Approve',exact:true}).click();await expect(preview.getByRole('status')).toHaveText('Approved: Approve the outline');
 await expect(inbox.locator('[data-id="outline"]')).toHaveAttribute('data-status','running');
 await inbox.locator('[data-id="outline"]').getByRole('button',{name:'Open',exact:true}).click();await expect(preview.getByRole('status')).toHaveText('Opened: Approve the outline');
 await inbox.getByRole('button',{name:/Source request failed/}).click();await inbox.getByRole('button',{name:'Retry',exact:true}).click();await expect(preview.getByRole('status')).toHaveText('Retrying: Source request failed');
 await inbox.getByRole('radio',{name:'List',exact:true}).click();await expect(inbox).toHaveAttribute('data-view','list');await expect(preview.getByRole('status')).toHaveText('Layout: list');
 await page.reload();await inbox.getByRole('button',{name:/Approve the outline/}).click();await inbox.getByRole('button',{name:'Reject',exact:true}).click();await expect(preview.getByRole('status')).toHaveText('Rejected: Approve the outline');await expect(inbox.locator('[data-id="outline"]')).toHaveAttribute('data-status','failed');
 await page.setViewportSize({width:390,height:844});await inbox.screenshot({path:'artifacts/component-review/AgentInbox-mobile.png',animations:'disabled'});expect(errors).toEqual([]);
});
test('inbox original nested source is independently rendered for comparison',async({page})=>{
 await page.setViewportSize({width:1600,height:1100});await page.route(/\/examples\/AgentInbox\.tsx(?:\?t=\d+)?$/,route=>route.fulfill({contentType:'application/javascript',body:`import {t as Inbox} from '/originals/modules/be003ebb17_component.clean-CvjGBJT7.js';export default function(){return Inbox({title:'Original inbox reference',tasks:[{id:'outline',title:'Approve the outline',description:'Review the proposed launch story before drafting.',agent:'Writer',status:'waiting',elapsed:45000,sources:12,tools:3},{id:'fetch',title:'Source request failed',description:'The source service did not respond.',agent:'Researcher',status:'failed',tools:2},{id:'check',title:'Verify references',agent:'Reviewer',status:'running',elapsed:26000,sources:8,tools:4},{id:'brief',title:'Read the brief',agent:'Coordinator',status:'done',elapsed:18000,sources:2,tools:1}]});}`}));await page.goto('/#AgentInbox');const inbox=page.locator('[data-example="AgentInbox"] .ui-aic');await expect(inbox).toContainText('Original inbox reference');await expect(inbox.locator('.ui-aic__card')).toHaveCount(4);await expect(inbox.locator('.ui-aic__card').first()).toBeVisible();await expect.poll(async()=> (await inbox.boundingBox())?.height??0).toBeGreaterThan(200);mkdirSync('artifacts/component-review',{recursive:true});await inbox.screenshot({path:'artifacts/component-review/AgentInbox-original-settled.png',animations:'disabled'});
});
