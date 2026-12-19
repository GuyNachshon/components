'use client';
import { ProgressTracker } from '@guynachshon/components/ProgressTracker';

export default function Example() {
  return (
    <ProgressTracker
      steps={[
        { id: '1', label: 'Create workspace', done: true },
        { id: '2', label: 'Invite your team' },
        { id: '3', label: 'Ship something' },
      ]}
    />
  );
}
