'use client';
import { GhostedChat } from '@guynachshon/components/GhostedChat';
export default function Example() {
  return (
    <GhostedChat
      messages={[
        'Hello team',
        'Any feedback on the latest draft?',
        'Let me know when you have a moment.',
      ]}
      reply="Thanks!"
    />
  );
}
