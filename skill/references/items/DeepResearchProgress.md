# DeepResearchProgress

A progress view of a research run with a question, sources being read, report sections filling in, elapsed time, and stop and deeper buttons.

- Group: Agents
- Import: `import { DeepResearchProgress } from "@guynachshon/components/DeepResearchProgress";`
- Copy the source: `npx github:GuyNachshon/components add DeepResearchProgress`
- Source: `src/DeepResearchProgress.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| question | `string` |  |  |
| sources * | `ResearchSource[]` |  |  |
| sections * | `ResearchSection[]` |  |  |
| agent | `{id:string;name:string;model?:string;logo?:ReactNode}` |  |  |
| elapsed | `number` |  |  |
| status | `'running'\|'done'\|'stopped'` |  |  |
| onStop | `()=>void` |  |  |
| onDeeper | `(sectionId:string)=>void` |  |  |
| onOpen | `()=>void` |  |  |
| rows | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  DeepResearchProgress,
  type ResearchSection,
  type ResearchSource,
} from '@guynachshon/components/DeepResearchProgress';
const sources: ResearchSource[] = [
  {
    id: 'paper',
    domain: 'Research archive',
    title: 'Human control of automated systems',
    status: 'read',
    quote: 'People need a clear way to inspect and correct automated decisions.',
  },
  {
    id: 'notes',
    domain: 'Study notes',
    title: 'Evidence and uncertainty',
    status: 'reading',
    sections: ['findings'],
  },
];
const initial: ResearchSection[] = [
  {
    id: 'overview',
    title: 'Overview',
    status: 'done',
    words: 220,
    cites: ['paper'],
    summary: 'The role of understandable feedback.',
  },
  { id: 'findings', title: 'Findings', status: 'writing', words: 120, cites: [] },
];
export default function Example() {
  const [sections, setSections] = useState(initial);
  const [status, setStatus] = useState<'running' | 'done' | 'stopped'>('running');
  const [event, setEvent] = useState('Inspect a source or adjust the research.');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <DeepResearchProgress
        question="How can users stay in control?"
        sources={sources}
        sections={sections}
        elapsed={74}
        status={status}
        onStop={() => {
          setStatus('stopped');
          setEvent('Research stopped');
        }}
        onDeeper={(id) => {
          setSections((s) => s.map((e) => (e.id === id ? { ...e, deeper: true } : e)));
          setEvent('Deeper research requested');
        }}
        onOpen={() => setEvent('Report opened')}
      />
      <button
        style={{ marginTop: 12 }}
        onClick={() => {
          setSections((s) => s.map((e) => ({ ...e, status: 'done' })));
          setStatus('done');
        }}
      >
        Receive completed report
      </button>
      <p role="status" style={{ fontSize: 12, color: '#737373' }}>
        {event}
      </p>
    </div>
  );
}
```
