# AgentTimeSplit

A segmented bar and legend splitting a run's time into categories such as planning, tools and waiting, with inspectable shares and an action button.

- Group: Agents
- Import: `import { AgentTimeSplit } from "@guynachshon/components/AgentTimeSplit";`
- Copy the source: `npx github:GuyNachshon/components add AgentTimeSplit`
- Source: `src/AgentTimeSplit.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| slices * | `TimeSlice[]` |  |  |
| live | `boolean` |  |  |
| ticks | `number` |  |  |
| title | `string` |  |  |
| icon | `ReactNode` |  |  |
| actionLabel | `string` |  |  |
| onAction | `()=>void` |  |  |
| formatDuration | `(milliseconds:number)=>string` |  |  |
| emptyLabel | `string` |  |  |
| otherLabel | `(count:number)=>string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentTimeSplit } from '@guynachshon/components/AgentTimeSplit';
export default function Example() {
  const [extra, setExtra] = useState(false),
    [message, setMessage] = useState('Select a segment to inspect its share');
  return (
    <div style={{ maxWidth: 640, width: '100%', display: 'grid', gap: 16 }}>
      <AgentTimeSplit
        title="Release run"
        slices={[
          { id: 'think', label: 'Planning', ms: 24000 },
          { id: 'tools', label: 'Tools', ms: 18000 },
          { id: 'wait', label: 'Waiting', ms: 8000 },
          ...(extra
            ? [
                { id: 'review', label: 'Review', ms: 6000 },
                { id: 'write', label: 'Writing', ms: 4000 },
              ]
            : []),
        ]}
        actionLabel="Inspect run"
        onAction={() => setMessage('Opened release run')}
      />
      <output aria-live="polite">{message}</output>
      <button onClick={() => setExtra((x) => !x)}>Toggle detailed categories</button>
    </div>
  );
}
```
