#!/usr/bin/env node
// Generates skill/references/{catalog.md,items/<Name>.md} from the exported *Props types,
// scripts/component-descriptions.json, the gallery catalog and the gallery examples. `--check` fails if the files are stale.
import { readFileSync, existsSync, mkdirSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import ts from 'typescript';
import { groups, groupOf, blurbs } from '../gallery/catalog.ts';

const root = resolve(import.meta.dirname, '..');
const descriptions = JSON.parse(readFileSync(join(root, 'scripts', 'component-descriptions.json'), 'utf8'));
const src = join(root, 'src');
const out = join(root, 'skill', 'references');
const names = readdirSync(src).filter(f => f.endsWith('.tsx')).map(f => f.slice(0, -4)).sort();
const program = ts.createProgram(names.map(n => join(src, `${n}.tsx`)), { jsx: ts.JsxEmit.ReactJSX, strict: true, skipLibCheck: true, noEmit: true });
const checker = program.getTypeChecker();
const cell = s => s.replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
const doc = node => ts.getJSDocCommentsAndTags(node).filter(ts.isJSDoc).map(d => ts.getTextOfJSDocComment(d.comment) ?? '').join(' ');

// Every exported component in a file that has an exported `<Name>Props` (Dialog → Dialog, AlertDialog)
function describeFile(fileName) {
  const props = new Set(), values = new Set();
  const exported = node => node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword);
  program.getSourceFile(join(src, `${fileName}.tsx`)).forEachChild(node => {
    if (!exported(node)) return;
    if ((ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) && node.name.text.endsWith('Props')) props.add(node.name.text.slice(0, -5));
    if (ts.isFunctionDeclaration(node) && node.name) values.add(node.name.text);
    if (ts.isVariableStatement(node)) node.declarationList.declarations.forEach(d => values.add(d.name.getText()));
  });
  const names = [...props].filter(n => values.has(n)).sort((a, b) => (b === fileName) - (a === fileName));
  if (!names.length) throw new Error(`${fileName}: no exported component with a Props type`);
  return names.map(name => describe(fileName, name));
}

function describe(fileName, name) {
  const file = program.getSourceFile(join(src, `${fileName}.tsx`));
  let decl, summary = '', defaults = new Map();
  file.forEachChild(node => {
    if ((ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) && node.name.text === `${name}Props`) decl = node;
    const fn = ts.isFunctionDeclaration(node) && node.name?.text === name ? node
      : ts.isVariableStatement(node) ? node.declarationList.declarations.find(d => d.name.getText() === name)?.initializer : undefined;
    if (fn) summary ||= doc(ts.isVariableStatement(node) ? node : fn);
    const param = fn && (ts.isFunctionLike(fn) ? fn : fn.arguments?.find(ts.isFunctionLike))?.parameters?.[0];
    if (param && ts.isObjectBindingPattern(param.name)) {
      for (const el of param.name.elements) if (el.initializer) defaults.set((el.propertyName ?? el.name).getText(), el.initializer.getText());
    }
  });
  if (!decl) throw new Error(`${name}: no exported ${name}Props`);
  // A second component named like another file (SkeletonClean's Skeleton) gets a file-qualified key
  const key = name !== fileName && names.includes(name) ? `${fileName}-${name}` : name;
  const text = decl.getText();
  const native = text.match(/ComponentProps(?:WithRef|WithoutRef)?<"(\w+)">|(\w+)HTMLAttributes</);
  const props = checker.getTypeAtLocation(decl.name).getProperties()
    .map(sym => ({ sym, d: sym.declarations?.find(d => d.getSourceFile().fileName.startsWith(src)) }))
    .filter(({ d }) => d)
    .map(({ sym, d }) => ({
      name: sym.name,
      type: d.type ? d.type.getText() : checker.typeToString(checker.getTypeOfSymbolAtLocation(sym, d)),
      required: !(sym.flags & ts.SymbolFlags.Optional),
      default: defaults.get(sym.name),
      doc: ts.displayPartsToString(sym.getDocumentationComment(checker)),
    }));
  return { name, fileName, key, summary: descriptions[key] ?? (name === fileName ? undefined : summary || undefined) ?? descriptions[fileName] ?? summary, props, native: native && (native[1] ?? native[2].toLowerCase()) };
}

// Whether a file, or a local module it imports, reads the --oz- tokens
function readsTokens(file, seen = new Set()) {
  if (seen.has(file) || !existsSync(join(src, file))) return false;
  seen.add(file);
  const text = readFileSync(join(src, file), 'utf8');
  return text.includes('var(--oz-') || [...text.matchAll(/from\s*['"]\.\/([\w-]+)\.js['"]/g)].some(m => readsTokens(`${m[1]}.ts`, seen) || readsTokens(`${m[1]}.tsx`, seen));
}

function itemMd({ name, key, fileName, summary, props, native }) {
  const group = groupOf(fileName);
  const example = join(root, 'gallery', 'examples', `${fileName}.tsx`);
  const lines = [
    `# ${name}`, '',
    summary, '',
    `- Group: ${group}`,
    `- Import: \`import { ${name} } from "@guynachshon/components/${fileName}";\``,
    `- Copy the source: \`npx github:GuyNachshon/components add ${fileName}\``,
    `- Source: \`src/${fileName}.tsx\``,
    `- Theming: ${readsTokens(`${fileName}.tsx`) ? 'reads the `--oz-` tokens (see DESIGN.md)' : 'fixed colors; does not read the `--oz-` tokens'}`, '',
    '## Props', '',
    '| Name | Type | Default | Description |',
    '| --- | --- | --- | --- |',
    ...props.map(p => `| ${p.name}${p.required ? ' *' : ''} | \`${cell(p.type)}\` | ${p.default ? `\`${cell(p.default)}\`` : ''} | ${cell(p.doc)} |`),
    '',
    '`*` required.' + (native ? ` Also takes every native \`<${native}>\` attribute (\`onClick\`, \`aria-*\`, \`ref\`, …), passed to the root.` : ''),
  ];
  if (existsSync(example)) lines.push('', '## Example', '', 'From the gallery. The data is a shape to copy: replace it with the app\'s own.', '', '```tsx', readFileSync(example, 'utf8').trim(), '```');
  return lines.join('\n') + '\n';
}

const items = names.flatMap(describeFile);
const catalog = [
  '# Catalog', '',
  'Generated by `scripts/build-skill.mjs`. Every component by group. Read `items/<Name>.md` before using one.', '',
  ...groups.flatMap(g => {
    const list = items.filter(i => groupOf(i.fileName) === g);
    return list.length ? [`## ${g}`, '', blurbs[g], '', '| Component | What it is |', '| --- | --- |',
      ...list.map(i => `| [${i.key === i.name ? i.name : `${i.name} (${i.fileName})`}](items/${i.key}.md) | ${cell(i.summary)} |`), ''] : [];
  }),
].join('\n');

const files = new Map([['catalog.md', catalog], ...items.map(i => [join('items', `${i.key}.md`), itemMd(i)])]);
if (process.argv.includes('--check')) {
  const stale = [...files].filter(([f, body]) => !existsSync(join(out, f)) || readFileSync(join(out, f), 'utf8') !== body).map(([f]) => f);
  const extra = existsSync(join(out, 'items')) ? readdirSync(join(out, 'items')).filter(f => !files.has(join('items', f))) : [];
  if (stale.length || extra.length) { console.error(`Stale skill references: ${[...stale, ...extra].slice(0, 10).join(', ')}. Run: node scripts/build-skill.mjs`); process.exit(1); }
} else {
  rmSync(join(out, 'items'), { recursive: true, force: true });
  mkdirSync(join(out, 'items'), { recursive: true });
  for (const [f, body] of files) writeFileSync(join(out, f), body);
  console.log(`Wrote ${files.size} files to skill/references`);
}
