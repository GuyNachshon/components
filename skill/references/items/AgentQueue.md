# AgentQueue

A job queue for agents showing queued, running and finished jobs with worker, priority, progress and wait times, plus pause and worker pool controls.

- Group: Agents
- Import: `import { AgentQueue } from "@guynachshon/components/AgentQueue";`
- Copy the source: `npx github:GuyNachshon/components add AgentQueue`
- Source: `src/AgentQueue.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| jobs * | `AgentQueueJob[]` |  |  |
| workers * | `AgentQueueWorker[]` |  |  |
| now | `number` |  |  |
| rateLimits | `AgentQueueRateLimit[]` |  |  |
| paused | `boolean` |  |  |
| onPausedChange | `(paused:boolean)=>void` |  |  |
| onConcurrencyChange | `(count:number)=>void` |  |  |
| minConcurrency | `number` |  |  |
| maxConcurrency | `number` |  |  |
| backpressure | `number` |  |  |
| window | `number` | `120000` |  |
| totals | `{done:number;failed:number}` |  |  |
| openId | `string\|null` |  |  |
| defaultOpenId | `string\|null` |  |  |
| onOpenChange | `(id:string\|null,job?:AgentQueueJob)=>void` |  |  |
| onPromote | `(job:AgentQueueJob)=>void` |  |  |
| onCancel | `(job:AgentQueueJob)=>void` |  |  |
| title | `string` |  |  |
| name | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentQueue } from '@guynachshon/components/AgentQueue';
import type { AgentQueueJob, AgentQueueWorker } from '@guynachshon/components/AgentQueue';
const initial: AgentQueueJob[] = [
  {
    id: 'brief',
    name: 'Read the project brief',
    kind: 'tool',
    status: 'running',
    enqueuedAt: 80000,
    startedAt: 90000,
    worker: 'w1',
    progress: 0.45,
    estimate: 30000,
  },
  {
    id: 'sources',
    name: 'Find supporting sources',
    kind: 'agent',
    status: 'queued',
    enqueuedAt: 95000,
  },
  {
    id: 'draft',
    name: 'Prepare launch draft',
    kind: 'llm',
    status: 'queued',
    enqueuedAt: 96000,
    priority: 'low',
  },
  {
    id: 'done',
    name: 'Load project context',
    kind: 'tool',
    status: 'done',
    enqueuedAt: 60000,
    startedAt: 61000,
    endedAt: 70000,
  },
];
const pool: AgentQueueWorker[] = [
  { id: 'w1', name: 'Researcher' },
  { id: 'w2', name: 'Writer' },
  { id: 'w3', name: 'Reviewer' },
];
export default function AgentQueueExample() {
  const [jobs, setJobs] = useState(initial),
    [workers, setWorkers] = useState(pool.slice(0, 2)),
    [paused, setPaused] = useState(false),
    [openId, setOpenId] = useState<string | null>(null),
    [message, setMessage] = useState('Inspect a queued job.');
  return (
    <div style={{ width: '100%' }}>
      <AgentQueue
        jobs={jobs}
        workers={workers}
        now={100000}
        name="launch-jobs"
        paused={paused}
        minConcurrency={1}
        maxConcurrency={3}
        onPausedChange={(value) => {
          setPaused(value);
          setMessage(value ? 'Queue paused' : 'Queue resumed');
        }}
        onConcurrencyChange={(count) => {
          setWorkers(pool.slice(0, count));
          setMessage(`Workers: ${count}`);
        }}
        openId={openId}
        onOpenChange={(id, job) => {
          setOpenId(id);
          setMessage((previous) =>
            job
              ? `Opened: ${job.name}`
              : previous.startsWith('Cancelled:')
                ? previous
                : 'Details closed',
          );
        }}
        onPromote={(job) => {
          setJobs((items) =>
            items.map((item) => (item.id === job.id ? { ...item, priority: 'high' } : item)),
          );
          setMessage(`Promoted: ${job.id}`);
        }}
        onCancel={(job) => {
          setJobs((items) => items.filter((item) => item.id !== job.id));
          setOpenId(null);
          setMessage(`Cancelled: ${job.id}`);
        }}
      />
      <p role="status">{message}</p>
    </div>
  );
}
```
