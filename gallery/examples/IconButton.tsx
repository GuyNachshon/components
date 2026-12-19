'use client';
import { useState } from 'react';
import { IconButton } from '@guynachshon/components/IconButton';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <>
      <IconButton
        label="Add item"
        onClick={() => setCount(count + 1)}
        icon={<span aria-hidden="true">+</span>}
      />
      <output>{count} items added</output>
    </>
  );
}
