import { useState } from 'react';
import { DecisionLoop, type DecisionLoopEvent } from '@guynachshon/components/DecisionLoop';
const events: DecisionLoopEvent[] = [
  {
    id: 'refund',
    title: 'Refund request',
    text: 'A customer requests a refund for a duplicate charge.',
    source: { name: 'Support' },
    fields: [{ label: 'Amount', value: 24 }],
    decision: { choice: 'refund', scores: { refund: 0.9, reply: 0.1 } },
    outcome: 'right',
  },
  {
    id: 'question',
    title: 'Account question',
    text: 'A customer needs help finding account settings.',
    source: { name: 'Inbox' },
    decision: { choice: 'reply', scores: { reply: 0.7, refund: 0.3 } },
  },
];
export default function Example() {
  const [threshold, setThreshold] = useState(0.85),
    [index, setIndex] = useState(0),
    [playing, setPlaying] = useState(false);
  return (
    <div style={{ width: '100%' }}>
      <DecisionLoop
        events={events}
        actions={[
          { id: 'refund', label: 'Refund', via: 'Billing', count: 12 },
          { id: 'reply', label: 'Reply', via: 'Support', count: 8 },
        ]}
        model={{
          id: 'triage',
          name: 'Triage',
          subtitle: 'Support model',
          details: [{ label: 'Version', value: 'Production' }],
        }}
        review={{ label: 'Human review', count: 3 }}
        currentIndex={index}
        onCurrentChange={setIndex}
        threshold={threshold}
        onThresholdChange={setThreshold}
        playing={playing}
        onPlayingChange={setPlaying}
        accuracy={{ right: 19, known: 20 }}
        lastDecisions={{ refund: { title: 'Duplicate charge', score: 0.92, outcome: 'right' } }}
      />
      <output aria-label="Decision loop state">
        {JSON.stringify({ index, threshold, playing })}
      </output>
    </div>
  );
}
