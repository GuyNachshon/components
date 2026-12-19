import { useState } from 'react';
import {
  ReviewCenter,
  type ReviewCenterDecision,
  type ReviewCenterItem,
} from '@guynachshon/components/ReviewCenter';
const now = Date.UTC(2026, 11, 19, 10);
const items: ReviewCenterItem[] = [
  {
    id: 'draft',
    title: 'Approve the project update',
    agent: 'Writing assistant',
    type: 'Draft',
    risk: 'medium',
    confidence: 0.86,
    createdAt: now - 300000,
    body: 'The project is ready for review.',
    reasoning: 'The draft includes all requested milestones.',
  },
  {
    id: 'tag',
    title: 'Apply project labels',
    agent: 'Organizer',
    type: 'Labels',
    risk: 'low',
    confidence: 0.97,
    createdAt: now - 120000,
    fields: [{ label: 'Label', value: 'Project' }],
  },
];
export default function Example() {
  const [decisions, setDecisions] = useState<Record<string, ReviewCenterDecision>>({});
  return (
    <>
      <ReviewCenter
        items={items}
        now={now}
        onDecide={(item, value) => setDecisions((d) => ({ ...d, [item.id]: value }))}
        onUndo={(item) =>
          setDecisions((d) => {
            const next = { ...d };
            delete next[item.id];
            return next;
          })
        }
      />
      <output aria-label="Recorded review decisions">{JSON.stringify(decisions)}</output>
    </>
  );
}
