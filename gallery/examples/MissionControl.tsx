import { useState } from 'react';
import { MissionControl } from '@guynachshon/components/MissionControl';
import type { AgentTreeAgent } from '@guynachshon/components/AgentTree';

const agents: AgentTreeAgent[] = [
  {
    id: 'triage',
    name: 'Support triage',
    status: 'running',
    task: 'Sorting the overnight queue',
    cost: 0.42,
    started: Date.now() - 120_000,
  },
  {
    id: 'deploy',
    name: 'Release check',
    status: 'waiting',
    task: 'Waiting for a go/no-go',
    ask: 'Ship build 1.8.2 to production?',
    cost: 0.13,
  },
  {
    id: 'sync',
    name: 'Catalog sync',
    status: 'failed',
    task: 'Pushing catalog updates',
    error: 'Rate limited by upstream',
  },
];

export default function MissionControlExample() {
  const [motion, setMotion] = useState(true);
  return (
    <div style={{ width: '100%' }}>
      <MissionControl
        motion={motion}
        agents={agents}
        events={[
          { agent: 'deploy', kind: 'needs', at: Date.now() - 60_000, title: 'Approval requested' },
        ]}
        onApprove={() => {}}
        onReject={() => {}}
        onRetry={() => {}}
        onDismiss={() => {}}
      />
      <label>
        <input
          type="checkbox"
          checked={motion}
          onChange={(event) => setMotion(event.target.checked)}
        />
        Motion
      </label>
    </div>
  );
}
