# CriticalPath

A lane timeline of dependent spans that highlights the critical path, where editing a duration or lane shows the new end time.

- Group: Agents
- Import: `import { CriticalPath } from "@guynachshon/components/CriticalPath";`
- Copy the source: `npx github:GuyNachshon/components add CriticalPath`
- Source: `src/CriticalPath.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| lanes * | `CriticalLane[]` |  |  |
| spans * | `CriticalSpan[]` |  |  |
| title | `string` |  |  |
| step | `number` | `500` |  |
| hint | `string` |  |  |
| onChange | `(change:CriticalPathChange)=>void` |  |  |
| formatDuration | `(milliseconds:number)=>string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { CriticalPath, type CriticalSpan } from '@guynachshon/components/CriticalPath';
const spans: CriticalSpan[] = [
  { id: 'research', name: 'Research', lane: 'researcher', duration: 4000, start: 0 },
  { id: 'draft', name: 'Draft', lane: 'writer', duration: 6000, deps: ['research'] },
  { id: 'review', name: 'Review', lane: 'researcher', duration: 2000, deps: ['draft'] },
];
const lanes = [
  { id: 'researcher', name: 'Researcher' },
  { id: 'writer', name: 'Writer' },
];
export default function Example() {
  const [event, setEvent] = useState('Adjust a duration to explore the run.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <CriticalPath
        lanes={lanes}
        spans={spans}
        title="Review workflow"
        onChange={(change) => setEvent(`What-if duration: ${change.end}ms`)}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
