# AgentOverlapMap

A map of conflicts where agents owned by different people touch the same file, task or topic, showing severity and both sides.

- Group: Agents
- Import: `import { AgentOverlapMap } from "@guynachshon/components/AgentOverlapMap";`
- Copy the source: `npx github:GuyNachshon/components add AgentOverlapMap`
- Source: `src/AgentOverlapMap.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| people * | `OverlapPerson[]` |  |  |
| conflicts * | `AgentOverlap[]` |  |  |
| harnesses | `Record<string,OverlapHarness>` |  |  |
| selectedPersonId | `string\|null` |  |  |
| selectedConflictId | `string\|null` |  |  |
| highlightedConflictId | `string\|null` |  |  |
| onSelectPerson | `(id:string\|null)=>void` |  |  |
| onSelectConflict | `(id:string\|null)=>void` |  |  |
| onHighlightConflict | `(id:string\|null)=>void` |  |  |
| height | `number` |  |  |
| title | `string` |  |  |
| empty | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  AgentOverlapMap,
  type AgentOverlap,
  type OverlapPerson,
} from '@guynachshon/components/AgentOverlapMap';
const people: OverlapPerson[] = [
  { id: 'mira', name: 'Mira Chen', note: 'Owns the settings experience.' },
  { id: 'leo', name: 'Leo Park', note: 'Owns the release workflow.' },
  { id: 'sam', name: 'Sam Bell', note: 'Maintains shared documentation.' },
  { id: 'nia', name: 'Nia West' },
];
const initialConflicts: AgentOverlap[] = [
  {
    id: 'settings',
    label: 'Same file',
    title: 'Two agents are updating the settings form.',
    severity: 'high',
    sides: [
      { personId: 'mira', agentName: 'Builder' },
      { personId: 'leo', agentName: 'Reviewer' },
    ],
  },
  {
    id: 'release',
    label: 'Shared task',
    title: 'Both agents are preparing the release checklist.',
    severity: 'medium',
    sides: [
      { personId: 'leo', agentName: 'Planner' },
      { personId: 'sam', agentName: 'Writer' },
    ],
  },
  {
    id: 'guide',
    label: 'Related work',
    title: 'The configuration guide references the settings form.',
    severity: 'low',
    sides: [
      { personId: 'mira', agentName: 'Builder' },
      { personId: 'sam', agentName: 'Writer' },
    ],
  },
];
export default function Example() {
  const [conflicts, setConflicts] = useState(initialConflicts);
  const [person, setPerson] = useState<string | null>(null);
  const [conflict, setConflict] = useState<string | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 720, display: 'grid', gap: 16 }}>
      <AgentOverlapMap
        people={people}
        conflicts={conflicts}
        selectedPersonId={person}
        selectedConflictId={conflict}
        onSelectPerson={setPerson}
        onSelectConflict={setConflict}
      />
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          disabled={!conflict}
          onClick={() => {
            setConflicts((items) => items.filter((item) => item.id !== conflict));
            setConflict(null);
          }}
        >
          Resolve selected overlap
        </button>
        <button
          type="button"
          onClick={() => {
            setConflicts(initialConflicts);
            setPerson(null);
            setConflict(null);
          }}
        >
          Reset overlaps
        </button>
      </div>
      <output aria-live="polite">
        {person
          ? `Selected person: ${person}`
          : conflict
            ? `Selected overlap: ${conflict}`
            : 'Select an agent or overlap.'}
      </output>
    </div>
  );
}
```
