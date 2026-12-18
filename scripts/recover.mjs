import ts from 'typescript';
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Parse downloaded modules as data; never execute them to extract source.
export function extractSource(text) {
  const ast = ts.createSourceFile('asset.js', text, ts.ScriptTarget.Latest, true);
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      const value = declaration.initializer;
      if (value && (ts.isNoSubstitutionTemplateLiteral(value) || ts.isStringLiteral(value)) && /export\s/.test(value.text)) return value.text;
    }
  }
  return null;
}

export function describe(source) {
  const ast = ts.createSourceFile('component.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = [], imports = [], types = [];
  for (const node of ast.statements) {
    if (ts.isImportDeclaration(node)) imports.push(node.moduleSpecifier.text);
    if (!node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
    if (node.name) { names.push(node.name.text); if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) types.push(node.name.text); }
    if (ts.isVariableStatement(node)) names.push(...node.declarationList.declarations.map(d => d.name.getText(ast)));
  }
  return { names, imports, types };
}

export async function recover() {
  const output = '.recovered';
  // Never overwrite maintained sources or an earlier recovery.
  await mkdir(output);
  const inventory = [], seen = new Map();
  for (const file of (await readdir('components')).sort()) {
    const text = await readFile(`components/${file}`, 'utf8');
    const source = /_component.*\.js$/.test(file) ? extractSource(text) : null;
    if (!source) {
      inventory.push({ file, status: /_component.*\.js$/.test(file) ? 'blocked' : 'supporting', reason: /_component.*\.js$/.test(file) ? 'Compiled asset without embedded editable source; original chunk dependencies are incomplete.' : 'Downloaded demo or stylesheet; retained as reference.' });
      continue;
    }
    const { names, imports, types } = describe(source);
    const name = names.find(n => /^[A-Z]/.test(n) && !/(Props|Type|Size|Variant|Item|Options|State|Pattern|Model)$/.test(n)) ?? names[0];
    let component = source.match(/export (?:function|const) ([A-Z]\w*)/)?.[1] ?? name;
    if (!component) throw new Error(`No component export in ${file}`);
    if (seen.has(source)) { inventory.push({ file, status: 'duplicate', component: seen.get(source) }); continue; }
    if (inventory.some(i => i.component === component && i.status === 'included')) component += file.includes('.clean-') ? 'Clean' : 'Original';
    if (inventory.some(i => i.component === component && i.status === 'included')) throw new Error(`Duplicate name: ${component}`);
    seen.set(source, component);
    await writeFile(`${output}/${component}.tsx`, source);
    inventory.push({ file, status: 'included', component, exports: names, imports, types });
  }
  await writeFile(`${output}/inventory.json`, JSON.stringify(inventory, null, 2) + '\n');
  const included = inventory.filter(i => i.status === 'included');
  const exported = new Set();
  await writeFile(`${output}/index.ts`, included.map(i => {
    const names = i.exports.map(name => { const alias = exported.has(name) ? `${i.component}${name}` : name; exported.add(alias); return `${i.types.includes(name) ? "type " : ""}${name === alias ? name : `${name} as ${alias}`}`; });
    return `export { ${names.join(', ')} } from './${i.component}.js';`;
  }).join('\n') + '\n');
  console.log(JSON.stringify({ counts: Object.fromEntries(['included','duplicate','blocked','supporting'].map(s => [s, inventory.filter(i => i.status === s).length])), dependencies: [...new Set(included.flatMap(i => i.imports))], components: included.map(i=>i.component) }, null, 2));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await recover();
