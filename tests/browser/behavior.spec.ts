import {test,expect}from'@playwright/test';

test('async action failures stay retryable and successful callbacks commit state',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/test.html');
 for(const [scope,label] of [['email','Send email'],['tips','Enable'],['recommendation','Accept weekly summary'],['decision','Publish']]){
  const section=page.getByTestId(scope);await section.getByRole('button',{name:label,exact:true}).click();
  await expect(section.getByRole('alert')).toHaveText('Operation failed');
  await expect(section.getByRole('button',{name:label,exact:true})).toBeEnabled();
 }
 const thread=page.getByTestId('thread');await thread.getByRole('textbox').fill('Keep my reply');await thread.getByRole('button',{name:'Send reply'}).click();
 await expect(thread.getByRole('alert')).toHaveText('Operation failed');await expect(thread.getByRole('textbox')).toHaveValue('Keep my reply');
 await page.getByLabel('Fail operations').uncheck();
 await page.getByTestId('email').getByRole('button',{name:'Send email',exact:true}).click();await expect(page.getByTestId('email').getByRole('status')).toContainText('Sent to');
 await page.getByTestId('tips').getByRole('button',{name:'Enable',exact:true}).click();await expect(page.getByTestId('tips').getByRole('status')).toContainText('Done');
 await page.getByTestId('recommendation').getByRole('button',{name:'Accept weekly summary',exact:true}).click();await expect(page.getByTestId('recommendation').getByRole('status')).toContainText('accepted');
 await page.getByTestId('decision').getByRole('button',{name:'Publish',exact:true}).click();await expect(page.getByTestId('decision').getByRole('status')).toContainText('Publish');
 await thread.getByRole('button',{name:'Send reply'}).click();await expect(thread.getByRole('textbox')).toHaveValue('');await expect(thread.getByText('Keep my reply',{exact:true})).toBeVisible();
 expect(errors).toEqual([]);
});

test('server updates, empty datasets and absent callbacks are handled honestly',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/test.html');
 await expect(page.getByTestId('unavailable').getByRole('button',{name:'Send email',exact:true})).toBeDisabled();
 await expect(page.getByTestId('unavailable').getByRole('button',{name:'Read aloud'})).toHaveCount(0);
 await page.getByRole('button',{name:'Update server data'}).click();
 await expect(page.getByTestId('thread').getByText('Updated from server')).toBeVisible();
 await expect(page.getByTestId('progress').locator('[data-complete]')).toHaveCount(1);
 await expect(page.getByTestId('empty')).not.toContainText(/Acme|ChatGPT|Claude|Notion/);
 expect(errors).toEqual([]);
});

test('clipboard failure is announced without claiming success',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('Denied'))},configurable:true}));
 await page.goto('/test.html');await page.getByTestId('copy').getByRole('button',{name:'Copy message',exact:true}).click();
 await expect(page.getByTestId('copy')).toContainText('Could not copy.');
 await expect(page.getByTestId('copy')).not.toContainText('Copied');
});

test('pending replies preserve new typing and deduplicate persisted messages',async({page})=>{
 await page.goto('/test.html');const thread=page.getByTestId('deferred-thread');
 await thread.getByRole('textbox').fill('First message');await thread.getByRole('button',{name:'Send reply'}).click();
 await thread.getByRole('textbox').fill('Next message');await thread.getByRole('button',{name:'Complete reply'}).click();
 await expect(thread.getByText('First message',{exact:true})).toHaveCount(1);await expect(thread.getByRole('textbox')).toHaveValue('Next message');
});

test('equivalent parent data preserves progress and pending regeneration cannot duplicate requests',async({page})=>{
 await page.goto('/test.html');const progress=page.getByTestId('progress');await progress.getByRole('checkbox',{name:'Review'}).check();
 await page.getByLabel('Fail operations').uncheck();await expect(progress.getByRole('checkbox',{name:'Review'})).toBeChecked();
 const regenerate=page.getByTestId('regenerate'),button=regenerate.getByRole('button',{name:'Regenerate response'});
 await button.click();await expect(button).toBeDisabled();await expect(regenerate.locator('output')).toHaveText('1');
 await regenerate.getByRole('button',{name:'Complete regeneration'}).click();await expect(button).toBeEnabled();
});

test('confirmation and reaction errors do not commit success',async({page})=>{
 await page.goto('/test.html');const reaction=page.getByTestId('reactions');await reaction.getByRole('button',{name:'Like, 2 likes'}).click();
 await expect(reaction.getByRole('alert')).toHaveText('Operation failed');await expect(reaction.getByRole('button',{name:'Like, 2 likes'})).toHaveAttribute('aria-pressed','false');
 await page.getByRole('button',{name:'Open confirmation'}).click();const dialog=page.getByRole('alertdialog');await dialog.getByRole('button',{name:'Confirm',exact:true}).click();
 await expect(dialog.getByRole('alert')).toHaveText('Operation failed');await expect(dialog).toBeVisible();
});
