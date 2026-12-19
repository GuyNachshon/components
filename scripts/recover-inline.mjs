import ts from 'typescript';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Resolve symbols, not identifier text: minified function parameters reuse top-level names.
export function extractImplementation(source, entry, externalModules = []) {
  const filename = '/original.js';
  const host = ts.createCompilerHost({ allowJs: true, noLib: true });
  host.getSourceFile = name => name === filename ? ts.createSourceFile(name, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS) : undefined;
  const program = ts.createProgram([filename], { allowJs: true, noLib: true, noResolve: true }, host);
  const ast = program.getSourceFile(filename), checker = program.getTypeChecker();
  const declarations = new Map(), imports = new Map();
  for (const statement of ast.statements) {
    if (ts.isImportDeclaration(statement)) {
      for (const specifier of statement.importClause?.namedBindings?.elements ?? []) imports.set(checker.getSymbolAtLocation(specifier.name), statement.moduleSpecifier.text);
    }
    for (const node of ts.isVariableStatement(statement) ? statement.declarationList.declarations : ts.isFunctionDeclaration(statement) ? [statement] : []) {
      if (node.name && ts.isIdentifier(node.name)) declarations.set(checker.getSymbolAtLocation(node.name), node);
    }
  }
  const root = [...declarations.values()].find(node => node.name.text === entry);
  if (!root) throw new Error(`Missing implementation: ${entry}`);
  const selected = new Set(), runtime = new Map();
  function collect(node) {
    if (selected.has(node)) return;
    selected.add(node);
    if (ts.isVariableDeclaration(node) && node.initializer && ts.isCallExpression(node.initializer)) {
      const module = imports.get(checker.getSymbolAtLocation(node.initializer.expression));
      if (module && /\/(react-|jsx-runtime-)/.test(module)) {
        runtime.set(node, module.includes('jsx-runtime') ? 'react/jsx-runtime' : 'react');
        return;
      }
    }
    function visit(child) {
      if (ts.isIdentifier(child)) {
        const symbol = checker.getSymbolAtLocation(child);
        if (imports.has(symbol) && !externalModules.includes(imports.get(symbol))) throw new Error(`Unresolved external dependency: ${imports.get(symbol)}`);
        const dependency = declarations.get(symbol);
        if (dependency) collect(dependency);
      }
      ts.forEachChild(child, visit);
    }
    ts.forEachChild(node, visit);
  }
  collect(root);
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
  const chunks = [];
  for (const node of declarations.values()) {
    if (!selected.has(node)) continue;
    if (runtime.has(node)) chunks.push(`import * as ${node.name.text} from '${runtime.get(node)}';`);
    else chunks.push(printer.printNode(ts.EmitHint.Unspecified, ts.isVariableDeclaration(node) ? ts.factory.createVariableStatement(undefined, ts.factory.createVariableDeclarationList([node], node.parent.flags & ts.NodeFlags.BlockScoped)) : node, ast));
  }
  return chunks.join('\n').replaceAll('--aui-', '--oz-') + `\nexport { ${entry} as render };\n`;
}

export const recoveries = [
  { component: 'AgentHandoff', file: '21c485fadb_demo.clean-DRFPU4Aa.js', entry: 'T', helper: 'agent-handoff-original' },
  { component: 'AgentActivityLog', file: '38ca07ed43_demo.clean-D7K-mPh2.js', entry: 'D', helper: 'agent-activity-log-original' },
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const item of recoveries) {
    const source = await readFile(`components/${item.file}`, 'utf8');
    let recovered = extractImplementation(source, item.entry);
    if (item.component === 'AgentHandoff') {
      recovered = recovered.replace('onRestore: b, className: x })', 'onRestore: b, className: x, style, formatCost = _ })')
        .replace('style: { "--n": R }', 'style: { "--n": R, ...style }')
        .replace('_(e.cost)', 'formatCost(e.cost)').replace('m.format(e.cost)', 'd')
        .replace('onDoubleClick: () => n && A(', '"aria-keyshortcuts": n ? "Shift+Enter" : undefined, onKeyDown: event => { if (event.shiftKey && event.key === "Enter" && n) { event.preventDefault(); A(k?.hand === e.key ? null : { hand: e.key, task: n.id, after: t }); } }, onDoubleClick: () => n && A(')
        .replace('let n = ge(e.clientX, e.clientY, t.after);', 'let n = e.type === "pointercancel" ? undefined : ge(e.clientX, e.clientY, t.after);');
    } else {
      recovered = recovered.replace('className: C })', 'className: C, style })')
        .replace('className: [`ui-aalc`, C].filter(Boolean).join(` `), children:', 'className: [`ui-aalc`, C].filter(Boolean).join(` `), style, children:');
    }
    await writeFile(`src/${item.helper}.ts`, '// @ts-nocheck\n// Generated from the supplied bundle; public props are typed in ' + item.component + '.tsx.\n"use client";\n' + recovered);
    console.log(`Recovered ${item.component} without demo fixtures or simulation.`);
  }
}
