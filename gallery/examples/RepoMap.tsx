import { useState } from 'react';
import { RepoMap, type RepoFile } from '@guynachshon/components/RepoMap';
const files: RepoFile[] = [
  { path: 'src/App.tsx', lines: 180, edits: [{ agent: 'builder', added: 12, removed: 3 }] },
  { path: 'src/styles.css', lines: 120 },
  { path: 'tests/app.test.ts', lines: 100, edits: [{ agent: 'reviewer', added: 8 }] },
  { path: 'README.md', lines: 60 },
];
export default function Example() {
  const [conflict, setConflict] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <RepoMap
        files={files}
        agents={[
          { id: 'builder', name: 'Builder', file: 'src/App.tsx', action: 'edit' },
          {
            id: 'reviewer',
            name: 'Reviewer',
            file: conflict ? 'src/App.tsx' : 'tests/app.test.ts',
            action: conflict ? 'edit' : 'read',
          },
        ]}
        title="Project files"
        branch="feature/update"
      />
      <button style={{ marginTop: 16 }} onClick={() => setConflict((v) => !v)}>
        {conflict ? 'Move reviewer to tests' : 'Show concurrent edit'}
      </button>
    </div>
  );
}
