'use client';
import { Button } from '@guynachshon/components/Button';
import { useState } from 'react';
import { ContextMenu } from '@guynachshon/components/ContextMenu';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <ContextMenu
      title="File actions"
      items={[{ label: 'Duplicate', onSelect: () => setCount(count + 1) }, { label: 'Archive' }]}
    >
      <Button variant="secondary">Right-click here · {count} copies</Button>
    </ContextMenu>
  );
}
