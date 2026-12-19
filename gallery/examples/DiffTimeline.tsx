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
