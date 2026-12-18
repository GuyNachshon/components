import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const run = (args, cwd = root) => execFileSync('npm', args, {cwd, stdio:'inherit'});
run(['pack', '--silent']);
const {name,version}=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
const archive=`../../${name.replace('@','').replace('/','-')}-${version}.tgz`;
for(const fixture of ['react','next']) {
 const cwd=resolve(root,'fixtures',fixture);
 run(['install', archive],cwd);
 run(['run','build'],cwd);
}
