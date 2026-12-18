import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,rm,symlink,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
const cli=resolve('bin/components.mjs');
const run=(cwd,...args)=>spawnSync(process.execPath,[cli,...args],{cwd,encoding:'utf8'});

test('CLI adds standalone source and license, refusing overwrites and invalid batches', async()=>{
 const cwd=await mkdtemp(join(tmpdir(),'components-cli-'));
 try {
  let result=run(cwd,'add','button','text-field');assert.equal(result.status,0,result.stderr);
  assert.equal(await readFile(join(cwd,'src/components/ui/Button.tsx'),'utf8'),await readFile('src/Button.tsx','utf8'));
  assert.equal(await readFile(join(cwd,'src/components/ui/components-LICENSE.txt'),'utf8'),await readFile('LICENSE','utf8'));
  const additions=['FileUpload','CommandMenu','PromptComposer','ActivityTimeline','SourceList','AgentPlan','ApprovalRequest','AssumptionReview','AgentRunControls','AgentHandoff','AgentResult'];
  result=run(cwd,'add',...additions);assert.equal(result.status,0,result.stderr);
  for(const name of additions) assert.equal(await readFile(join(cwd,'src/components/ui',name+'.tsx'),'utf8'),await readFile('src/'+name+'.tsx','utf8'));
  assert.equal(await readFile(join(cwd,'src/components/ui/agent-shared.ts'),'utf8'),await readFile('src/agent-shared.ts','utf8'));
  // Adding another agent component reuses an identical helper, but never overwrites edits.
  result=run(cwd,'add','AgentPlan','--dir','other');assert.equal(result.status,0,result.stderr);
  result=run(cwd,'add','AgentResult','--dir','other');assert.equal(result.status,0,result.stderr);
  await writeFile(join(cwd,'other/agent-shared.ts'),'local changes');
  result=run(cwd,'add','ApprovalRequest','--dir','other');assert.equal(result.status,1);assert.match(result.stderr,/Shared helper differs/);
  assert.ok(!(await readdir(join(cwd,'other'))).includes('ApprovalRequest.tsx'));
  await writeFile(join(cwd,'src/components/ui/Button.tsx'),'local changes');
  result=run(cwd,'add','Badge','Button');assert.equal(result.status,1);assert.match(result.stderr,/already exists/);
  assert.equal(await readFile(join(cwd,'src/components/ui/Button.tsx'),'utf8'),'local changes');
  assert.ok(!(await readdir(join(cwd,'src/components/ui'))).includes('Badge.tsx'));
  result=run(cwd,'add','Badge','unknown');assert.equal(result.status,1);assert.match(result.stderr,/Unknown component/);
  result=run(cwd,'add','Badge','--dir','..');assert.equal(result.status,1);
  await symlink(tmpdir(),join(cwd,'outside'));result=run(cwd,'add','Badge','--dir','outside');assert.equal(result.status,1);assert.match(result.stderr,/symlink/);
 } finally {await rm(cwd,{recursive:true,force:true});}
});

test('copied agent components and shared helper typecheck without package imports', async()=>{
 const cwd=await mkdtemp(resolve('.test-examples-agent-'));
 try {
  const names=['AgentPlan','ApprovalRequest','AssumptionReview','AgentRunControls','AgentHandoff','AgentResult'];
  const copied=run(cwd,'add',...names);assert.equal(copied.status,0,copied.stderr);
  const sources=names.map(name=>join(cwd,'src/components/ui',name+'.tsx'));
  const checked=spawnSync(process.execPath,[resolve('node_modules/typescript/bin/tsc'),'--noEmit','--strict','--skipLibCheck','--jsx','react-jsx','--target','ES2022','--module','NodeNext','--moduleResolution','NodeNext',...sources],{cwd,encoding:'utf8'});
  assert.equal(checked.status,0,checked.stdout+checked.stderr);
 } finally {await rm(cwd,{recursive:true,force:true});}
});
