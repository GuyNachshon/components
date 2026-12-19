'use client';
import { Button } from '@guynachshon/components/Button';
import { Tooltip } from '@guynachshon/components/Tooltip';

export default function Example() {
  return (
    <Tooltip content="Create a new project" shortcut="N">
      <Button variant="secondary">Focus or hover here</Button>
    </Tooltip>
  );
}
