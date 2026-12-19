#!/usr/bin/env node
import { readFile, readdir, mkdir, lstat, realpath, copyFile, unlink } from 'node:fs/promises';
import { constants } from 'node:fs';
import { resolve, relative, sep, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const key = name => name.replace(/[^a-z0-9]/gi, '').toLowerCase();
const within = (root, path) => { const part = relative(root, path); return part !== '..' && !part.startsWith(`..${sep}`); };

async function main(args) {
  const names = (await readdir(join(packageRoot, 'src'))).filter(name => name.endsWith('.tsx')).map(name => name.slice(0, -4)).sort();
  const [command, ...rest] = args;
  if (!command || command === '--help' || command === 'help') {
    console.log('Usage: npx github:GuyNachshon/components list\n       npx github:GuyNachshon/components add Button TextField [--dir src/components/ui]\n\nCopies editable React 19 components into your app. Existing files are never overwritten.');
    return;
  }
  if (command === 'list') { console.log(names.join('\n')); return; }
  if (command !== 'add') throw new Error(`Unknown command: ${command}. Use --help.`);
  const requested = [];
  let directory = 'src/components/ui';
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--dir') { directory = rest[++i]; if (!directory || directory.startsWith('--')) throw new Error('--dir requires a path.'); }
    else if (rest[i].startsWith('-')) throw new Error(`Unknown option: ${rest[i]}`);
    else {
      if (!/^[a-z][a-z0-9-]*$/i.test(rest[i])) throw new Error(`Invalid component name: ${rest[i]}`);
      const name = names.find(name => key(name) === key(rest[i]));
      if (!name) throw new Error(`Unknown component: ${rest[i]}. Use list to see available components.`);
      if (!requested.includes(name)) requested.push(name);
    }
  }
  if (!requested.length) throw new Error('Choose at least one component to add.');
  const cwd = await realpath(process.cwd());
  const destination = resolve(cwd, directory);
  if (!within(cwd, destination)) throw new Error('--dir must be inside the current project.');
  // Reject symlinked destinations so adding files cannot escape the selected project.
  let current = cwd;
  for (const part of relative(cwd, destination).split(sep).filter(Boolean)) {
    current = join(current, part);
    try { if ((await lstat(current)).isSymbolicLink()) throw new Error(`Destination contains a symlink: ${current}`); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  const copies = requested.map(name => [join(packageRoot, 'src', `${name}.tsx`), join(destination, `${name}.tsx`)]);
  // Discover local helpers before checking destinations, including already-installed helpers.
  const pending = copies.map(([source]) => source);
  const helpers = new Set();
  for (let index = 0; index < pending.length; index++) {
    const source = await readFile(pending[index], 'utf8');
    for (const match of source.matchAll(/\bfrom\s*['"]\.\/([a-z][a-z0-9-]*)\.js['"]/g)) {
      const file = match[1] + '.ts';
      if (helpers.has(file)) continue;
      helpers.add(file);
      pending.push(join(packageRoot, 'src', file));
    }
  }
  for (const file of helpers) {
    const source = join(packageRoot, 'src', file), target = join(destination, file);
    try {
      const info = await lstat(target);
      if (!info.isFile() || await readFile(target, 'utf8') !== await readFile(source, 'utf8')) throw new Error(`Shared helper differs: ${target}. Choose another --dir or reconcile it manually.`);
    } catch (error) { if (error.code === 'ENOENT') copies.push([source, target]); else throw error; }
  }
  const notice = join(destination, 'components-LICENSE.txt');
  const license = join(packageRoot, 'LICENSE');
  try {
    if (await readFile(notice, 'utf8') !== await readFile(license, 'utf8')) throw new Error(`An unrelated license file already exists: ${notice}`);
  } catch (error) { if (error.code === 'ENOENT') copies.push([license, notice]); else throw error; }
  for (const [, target] of copies) {
    try { await lstat(target); throw new Error(`File already exists: ${target}. Move it or choose another --dir.`); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  await mkdir(destination, { recursive: true });
  const created = [];
  try {
    for (const [source, target] of copies) { await copyFile(source, target, constants.COPYFILE_EXCL); created.push(target); }
  } catch (error) { await Promise.all(created.map(file => unlink(file))); throw error; }
  console.log(`Added ${requested.join(', ')} to ${relative(cwd, destination) || '.'}.\nImport from these local .tsx files. Requires React 19; no Tailwind or CSS setup needed.`);
}

main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
