"use client";
import { Dialog } from '@guynachshon/components/Dialog';

export default function Example() {
  return (<Dialog title="Project settings" description="Make this workspace your own." trigger={<button>Open dialog</button>}><p>Press Escape or the close button to return.</p></Dialog>);
}
