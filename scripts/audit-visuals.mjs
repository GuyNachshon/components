import { readFile, writeFile } from 'node:fs/promises';
import ts from 'typescript';
import { pathToFileURL } from 'node:url';
import { extractSource } from './recover.mjs';

export function styles(source) {
  const ast = ts.createSourceFile('component.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const chunks = [];
  function visit(node) {
    const text = ts.isTemplateExpression(node) ? node.getText(ast) : (ts.isNoSubstitutionTemplateLiteral(node) || ts.isStringLiteral(node)) ? node.text : '';
    if (/\.(ui-|oz-)/.test(text) && text.includes('{')) chunks.push(text.replaceAll('--aui-', '--oz-').trim());
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return chunks.join('\n');
}
async function audit() {
const inventory = JSON.parse(await readFile('docs/inventory.json', 'utf8'));
const report = [];
for (const item of inventory.filter(item => item.status === 'included')) {
  const current = styles(await readFile(`src/${item.component}.tsx`, 'utf8'));
  let original = null;
  if (!item.origin) original = styles(extractSource(await readFile(`components/${item.file}`, 'utf8')));
  const shared = item.origin ? styles(await readFile('src/appearance.ts', 'utf8')) + styles(await readFile('src/agent-shared.ts', 'utf8')) : '';
  const tokens = [...new Set((current + shared).match(/--(?:ui|oz)-[a-zA-Z0-9-]+/g) ?? [])].sort();
  report.push({ component: item.component, origin: item.origin ?? 'recovered', reference: item.origin ? null : `components/${item.file}`, originalCssPreserved: original == null ? null : current === original, tokens });
}
if (!process.argv.includes('--check')) await writeFile('docs/visual-audit.json', JSON.stringify(report, null, 2) + '\n');
const originals = report.filter(item => item.origin === 'recovered');
console.log(`${originals.filter(item => item.originalCssPreserved).length}/${originals.length} recovered CSS baselines preserved; ${report.length - originals.length} additions; ${report.length} modules catalogued.`);
if (originals.some(item => !item.originalCssPreserved)) process.exitCode = 1;

}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await audit();
