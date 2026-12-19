import { useState } from 'react';
import { AgentOrgChart } from '@guynachshon/components/AgentOrgChart';
import type {
  AgentOrgChartNode,
  AgentOrgChartEscalation,
} from '@guynachshon/components/AgentOrgChart';
const nodes: AgentOrgChartNode[] = [
  { id: 'owner', kind: 'person', name: 'Alex', role: 'Project lead' },
  {
    id: 'research',
    kind: 'agent',
    name: 'Researcher',
    model: 'Research model',
    parent: 'owner',
    status: 'working',
    task: 'Find supporting sources',
    tools: [{ name: 'Search' }, { name: 'Files' }],
  },
  {
    id: 'writer',
    kind: 'agent',
    name: 'Writer',
    model: 'Writing model',
    parent: 'owner',
    status: 'working',
    task: 'Prepare the launch draft',
    tools: [{ name: 'Documents' }],
  },
  {
    id: 'review',
    kind: 'agent',
    name: 'Reviewer',
    parent: 'writer',
    status: 'idle',
    task: 'Check the draft',
    tools: [{ name: 'References' }],
  },
];
const request: AgentOrgChartEscalation = {
  id: 'outline',
  from: 'writer',
  label: 'Approve the launch outline?',
};
export default function AgentOrgChartExample() {
  const [requests, setRequests] = useState([request]),
    [message, setMessage] = useState('Select the project lead to review the request.');
  return (
    <div style={{ width: '100%' }}>
      <AgentOrgChart
        title="Launch team"
        nodes={nodes}
        escalations={requests}
        onApprove={(item) => {
          setRequests((items) => items.filter((r) => r.id !== item.id));
          setMessage(`Approved ${item.id}: ${item.from} → ${item.to}`);
        }}
        onReply={(item) => setMessage(`Reply to ${item.from} about ${item.id}`)}
      />
      <p role="status">{message}</p>
    </div>
  );
}
