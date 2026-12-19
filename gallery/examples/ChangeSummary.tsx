'use client';
import { ChangeSummary } from '@guynachshon/components/ChangeSummary';

export default function Example() {
  return (
    <ChangeSummary
      changes={[
        { label: 'Revenue', change: 'Up 12% to $24,800', tone: 'good' },
        { label: 'Response time', change: 'Down to 180 ms', tone: 'good', direction: 'down' },
      ]}
    />
  );
}
