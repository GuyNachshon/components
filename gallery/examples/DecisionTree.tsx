import { useState } from 'react';
import { DecisionTree, type TreeDecision } from '@guynachshon/components/DecisionTree';
const decisions: TreeDecision[] = [
  {
    id: 'scope',
    agent: 'Researcher',
    question: 'How broad should the review be?',
    context: 'Choose the scope before work continues.',
    options: [
      { label: 'Focused review', pick: true, effects: ['Review the public API and examples.'] },
      {
        label: 'Full review',
        next: {
          question: 'Which area first?',
          options: [
            { label: 'Accessibility', effects: ['Inspect keyboard and screen-reader behavior.'] },
            { label: 'Performance', effects: ['Measure rendering with representative data.'] },
          ],
        },
      },
    ],
  },
];
export default function Example() {
  const [event, setEvent] = useState('Choose a path or provide your own instruction.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <DecisionTree
        decisions={decisions}
        onChoose={(_, choice) => {
          setEvent(
            'other' in choice
              ? `Instruction: ${choice.other}`
              : `Selected: ${choice.then?.option.label ?? choice.option.label}`,
          );
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
