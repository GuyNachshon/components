# PromptHistory

A branching list of prompt turns where each prompt can be edited or opened, showing files, cost, and a read-only in-progress edit draft.

- Group: AI & models
- Import: `import { PromptHistory } from "@guynachshon/components/PromptHistory";`
- Copy the source: `npx github:GuyNachshon/components add PromptHistory`
- Source: `src/PromptHistory.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| turns * | `PromptTurn[]` |  |  |
| head | `string` |  |  |
| onEdit | `(turn:PromptTurn,prompt:string)=>void` |  |  |
| onOpen | `(turn:PromptTurn)=>void` |  |  |
| draft | `{id:string;text:string}\|null` |  |  |
| agent | `{id:string;name:string}` |  |  |
| chat | `string` |  |  |
| fileIcon | `(file:string)=>ReactNode` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { PromptHistory, type PromptTurn } from '@guynachshon/components/PromptHistory';
const initial: PromptTurn[] = [
  { id: 'first', prompt: 'Draft a project update', status: 'done', files: ['project-notes.md'] },
  { id: 'second', parent: 'first', prompt: 'Make it shorter', status: 'done', cost: 0.02 },
  {
    id: 'third',
    parent: 'first',
    prompt: 'Include the next milestone',
    status: 'done',
    cost: 0.03,
  },
];
export default function Example() {
  const [turns, setTurns] = useState(initial);
  const [head, setHead] = useState('third');
  const [event, setEvent] = useState('Edit the active prompt or reopen another version.');
  return (
    <div style={{ width: '100%', maxWidth: 800 }}>
      <PromptHistory
        turns={turns}
        head={head}
        chat="Project update"
        onEdit={(turn, prompt) => {
          const id = `turn-${turns.length + 1}`;
          setTurns((t) => [...t, { id, parent: turn.parent, prompt, status: 'writing' }]);
          setHead(id);
          setEvent(`New version: ${prompt}`);
        }}
        onOpen={(turn) => {
          setHead(turn.id);
          setEvent(`Opened ${turn.prompt}`);
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
