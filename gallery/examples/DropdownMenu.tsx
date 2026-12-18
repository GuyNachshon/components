"use client";
import { useState } from 'react';
import { DropdownMenu } from '@guynachshon/components/DropdownMenu';

export default function Example() {
  const [count, setCount] = useState(0);
  return (<DropdownMenu trigger={({triggerProps}) => <button {...triggerProps}>Actions</button>} items={[{label: 'Duplicate', onSelect: () => setCount(count + 1)}, {label: 'Archive', divider: true}]} title={String(count) + " copies created"} />);
}
