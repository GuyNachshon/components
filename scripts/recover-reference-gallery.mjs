import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import ts from 'typescript';
import { pathToFileURL } from 'node:url';

export function inspectReference(source, filename = 'reference.js') {
  const ast = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const imports = ast.statements.filter(ts.isImportDeclaration);
  const styles = new Set();
  function visit(node) {
    if (ts.isPropertyAssignment(node) && node.name.getText(ast) === 'href' && (ts.isStringLiteral(node.initializer) || ts.isNoSubstitutionTemplateLiteral(node.initializer)) && node.initializer.text.startsWith('ui-')) styles.add(node.initializer.text);
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return { imports, styles: [...styles], ast };
}

async function recover() {
  const inventory = JSON.parse(await readFile('docs/inventory.json', 'utf8'));
  const represented = new Set();
  for (const item of inventory.filter(item => item.status === 'included')) {
    const source = await readFile(item.implementation ?? `src/${item.component}.tsx`, 'utf8');
    for (const match of source.matchAll(/href[:=]\s*["'`]([^"'`]+)["'`]/g)) represented.add(match[1]);
  }
  const catalog = [];
  const assets = await readdir('components');
  const sheets = await Promise.all(assets.filter(file => file.endsWith('.css')).map(async file => ({ file, css: await readFile(`components/${file}`, 'utf8') })));
  const byName = new Map(assets.map(file => [file.replace(/^[^_]+_/, ''), file]));
  const loaded = new Map(), written = new Set();
  const runtime = path => /^\.\/(react-BkAXpnfr|jsx-runtime-CTsRTJUX)\.js$/.test(path);
  async function load(file) {
    if (!loaded.has(file)) {
      const source = await readFile(`components/${file}`, 'utf8');
      loaded.set(file, { file, source, ...inspectReference(source, file) });
    }
    return loaded.get(file);
  }
  async function graph(file, seen = new Set()) {
    if (seen.has(file)) return [];
    seen.add(file);
    const info = await load(file), nodes = [info];
    for (const node of info.imports) {
      const path = node.moduleSpecifier.text;
      if (runtime(path)) continue;
      const dependency = byName.get(path.replace('./', ''));
      if (!dependency) return null;
      const children = await graph(dependency, seen);
      if (!children) return null;
      nodes.push(...children);
    }
    return nodes;
  }
  function rewrite(info, root = false) {
    let recovered = info.source;
    for (const node of [...info.imports].reverse()) {
      const path = node.moduleSpecifier.text;
      let replacement;
      if (runtime(path)) {
        const module = path.includes('jsx-runtime') ? 'react/jsx-runtime' : 'react';
        const alias = node.importClause.namedBindings.elements[0].name.text;
        replacement = `import * as original_${alias} from '${module}'; const ${alias} = () => original_${alias};`;
      } else {
        replacement = node.getText(info.ast).replace(node.moduleSpecifier.getText(info.ast), JSON.stringify(`./${root ? 'modules/' : ''}${byName.get(path.replace('./', ''))}`));
      }
      recovered = recovered.slice(0, node.getStart(info.ast)) + replacement + recovered.slice(node.end);
    }
    return recovered.replaceAll('--aui-', '--oz-').replace(/affectui/gi, 'Example');
  }
  await mkdir('gallery/originals/modules', { recursive: true });
  for (const file of (await readdir('components')).filter(file => /_demo.*\.js$/.test(file)).sort()) {
    const nodes = await graph(file);
    if (!nodes) continue;
    const styles = [...new Set(nodes.flatMap(node => node.styles))];
    if (!styles.length || styles.every(style => represented.has(style))) continue;
    let component = styles[0].replace(/^ui-/, '').replace(/-clean$/, '').split('-').map(word => word[0].toUpperCase() + word.slice(1)).join('');
    // A promoted original has its own configurable library example. Keep
    // unrelated same-name additions (such as AgentPlan) as separate references.
    if (inventory.some(item => item.status === 'included' && item.origin?.startsWith('recovered') && (item.component === component || item.referenceDemo === file))) continue;
    if (inventory.some(item => item.status === 'included' && item.component === component)) component += 'Original';
    const source = nodes.map(node => node.source).join('\n');
    let recovered = rewrite(nodes[0], true);
    for (const node of nodes.slice(1)) {
      if (!written.has(node.file)) {
        await writeFile(`gallery/originals/modules/${node.file}`, rewrite(node));
        written.add(node.file);
      }
    }
    styles.forEach(style => represented.add(style));
    const matching = sheets.filter(sheet => [...sheet.css.matchAll(/\.([a-zA-Z][\w-]*-demo)\b/g)].some(match => source.includes(match[1])));
    if (matching.length) {
      const css = matching.map(sheet => sheet.css).join('\n').replaceAll('--aui-', '--oz-').replace(/affectui/gi, 'Example');
      await writeFile(`gallery/originals/${component}.css`, css);
      recovered = `import './${component}.css';\n${recovered}`;
    }
    recovered = recovered.replaceAll('--aui-', '--oz-').replace(/affectui/gi, 'Example');
    await writeFile(`gallery/originals/${component}.jsx`, `// Original reference demo, including sample data. Not a library export.\n${recovered}\n`);
    catalog.push({ component, file, styles, dependencies: nodes.slice(1).map(node => node.file), css: matching.map(sheet => sheet.file), status: 'reference-only' });
    const item = inventory.find(item => item.file === file);
    Object.assign(item, { status: 'reference-only', component, reason: 'Original demo available in gallery. Typed, configurable library API not yet recovered.' });
  }
  if (new Set(catalog.map(item => item.component)).size !== catalog.length) throw new Error('Duplicate reference component name');
  for (const item of inventory.filter(item => item.status === 'blocked' || item.status === 'pending-api')) {
    const { imports } = inspectReference(await readFile(`components/${item.file}`, 'utf8'), item.file);
    if (imports.every(node => /^\.\/(react-BkAXpnfr|jsx-runtime-CTsRTJUX)\.js$/.test(node.moduleSpecifier.text))) {
      item.status = 'pending-api';
      item.reason = 'Compiled implementation uses only React runtimes; editable API recovery is pending, not blocked by missing runtime chunks.';
    }
  }
  await writeFile('docs/reference-catalog.json', JSON.stringify(catalog, null, 2) + '\n');
  await writeFile('docs/inventory.json', JSON.stringify(inventory, null, 2) + '\n');
  console.log(`${catalog.length} omitted original demos restored as reference previews.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await recover();
