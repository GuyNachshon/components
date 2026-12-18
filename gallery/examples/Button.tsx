"use client";
import { useState } from 'react';
import { Button } from '@guynachshon/components/Button';

export default function Example() {
  const [count, setCount] = useState(0);
  return (<Button onClick={() => setCount(count + 1)}>Clicked {count} times</Button>);
}
