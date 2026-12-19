import { useState } from 'react';
import { ToolActivity } from '@guynachshon/components/ToolActivity';
export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ToolActivity
        tools={[
          { id: 'docs', name: 'Documents' },
          { id: 'search', name: 'Search' },
        ]}
        days={[
          { label: 'Mon', counts: { docs: 12, search: 6 } },
          { label: 'Tue', counts: { docs: 18, search: 9 } },
          { label: 'Wed', counts: { docs: 23, search: 11 } },
        ]}
        latestLabel="Wednesday"
        onAction={() => setOpen(true)}
      />
      <output aria-label="Activity navigation">{open ? 'Opened details' : ''}</output>
    </>
  );
}
