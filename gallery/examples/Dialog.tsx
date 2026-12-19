'use client';
import { Button } from '@guynachshon/components/Button';
import { Dialog } from '@guynachshon/components/Dialog';

export default function Example() {
  return (
    <Dialog
      title="Project settings"
      description="Make this workspace your own."
      trigger={<Button variant="secondary">Open dialog</Button>}
    >
      <p>Press Escape or the close button to return.</p>
    </Dialog>
  );
}
