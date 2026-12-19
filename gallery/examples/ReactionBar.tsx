'use client';
import { useState } from 'react';
import {
  ReactionBar,
  type ReactionState,
  type ReactionKey,
} from '@guynachshon/components/ReactionBar';
export default function Example() {
  const [reactions, setReactions] = useState<Partial<Record<ReactionKey, ReactionState>>>({
    like: { count: 12 },
  });
  return (
    <ReactionBar
      reactions={reactions}
      actions={['like']}
      onReact={(key, value) => setReactions((current) => ({ ...current, [key]: value }))}
    />
  );
}
