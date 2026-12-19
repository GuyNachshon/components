'use client';
import { NotificationStack } from '@guynachshon/components/NotificationStack';

export default function Example() {
  return (
    <NotificationStack
      notices={[
        {
          id: '1',
          title: 'Report ready',
          text: 'Your weekly summary is ready to review.',
          badge: 'Workspace',
        },
        { id: '2', title: 'All caught up', text: 'No pending tasks.' },
      ]}
    />
  );
}
