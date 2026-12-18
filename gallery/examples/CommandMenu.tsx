import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { Button, CommandMenu } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('No command selected');
  return <div><Button onClick={() => setOpen(true)}>Open commands</Button><p role="status">{selected}</p><CommandMenu {...appearance} open={open} onOpenChange={setOpen} items={[
    { id: 'new', label: 'New document', group: 'Documents', onSelect: () => setSelected('New document selected') },
    { id: 'search', label: 'Search documents', group: 'Documents', keywords: 'find', onSelect: () => setSelected('Search selected') },
    { id: 'archive', label: 'Archive document', group: 'Documents', disabled: true, onSelect: () => {} },
    { id: 'settings', label: 'Open settings', group: 'Workspace', onSelect: () => setSelected('Settings selected') },
  ]} /></div>;
}
