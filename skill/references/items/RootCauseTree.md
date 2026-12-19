# RootCauseTree

A failure investigation tree of hypotheses with AND or OR gates, status per node, confirmed paths, keyboard navigation, and an evidence inspector.

- Group: Oversight
- Import: `import { RootCauseTree } from "@guynachshon/components/RootCauseTree";`
- Copy the source: `npx github:GuyNachshon/components add RootCauseTree`
- Source: `src/RootCauseTree.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| failure * | `RootCauseNode` |  |  |
| title | `string` |  |  |
| onAction | `(node:RootCauseNode,action:'retry'\|'fix')=>void` |  |  |
| formatTime | `(milliseconds:number)=>string` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { RootCauseTree, type RootCauseNode } from '@guynachshon/components/RootCauseTree';
const failure: RootCauseNode = {
  id: 'build',
  title: 'Build failed',
  detail: 'One failing check',
  files: ['build.log'],
  gate: 'or',
  children: [
    {
      id: 'config',
      title: 'Missing configuration',
      status: 'confirmed',
      at: 32000,
      files: ['config.ts'],
      verdict: 'The build requires an output directory.',
      evidence: {
        kind: 'Log',
        source: 'build.log',
        content: 'Expected outputDir to be a non-empty string.',
      },
    },
    {
      id: 'dependency',
      title: 'Dependency unavailable',
      status: 'ruled-out',
      at: 21000,
      verdict: 'All dependencies were found.',
      files: ['package.json'],
    },
  ],
};
export default function Example() {
  const [action, setAction] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <RootCauseTree
        failure={failure}
        onAction={(node, action) => setAction(`${action} requested for ${node.title}`)}
      />
      <output aria-live="polite">{action}</output>
    </div>
  );
}
```
