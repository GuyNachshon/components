import { AgentTree } from '@guynachshon/components/AgentTree';
import type { AgentTreeAgent } from '@guynachshon/components/AgentTree';
const root: AgentTreeAgent = {
  id: 'lead',
  name: 'Planner',
  status: 'running',
  task: 'Plan the launch',
  cost: 0.42,
  started: Date.now() - 48000,
  children: [
    { id: 'research', name: 'Researcher', status: 'done', task: 'Compare competitors', cost: 0.18 },
    {
      id: 'build',
      name: 'Coder',
      status: 'waiting',
      task: 'Wire up checkout',
      ask: 'Approve the file write?',
    },
  ],
};
export default function AgentTreeExample() {
  return (
    <div style={{ width: '100%' }}>
      <AgentTree root={root} title="Launch run" />
    </div>
  );
}
