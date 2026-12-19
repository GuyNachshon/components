# AgentTiming

A timing chart with one row per participant showing thinking, tool and waiting segments over seconds, with handoffs between rows and hover inspection.

- Group: Agents
- Import: `import { AgentTiming } from "@guynachshon/components/AgentTiming";`
- Copy the source: `npx github:GuyNachshon/components add AgentTiming`
- Source: `src/AgentTiming.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| participants * | `TimingParticipant[]` |  |  |
| segments * | `TimingSegment[]` |  |  |
| handoffs | `TimingHandoff[]` |  |  |
| now | `number` |  | Relative seconds. Omit now for a completed run; omit segment end while it is active. |
| duration | `number` |  |  |
| title | `string` |  |  |
| onInspect | `(selection:TimingSelection)=>void` |  | Hover/keyboard inspection; receives normalized source records. |
| empty | `ReactNode` |  |  |
| emptyActivity | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useCallback, useState } from 'react';
import {
  AgentTiming,
  type TimingSelection,
  type TimingSegment,
} from '@guynachshon/components/AgentTiming';
const participants = [
  { id: 'research', name: 'Researcher' },
  { id: 'writer', name: 'Writer' },
  { id: 'you', name: 'You', kind: 'person' as const },
];
const segments: TimingSegment[] = [
  { id: 'plan', who: 'research', state: 'thinking', start: 0, end: 6, label: 'Plan the search' },
  { id: 'search', who: 'research', state: 'tool', start: 6, end: 14, label: 'Search sources' },
  { id: 'draft', who: 'writer', state: 'thinking', start: 14, end: 22, label: 'Draft the outline' },
  { id: 'review', who: 'writer', state: 'waiting', start: 22, label: 'Approve the outline' },
];
export default function Example() {
  const [finished, setFinished] = useState(false);
  const [event, setEvent] = useState('Inspect an activity or handoff.');
  const inspect = useCallback(
    (s: TimingSelection) =>
      setEvent(
        s
          ? 'segment' in s
            ? `Activity: ${s.segment.label}`
            : `Handoff: ${s.handoff.label}`
          : 'Inspect an activity or handoff.',
      ),
    [],
  );
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <AgentTiming
        title="Prepare the release guide"
        participants={participants}
        segments={segments.map((s) => (finished && s.id === 'review' ? { ...s, end: 30 } : s))}
        handoffs={[
          { id: 'handoff', from: 'research', to: 'writer', at: 14, label: 'Research notes' },
          { id: 'approval', from: 'writer', to: 'you', at: 22, label: 'Outline approval' },
        ]}
        now={finished ? undefined : 26}
        duration={36}
        onInspect={inspect}
      />
      <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
        <button onClick={() => setFinished(true)}>Complete review</button>
        <button onClick={() => setFinished(false)}>Reset</button>
      </div>
      <p role="status">{event}</p>
    </div>
  );
}
```
