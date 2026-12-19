import{test,expect}from'@playwright/test';
test('foundation menus, form, selection and disclosure use real state',async({page})=>{
await page.goto('/#IconButton');await page.getByRole('button',{name:'Add item',exact:true}).click();await expect(page.getByText('1 items added',{exact:true})).toBeVisible();
await page.goto('/#ContextMenu');await page.getByRole('button',{name:/Right-click here/}).click({button:'right'});await page.getByRole('menuitem',{name:'Duplicate',exact:true}).click();await expect(page.getByRole('button',{name:/1 copies/})).toBeVisible();
await page.goto('/#DropdownMenu');await page.getByRole('button',{name:'Actions',exact:true}).click();await page.getByRole('menuitem',{name:'Duplicate',exact:true}).click();await page.getByRole('button',{name:'Actions',exact:true}).click();await expect(page.getByText('1 copies created',{exact:true})).toBeVisible();
await page.goto('/#FormField');await page.getByRole('textbox',{name:'Project name'}).fill('Field research');await expect(page.getByRole('textbox',{name:'Project name'})).toHaveValue('Field research');
await page.goto('/#ToggleGroup');await page.getByRole('button',{name:'Bold',exact:true}).click();await expect(page.getByRole('button',{name:'Bold',exact:true})).toHaveAttribute('aria-pressed','true');
await page.goto('/#TagInput');await page.getByRole('textbox',{name:'Topics'}).fill('Research');await page.keyboard.press('Enter');await expect(page.locator('[data-example="TagInput"]')).toContainText('Research');
await page.goto('/#Popover');await page.getByRole('button',{name:'Open popover'}).click();await expect(page.getByText('Quick note',{exact:true})).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByText('Quick note',{exact:true})).toBeHidden();
await page.goto('/#ProfileMenu');await page.locator('[data-example="ProfileMenu"] button').first().click();await page.getByRole('menuitem',{name:'Settings',exact:true}).click();await expect(page.getByText('Demo page: Settings')).toBeVisible();
});
test('foundation copy, filters, OTP, paging, resize and tree retain behavior',async({page,context})=>{
await context.grantPermissions(['clipboard-read','clipboard-write']);
await page.goto('/#CodeBlock');await page.getByRole('button',{name:'Copy code'}).click();await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toContain('import { Button }');
await page.goto('/#ToolCallCard');const tool=page.locator('[data-example="ToolCallCard"]');await tool.getByRole('button',{name:/search_projects/}).click();await expect(tool).toContainText('"query"');await tool.getByRole('button',{name:'Copy result'}).click();await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toContain('count');
await page.goto('/#FilterMenu');await page.getByRole('checkbox',{name:'Active',exact:true}).click();await expect(page.getByRole('checkbox',{name:'Active',exact:true})).toHaveAttribute('aria-checked','true');await page.getByRole('button',{name:'Clear all'}).click();await expect(page.getByRole('checkbox',{name:'Active',exact:true})).toHaveAttribute('aria-checked','false');
await page.goto('/#NotificationStack');await page.getByRole('button',{name:'Dismiss Report ready'}).click();await expect(page.getByRole('button',{name:'Dismiss Report ready'})).toHaveCount(0);
await page.goto('/#OtpInput');const otp=page.getByLabel('Verification code, 6 digits');await otp.fill('123456');await expect(otp).toHaveValue('123456');
await page.goto('/#Pagination');await page.getByRole('button',{name:'Next page'}).click();await expect(page.getByRole('button',{name:'Page 2',exact:true})).toHaveAttribute('aria-current','page');
await page.goto('/#ResizablePanelGroup');const handle=page.getByRole('separator',{name:'Resize'});await handle.focus();const before=await handle.getAttribute('aria-valuenow');await page.keyboard.press('ArrowRight');await expect(handle).not.toHaveAttribute('aria-valuenow',before!);
await page.goto('/#TreeView');const tree=page.getByRole('tree',{name:'Files'});await tree.getByRole('treeitem',{name:'Source',exact:true}).focus();await page.keyboard.press('ArrowLeft');await expect(tree.getByRole('treeitem',{name:'Source',exact:true})).toHaveAttribute('aria-expanded','false');
});
test('focus previews and scrolling work with original loading surfaces',async({page})=>{
for(const[name,button,text]of [['Tooltip','Focus or hover here','Create a new project'],['HoverCard','Hover or focus for profile','Alex Morgan · Product designer']]){await page.goto('/#'+name);await page.getByRole('button',{name:button}).focus();await expect(page.getByText(text,{exact:true})).toBeVisible();}
await page.goto('/#ScrollArea');const area=page.locator('[data-example="ScrollArea"]');await expect(area.getByText('Activity 20 · Project updated')).toBeAttached();const target=area.locator('.ui-sac__viewport');await target.evaluate(e=>e.scrollTop=e.scrollHeight);expect(await target.evaluate(e=>e.scrollTop)).toBeGreaterThan(0);
for(const name of ['ThinkingLoader','SkeletonClean']){await page.goto('/#'+name);const frame=page.locator(`[data-example="${name}"]`);await expect(frame.locator('[class^="ui-"]').first()).toBeVisible();}
});
