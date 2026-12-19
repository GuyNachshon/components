# CommentsPanel

A side panel of comments with author and time, resolve toggles, a field to add comments, and run or undo controls for requested edits.

- Group: Apps
- Import: `import { CommentsPanel } from "@guynachshon/components/CommentsPanel";`
- Copy the source: `npx github:GuyNachshon/components add CommentsPanel`
- Source: `src/CommentsPanel.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| comments * | `PanelComment[]` |  |  |
| currentUser * | `CommentAuthor` |  |  |
| title | `string` |  |  |
| onRunEdit | `(comment:PanelComment)=>void\|Promise<void>` |  |  |
| onUndoEdit | `(comment:PanelComment)=>void\|Promise<void>` |  |  |
| onAdd | `(comment:PanelComment)=>void` |  |  |
| onResolve | `(comment:PanelComment,resolved:boolean)=>void` |  |  |
| onClose | `()=>void` |  |  |
| now | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { CommentsPanel, type PanelComment } from '@guynachshon/components/CommentsPanel';
const initial: PanelComment[] = [
  {
    id: 'question',
    author: { name: 'Sam' },
    createdAt: 1700000000000,
    text: 'Can we include a migration example?',
  },
  {
    id: 'edit',
    author: { name: 'Jo' },
    createdAt: 1700000060000,
    text: '/edit Shorten the introduction.',
  },
];
export default function Example() {
  const [comments, setComments] = useState(initial),
    [message, setMessage] = useState('No edit requested');
  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <CommentsPanel
        comments={comments}
        currentUser={{ name: 'You' }}
        now={1700000120000}
        onAdd={(comment) => setComments((c) => [comment, ...c])}
        onRunEdit={(comment) => setMessage(`Applied ${comment.id}`)}
        onUndoEdit={(comment) => setMessage(`Undid ${comment.id}`)}
        onResolve={(comment, resolved) =>
          setComments((c) => c.map((x) => (x.id === comment.id ? { ...x, resolved } : x)))
        }
      />
      <output>{message}</output>
    </div>
  );
}
```
