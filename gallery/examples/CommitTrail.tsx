import { useState } from 'react';
import { CommitTrail, type TrailCommit } from '@guynachshon/components/CommitTrail';
const author = { name: 'Build agent', agent: true };
const change: TrailCommit = {
  id: 'd7a90c4e',
  message: 'Add source inspection',
  author,
  time: 1760000000000,
  kind: 'feat',
  files: 3,
  added: 42,
  removed: 8,
  body: 'Expose source details and keyboard navigation.',
};
const main: TrailCommit[] = [
  {
    id: 'a41c7e2b',
    message: 'Publish component types',
    author: { name: 'Alex' },
    time: 1760000060000,
    kind: 'release',
    files: 2,
    added: 14,
    removed: 3,
  },
  {
    id: '9be20f11',
    message: 'Merge `source-inspection` into `main`',
    author,
    commits: [change],
    time: 1760000000000,
  },
];
export default function Example() {
  const [branch, setBranch] = useState('main');
  const [event, setEvent] = useState('Select a commit to inspect its changes.');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <CommitTrail
        commits={branch === 'main' ? main : [change]}
        branches={['main', 'source-inspection']}
        branch={branch}
        onBranchChange={(value) => {
          setBranch(value);
          setEvent(`Branch: ${value}`);
        }}
        onOpenChange={(id) => setEvent(id ? `Inspecting ${id}` : 'Details closed')}
        now={1760000600000}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
