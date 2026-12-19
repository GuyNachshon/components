# DiffTimeline

A timeline of an agent's file edits during a run, showing added and removed line counts per edit, with expandable diffs and live updating.

- Group: Oversight
- Import: `import { DiffTimeline } from "@guynachshon/components/DiffTimeline";`
- Copy the source: `npx github:GuyNachshon/components add DiffTimeline`
- Source: `src/DiffTimeline.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agent * | `{id:string;name:string}` |  |  |
| context | `string` |  |  |
| edits * | `DiffTimelineEdit[]` |  |  |
| elapsed | `number` |  |  |
| duration | `number` |  |  |
| live | `boolean` |  |  |
| maxRows | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { DiffTimeline, type DiffTimelineEdit } from '@guynachshon/components/DiffTimeline';
const initial: DiffTimelineEdit[] = [
  {
    at: 10,
    file: 'src/App.tsx',
    added: 24,
    removed: 8,
    diff: [
      { kind: 'del', text: 'return <OldView />;' },
      { kind: 'add', text: 'return <Dashboard />;' },
    ],
  },
  {
    at: 35,
    file: 'src/theme.css',
    added: 42,
    removed: 12,
    diff: [{ kind: 'add', text: '--surface: #fff;' }],
  },
  {
    at: 60,
    file: 'src/App.tsx',
    added: 6,
    removed: 3,
    diff: [{ kind: 'add', text: 'aria-label="Dashboard"' }],
  },
];
export default function Example() {
  const [edits, setEdits] = useState(initial);
  return (
    <div style={{ width: '100%' }}>
      <DiffTimeline
        agent={{ id: 'editor', name: 'Editor' }}
        context="Dashboard update"
        edits={edits}
        elapsed={90}
        duration={120}
      />
      <button
        type="button"
        disabled={edits.length > 3}
        onClick={() =>
          setEdits([
            ...edits,
            {
              at: 80,
              file: 'src/Empty.tsx',
              added: 12,
              removed: 0,
              diff: [{ kind: 'add', text: 'export function Empty() { return null; }' }],
            },
          ])
        }
      >
        Add recorded edit
      </button>
    </div>
  );
}
```
