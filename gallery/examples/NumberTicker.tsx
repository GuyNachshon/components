'use client';
import { Button } from '@guynachshon/components/Button';
import { useState } from 'react';
import { NumberTicker } from '@guynachshon/components/NumberTicker';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 20 }}>
      <NumberTicker
        style={{ fontSize: 40, fontWeight: 500, letterSpacing: -1.5 }}
        value={1240 + count * 17}
        locale="en-US"
      />
      <Button variant="secondary" onClick={() => setCount(count + 1)}>
        Increase
      </Button>
    </div>
  );
}
