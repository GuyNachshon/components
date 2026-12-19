'use client';
import { useState } from 'react';
import { DecisionInbox } from '@guynachshon/components/DecisionInbox';
export default function Example() {
  const [answer, setAnswer] = useState('Pending');
  return (
    <>
      <DecisionInbox
        decisions={[
          {
            id: '1',
            title: 'Publish the weekly report?',
            detail: 'All checks passed.',
            primary: 'Publish',
            secondary: 'Later',
          },
        ]}
        onDecide={(_, answer) => setAnswer(answer)}
      />
      <p role="status">Demo decision: {answer}. Nothing is published.</p>
    </>
  );
}
