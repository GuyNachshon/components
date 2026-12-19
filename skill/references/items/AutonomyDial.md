# AutonomyDial

A dial for choosing how much an agent may do alone, with actions grouped by risk and pinned actions that always ask.

- Group: Oversight
- Import: `import { AutonomyDial } from "@guynachshon/components/AutonomyDial";`
- Copy the source: `npx github:GuyNachshon/components add AutonomyDial`
- Source: `src/AutonomyDial.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| actions * | `AutonomyDialAction[]` |  |  |
| level | `AutonomyDialLevel` |  |  |
| defaultLevel | `AutonomyDialLevel` |  |  |
| onLevelChange | `(level:AutonomyDialLevel)=>void` |  |  |
| pinned | `string[]` |  |  |
| defaultPinned | `string[]` |  |  |
| onPinnedChange | `(ids:string[])=>void` |  |  |
| title | `string` |  |  |
| subtitle | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  AutonomyDial,
  type AutonomyDialAction,
  type AutonomyDialLevel,
} from '@guynachshon/components/AutonomyDial';
const actions: AutonomyDialAction[] = [
  { id: 'read', label: 'Read project notes', risk: 'safe', detail: 'View shared documents' },
  { id: 'draft', label: 'Prepare a draft', risk: 'safe', detail: 'Create a local draft' },
  { id: 'send', label: 'Send a message', risk: 'risky', detail: 'Deliver to the project team' },
  {
    id: 'delete',
    label: 'Delete a document',
    risk: 'destructive',
    detail: 'Remove from the workspace',
  },
];
export default function Example() {
  const [level, setLevel] = useState<AutonomyDialLevel>(1),
    [pinned, setPinned] = useState<string[]>(['delete']),
    [message, setMessage] = useState('No action yet');
  return (
    <>
      <AutonomyDial
        actions={actions}
        level={level}
        pinned={pinned}
        onLevelChange={(value) => {
          setLevel(value);
          setMessage(`Level: ${value}`);
        }}
        onPinnedChange={(ids) => {
          setPinned(ids);
          setMessage(`Pinned: ${ids.join(',') || 'none'}`);
        }}
      />
      <p role="status">{message}</p>
    </>
  );
}
```
