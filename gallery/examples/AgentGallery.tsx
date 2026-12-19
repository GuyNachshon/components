import { AgentGallery, type AgentGalleryItem } from '@guynachshon/components/AgentGallery';

// Example data lives in the gallery only. The component takes whatever the caller passes.
const agents: AgentGalleryItem[] = [
  {
    id: 'triage',
    name: 'Support triage',
    description: 'Sorts new tickets by urgency and routes them to the right team.',
    colors: ['#a651f0', '#e9dafa'],
    trigger: 'Ticket created',
    steps: [
      'Read the ticket and detect the product area.',
      'Assign the team and post a summary in the thread.',
    ],
    guardrail: 'Cannot close tickets',
    owner: 'Lena Hart',
    stats: [
      ['Runs', '128'],
      ['Success', '97%'],
    ],
  },
  {
    id: 'recap',
    name: 'Meeting recap',
    description: 'Turns call transcripts into notes, decisions and next steps.',
    colors: ['#ee3e9e', '#fad0e7'],
    trigger: 'Call ended',
    steps: [
      'Pull the transcript from the recording.',
      'Create follow-up tasks and share the notes.',
    ],
    guardrail: 'Cannot email external guests',
  },
];

export function AgentGalleryExample() {
  return (
    <AgentGallery title="Your agents" subtitle="Pick an agent to see its steps." items={agents} />
  );
}

export default AgentGalleryExample;
