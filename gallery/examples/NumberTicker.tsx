"use client";
import { useState } from 'react';
import { NumberTicker } from '@guynachshon/components/NumberTicker';

export default function Example() {
  const [count, setCount] = useState(0);
  return (<div><NumberTicker value={1240 + count * 17} locale="en-US" /><button onClick={() => setCount(count + 1)}>Increase</button></div>);
}
