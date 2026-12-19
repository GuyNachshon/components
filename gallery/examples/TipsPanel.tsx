'use client';
import { useState } from 'react';
import { TipsPanel } from '@guynachshon/components/TipsPanel';
export default function Example() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <TipsPanel
        tips={[
          {
            id: '1',
            title: 'Stay in the loop',
            description: 'Get a weekly project summary.',
            action: 'Enable',
            doneLabel: 'Enabled',
            primary: true,
            onAction: () => setEnabled(true),
          },
        ]}
      />
      <p role="status">Demo notifications: {enabled ? 'on' : 'off'}</p>
    </>
  );
}
