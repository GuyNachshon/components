'use client';
import { useState } from 'react';
import { SmartRecommendation } from '@guynachshon/components/SmartRecommendation';
export default function Example() {
  const [choice, setChoice] = useState('None');
  return (
    <>
      <SmartRecommendation
        options={[
          {
            id: '1',
            label: 'Weekly summary',
            reason: 'Stay up to date with fewer notifications.',
            signal: 3,
          },
          { id: '2', label: 'Daily digest', reason: 'For fast-moving projects.', signal: 2 },
        ]}
        onAccept={(option) => setChoice(option.label)}
        onUndo={() => setChoice('None')}
      />
      <p role="status">Demo selection: {choice}</p>
    </>
  );
}
