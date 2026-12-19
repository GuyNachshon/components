'use client';
import { CommentThread, type ThreadMessage } from '@guynachshon/components/CommentThread';
import { useState } from 'react';
export default function Example() {
  const [messages, setMessages] = useState<ThreadMessage[]>([
    {
      id: '1',
      author: { name: 'Alex' },
      createdAt: new Date('2026-12-18T12:00:00Z'),
      text: 'The new layout is ready for review.',
    },
  ]);
  return (
    <CommentThread
      currentUser={{ name: 'You' }}
      messages={messages}
      onReply={(_, message) => setMessages((current) => [...current, message])}
    />
  );
}
