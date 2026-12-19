'use client';
import { Button } from '@guynachshon/components/Button';
import { HoverCard } from '@guynachshon/components/HoverCard';

export default function Example() {
  return (
    <HoverCard content={<p>Alex Morgan · Product designer</p>}>
      <Button variant="secondary">Hover or focus for profile</Button>
    </HoverCard>
  );
}
