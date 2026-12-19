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
