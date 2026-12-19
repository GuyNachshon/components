import { useState } from 'react';
import { RunTransit } from '@guynachshon/components/RunTransit';
export default function Example() {
  const [done, setDone] = useState(false);
  const [opened, setOpened] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <RunTransit
        title="Archive transfer"
        from={{ code: 'Workspace', label: 'Project files' }}
        to={{ code: 'Archive', label: 'Versioned storage' }}
        agent={{ id: 'archiver', name: 'Archiver' }}
        progress={done ? 1 : 0.62}
        eta={45000}
        took={120000}
        status={done ? 'done' : 'running'}
        onAction={() => setOpened(true)}
      />
      <button onClick={() => setDone(true)}>Receive completed transfer</button>
      <output aria-live="polite">{opened ? 'Transfer details opened' : ''}</output>
    </div>
  );
}
