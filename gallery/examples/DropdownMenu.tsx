'use client';
import { Button } from '@guynachshon/components/Button';
import { useState } from 'react';
import { DropdownMenu } from '@guynachshon/components/DropdownMenu';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <DropdownMenu
      trigger={({ triggerProps }) => (
        <Button variant="secondary" {...triggerProps}>
          Actions
        </Button>
      )}
      items={[
        { label: 'Duplicate', onSelect: () => setCount(count + 1) },
        { label: 'Archive', divider: true },
      ]}
      title={String(count) + ' copies created'}
    />
  );
}
