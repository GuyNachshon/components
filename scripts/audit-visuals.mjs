import { readFile, writeFile } from 'node:fs/promises';
import ts from 'typescript';
import { pathToFileURL } from 'node:url';
import { extractSource } from './recover.mjs';
import { extractImplementation, recoveries } from './recover-inline.mjs';

export function styles(source) {
  const ast = ts.createSourceFile('component.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const chunks = [];
  function visit(node) {
    const text = ts.isTemplateExpression(node) ? node.getText(ast) : (ts.isNoSubstitutionTemplateLiteral(node) || ts.isStringLiteral(node)) ? node.text : '';
    if (/\.(ui-|oz-)/.test(text) && /[a-z-]+\s*:\s*[^;{}]+[;}]/i.test(text)) chunks.push(text.replaceAll('--aui-', '--oz-').trim());
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return chunks.join('\n');
}
// Rules are split at closing braces; nested blocks split the same way on both sides, so set comparison stays fair.
const rules = css => new Set(css.split(/(?<=\})/).map(rule => rule.trim()).filter(Boolean));
// Preserved means every original rule survives; added rules (such as motion-off overrides) are counted, not rejected.
export function compare(original, current) {
  const before = rules(original), after = rules(current);
  return { preserved: [...before].every(rule => after.has(rule)), added: [...after].filter(rule => !before.has(rule)).length };
}
async function audit() {
const inventory = JSON.parse(await readFile('docs/inventory.json', 'utf8'));
const report = [];
for (const item of inventory.filter(item => item.status === 'included')) {
  let current = styles(await readFile(item.implementation ?? `src/${item.component}.tsx`, 'utf8'));
  let original = null;
  const inline = item.sourceEntry ? { entry: item.sourceEntry } : recoveries.find(entry => entry.component === item.component);
  if (inline) original = styles(extractImplementation(await readFile(`components/${item.file}`, 'utf8'), inline.entry, (item.sourceDependencies ?? []).map(dep => dep.module)));
  for (const dep of item.sourceDependencies ?? []) {
    original += styles(extractImplementation(await readFile(`components/${dep.file}`, 'utf8'), dep.entry));
    current += styles(await readFile(dep.implementation, 'utf8'));
  }
  if (!item.origin) original = styles(extractSource(await readFile(`components/${item.file}`, 'utf8')));
  if (item.origin?.startsWith('recovered') && original == null) throw new Error(`${item.component}: recovered implementations require sourceEntry metadata for an original CSS comparison.`);
  const shared = item.origin ? styles(await readFile('src/ui-kit.ts', 'utf8')) + styles(await readFile('src/agent-shared.ts', 'utf8')) : '';
  const tokens = [...new Set((current + shared).match(/--(?:ui|oz)-[a-zA-Z0-9-]+/g) ?? [])].sort();
  report.push({ component: item.component, origin: inline ? 'recovered' : item.origin ?? 'recovered', reference: item.origin && !inline ? null : `components/${item.file}`, ...(original == null ? { originalCssPreserved: null } : (({ preserved, added }) => ({ originalCssPreserved: preserved, addedRules: added }))(compare(original, current))), tokens, ...(item.cssChanges ? { cssChanges: item.cssChanges } : {}) });
}
if (!process.argv.includes('--check')) await writeFile('docs/visual-audit.json', JSON.stringify(report, null, 2) + '\n');
const originals = report.filter(item => item.origin === 'recovered');
console.log(`${originals.filter(item => item.originalCssPreserved).length}/${originals.length} recovered CSS baselines preserved; ${report.length - originals.length} additions; ${report.length} modules catalogued.`);
// A documented cssChanges note on the inventory entry is the only accepted reason for a lost original rule.
const lost = originals.filter(item => !item.originalCssPreserved && !item.cssChanges);
if (lost.length) { console.error(`Original CSS changed without a cssChanges note: ${lost.map(item => item.component).join(', ')}`); process.exitCode = 1; }

}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await audit();
