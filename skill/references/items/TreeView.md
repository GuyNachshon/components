# TreeView

A nested list of folders and files or any hierarchy with expandable branches, single row selection, level guides, and full keyboard navigation.

- Group: Layout
- Import: `import { TreeView } from "@guynachshon/components/TreeView";`
- Copy the source: `npx github:GuyNachshon/components add TreeView`
- Source: `src/TreeView.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `TreeNode[]` |  |  |
| expanded | `string[]` |  | Controlled: the ids of the open branches |
| defaultExpanded | `string[]` |  | Uncontrolled: the branches open at the start |
| onExpandedChange | `(expanded: string[]) => void` |  |  |
| selected | `string \| null` |  | Controlled: the id of the selected row, or null for none |
| defaultSelected | `string \| null` | `null` | Uncontrolled: the row selected at the start |
| onSelect | `(id: string, node: TreeNode) => void` |  | A row was picked – by a click, Enter or Space |
| guides | `boolean` | `true` | Thin vertical lines that show each level – on by default |
| emptyText | `string` | `"Empty"` | Shown inside an open branch without children |
| aria-label | `string` |  |  |
| aria-labelledby | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { TreeView } from '@guynachshon/components/TreeView';

export default function Example() {
  return (
    <TreeView
      aria-label="Files"
      defaultExpanded={['src']}
      items={[
        {
          id: 'src',
          label: 'Source',
          children: [
            { id: 'app', label: 'App.tsx' },
            { id: 'styles', label: 'styles.css' },
          ],
        },
        { id: 'readme', label: 'README.md' },
      ]}
    />
  );
}
```
