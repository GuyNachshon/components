import { MissionTimeline } from '@guynachshon/components/MissionTimeline';
import type { MissionAgent, MissionEvent } from '@guynachshon/components/MissionTimeline';

const now = Date.now();
const agents: MissionAgent[] = [
  {
    id: 'lead',
    name: 'Lead',
    status: 'running',
    task: 'Ship the release',
    cost: 0.42,
    started: now - 20 * 60_000,
    tasks: [
      {
        id: 'plan',
        title: 'Plan the release',
        status: 'done',
        start: now - 20 * 60_000,
        end: now - 12 * 60_000,
      },
    ],
  },
  {
    id: 'tests',
    name: 'Tests',
    status: 'waiting',
    task: 'Run the suite',
    ask: 'Merge after green run?',
    cost: 0.11,
    started: now - 9 * 60_000,
    tasks: [{ id: 'suite', title: 'Run the suite', status: 'waiting', start: now - 9 * 60_000 }],
  },
];
const events: MissionEvent[] = [
  {
    id: 'e1',
    agent: 'tests',
    at: now - 3 * 60_000,
    kind: 'needs',
    title: 'Merge the release branch',
    detail: 'all tests green',
  },
];

export default function MissionTimelineExample() {
  return (
    <MissionTimeline
      agents={agents}
      events={events}
      since={now - 60 * 60_000}
      now={now}
      title="Release mission"
    />
  );
}
