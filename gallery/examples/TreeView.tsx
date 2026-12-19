'use client';
import { TreeView } from '@guynachshon/components/TreeView';

export default function Example() {
  return (
    <TreeView
      aria-label="Files"
      defaultExpanded={['src']}
      items={[
        {
          id: 'src',
          label: 'Source',
          children: [
            { id: 'app', label: 'App.tsx' },
            { id: 'styles', label: 'styles.css' },
          ],
        },
        { id: 'readme', label: 'README.md' },
      ]}
    />
  );
}
