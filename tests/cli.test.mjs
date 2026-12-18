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
  const additions=['FileUpload','CommandMenu','PromptComposer','ActivityTimeline','SourceList'];
  result=run(cwd,'add',...additions);assert.equal(result.status,0,result.stderr);
  for(const name of additions) assert.equal(await readFile(join(cwd,'src/components/ui',name+'.tsx'),'utf8'),await readFile('src/'+name+'.tsx','utf8'));
  await writeFile(join(cwd,'src/components/ui/Button.tsx'),'local changes');
  result=run(cwd,'add','Badge','Button');assert.equal(result.status,1);assert.match(result.stderr,/already exists/);
  assert.equal(await readFile(join(cwd,'src/components/ui/Button.tsx'),'utf8'),'local changes');
  assert.ok(!(await readdir(join(cwd,'src/components/ui'))).includes('Badge.tsx'));
  result=run(cwd,'add','Badge','unknown');assert.equal(result.status,1);assert.match(result.stderr,/Unknown component/);
  result=run(cwd,'add','Badge','--dir','..');assert.equal(result.status,1);
  await symlink(tmpdir(),join(cwd,'outside'));result=run(cwd,'add','Badge','--dir','outside');assert.equal(result.status,1);assert.match(result.stderr,/symlink/);
 } finally {await rm(cwd,{recursive:true,force:true});}
});
