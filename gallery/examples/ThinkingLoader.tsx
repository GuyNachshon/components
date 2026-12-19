'use client';
import { ThinkingLoader } from '@guynachshon/components/ThinkingLoader';

export default function Example() {
  return (
    <ThinkingLoader phases={['Reading the brief', 'Exploring ideas', 'Putting it together']} />
  );
}
