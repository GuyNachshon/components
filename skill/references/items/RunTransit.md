# RunTransit

A progress display for a transfer between two endpoints, showing percent complete, elapsed and remaining time, status, and an optional action button.

- Group: Agents
- Import: `import { RunTransit } from "@guynachshon/components/RunTransit";`
- Copy the source: `npx github:GuyNachshon/components add RunTransit`
- Source: `src/RunTransit.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| from * | `RunTransitEndpoint` |  |  |
| to * | `RunTransitEndpoint` |  |  |
| progress * | `number` |  |  |
| eta | `number` |  |  |
| took | `number` |  |  |
| status | `'running'\|'paused'\|'failed'\|'done'` |  |  |
| agent | `{id:string;name:string}` |  |  |
| title | `string` |  |  |
| icon | `ReactNode` |  |  |
| actionLabel | `string` |  |  |
| onAction | `()=>void` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { RunTransit } from '@guynachshon/components/RunTransit';
export default function Example() {
  const [done, setDone] = useState(false);
  const [opened, setOpened] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <RunTransit
        title="Archive transfer"
        from={{ code: 'Workspace', label: 'Project files' }}
        to={{ code: 'Archive', label: 'Versioned storage' }}
        agent={{ id: 'archiver', name: 'Archiver' }}
        progress={done ? 1 : 0.62}
        eta={45000}
        took={120000}
        status={done ? 'done' : 'running'}
        onAction={() => setOpened(true)}
      />
      <button onClick={() => setDone(true)}>Receive completed transfer</button>
      <output aria-live="polite">{opened ? 'Transfer details opened' : ''}</output>
    </div>
  );
}
```
