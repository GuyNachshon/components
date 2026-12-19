# CodeBlock

A code panel with a file name header, copy button, optional line numbers, highlighted lines, wrapping, a max height, and coloring for common languages.

- Group: Layout
- Import: `import { CodeBlock } from "@guynachshon/components/CodeBlock";`
- Copy the source: `npx github:GuyNachshon/components add CodeBlock`
- Source: `src/CodeBlock.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| code * | `string` |  | The code – copied exactly as given |
| language | `string` |  | ts, tsx, js, jsx, json, bash, sh, python … – colors the code when known, otherwise plain text |
| filename | `string` |  | Shown in the header, e.g. "agent.config.ts" – without it the header names the language |
| showLineNumbers | `boolean` | `false` | Numbers in front of every line, they stay in place while the code scrolls sideways |
| highlightLines | `number[]` |  | Lines to mark, counted from 1 – e.g. [3, 4, 5] |
| wrap | `boolean` | `false` | Long lines wrap instead of scrolling sideways |
| maxHeight | `number \| string` |  | After this height the code scrolls inside, e.g. 320 or "40vh" |
| copyable | `boolean` | `true` | The copy button in the header |
| onCopy | `(code: string) => void` |  | Called after the code was copied – e.g. for a toast |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { CodeBlock } from '@guynachshon/components/CodeBlock';

export default function Example() {
  return (
    <CodeBlock
      language="tsx"
      filename="app.tsx"
      code={'import { Button } from "@guynachshon/components";'}
    />
  );
}
```
