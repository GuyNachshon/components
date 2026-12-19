import { useState } from 'react';
import { AgentTaskQueue, type QueueJob } from '@guynachshon/components/AgentTaskQueue';
const initial: QueueJob[] = [
  {
    id: 'sources',
    title: 'Gather the sources',
    text: 'Collect references for the release guide.',
    eta: 50,
    tools: 4,
  },
  {
    id: 'draft',
    title: 'Prepare the draft',
    text: 'Turn approved notes into a first draft.',
    eta: 80,
    tools: 2,
  },
  {
    id: 'review',
    title: 'Review the examples',
    text: 'Check each example against the source.',
    eta: 30,
    tools: 6,
  },
];
export default function Example() {
  const [jobs, setJobs] = useState(initial);
  const [held, setHeld] = useState(false);
  const [done, setDone] = useState(0);
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <AgentTaskQueue
        jobs={jobs}
        agent={{ id: 'editor', name: 'Editor' }}
        progress={0.42}
        elapsed={21}
        done={done}
        onJobsChange={setJobs}
        onHoldChange={setHeld}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        <button
          disabled={held || !jobs.length}
          onClick={() => {
            setJobs((j) => j.slice(1));
            setDone((n) => n + 1);
          }}
        >
          Complete current
        </button>
        <button
          onClick={() => {
            setJobs(initial);
            setDone(0);
          }}
        >
          Reset
        </button>
      </div>
      <p role="status">{held ? 'Queue held for inspection' : `${jobs.length} jobs remaining`}</p>
    </div>
  );
}
