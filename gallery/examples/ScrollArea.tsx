'use client';
import { ScrollArea } from '@guynachshon/components/ScrollArea';

export default function Example() {
  return (
    <ScrollArea style={{ height: 200 }}>
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i}>Activity {i + 1} · Project updated</p>
      ))}
    </ScrollArea>
  );
}
