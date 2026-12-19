import { LiveSession } from '@guynachshon/components/LiveSession';
import type { LiveSessionProps } from '@guynachshon/components/LiveSession';
const agents = [
  { id: 'lead', name: 'Planner' },
  { id: 'research', name: 'Researcher' },
];
const messages: LiveSessionProps['messages'] = [
  {
    id: 'm1',
    from: 'you',
    to: 'lead',
    kind: 'message',
    text: 'Plan the release notes.',
    at: '09:00',
  },
  {
    id: 'm2',
    from: 'lead',
    to: 'research',
    kind: 'spawn',
    text: 'Collect the changes since last release.',
    at: '09:01',
    replyTo: 'm1',
  },
];
const steps: LiveSessionProps['steps'] = [
  { id: 'collect', title: 'Collect changes', status: 'active' },
  { id: 'draft', title: 'Draft notes', status: 'pending' },
];
export default function LiveSessionExample() {
  return (
    <div style={{ width: '100%' }}>
      <LiveSession
        task="Release notes"
        agents={agents}
        messages={messages}
        steps={steps}
        status="running"
        live
        maxHeight={420}
      />
    </div>
  );
}
