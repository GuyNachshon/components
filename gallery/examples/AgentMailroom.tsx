import { useState } from 'react';
import { AgentMailroom } from '@guynachshon/components/AgentMailroom';
import type {
  AgentMailroomMessage,
  AgentMailroomTeam,
} from '@guynachshon/components/AgentMailroom';
const teams: AgentMailroomTeam[] = [
  {
    id: 'support',
    name: 'Support',
    color: '#2f7ff0',
    agents: [{ id: 'helper', name: 'Support agent' }],
  },
  { id: 'content', name: 'Content', color: '#14a39a', agents: [{ id: 'writer', name: 'Writer' }] },
];
const initial: AgentMailroomMessage[] = [
  {
    id: 'request',
    subject: 'Update the onboarding guide',
    from: 'Design team',
    body: 'Add the new workspace setup steps to the guide.',
    state: 'new',
    at: 'now',
    source: { label: 'Team chat', icon: '↗' },
  },
  {
    id: 'reply',
    subject: 'Draft a customer reply',
    from: 'Support team',
    body: 'Summarize the resolution and next steps.',
    state: 'routing',
    to: 'helper',
    why: 'Customer support request',
    source: { label: 'Inbox', icon: '✉' },
  },
  {
    id: 'outline',
    subject: 'Review the launch outline',
    from: 'Product team',
    body: 'Check the structure before drafting.',
    state: 'routed',
    to: 'writer',
    why: 'Content review',
    at: '2m',
  },
  {
    id: 'question',
    subject: 'Choose the release date',
    from: 'Release team',
    state: 'routed',
    to: 'you',
    at: '1m',
  },
];
export default function AgentMailroomExample() {
  const [mail, setMail] = useState(initial),
    [selected, setSelected] = useState<string | null>(null),
    [message, setMessage] = useState('Select a message to inspect its routing.');
  return (
    <div style={{ width: '100%' }}>
      <AgentMailroom
        mail={mail}
        teams={teams}
        dispatcher={{ id: 'router', name: 'Coordinator', role: 'Routes incoming work' }}
        selectedId={selected}
        onSelectionChange={(item) => {
          setSelected(item?.id ?? null);
          setMessage(item ? `Selected: ${item.subject}` : 'Selection cleared');
        }}
      />
      <div style={{ marginTop: 20 }}>
        <button
          type="button"
          onClick={() => {
            setMail((items) =>
              items.map((item) => (item.id === 'reply' ? { ...item, state: 'routed' } : item)),
            );
            setMessage('Customer reply delivered to Support');
          }}
        >
          Complete routing
        </button>
        <p role="status">{message}</p>
      </div>
    </div>
  );
}
