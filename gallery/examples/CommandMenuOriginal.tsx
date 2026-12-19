import { useState } from 'react';
import { CommandMenuOriginal } from '@guynachshon/components/CommandMenuOriginal';
export default function Example() {
  const [action, setAction] = useState('No command selected');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <CommandMenuOriginal
        groups={[
          {
            id: 'suggestions',
            label: 'Suggestions',
            commands: [
              { id: 'new', label: 'Create a document', hint: 'Workspace', keywords: 'write draft' },
              { id: 'search', label: 'Search files', hint: 'Workspace', keywords: 'find' },
            ],
          },
          {
            id: 'workspace',
            label: 'Workspace',
            commands: [
              { id: 'settings', label: 'Workspace settings', keys: ['⌘', ','] },
              { id: 'team', label: 'Team members' },
            ],
          },
        ]}
        onRun={(id) => setAction(`Selected ${id}`)}
        onAsk={(query) => setAction(`Assistant request: ${query}`)}
        onClose={() => setAction('Close requested')}
      />
      <output aria-live="polite">{action}</output>
    </div>
  );
}
