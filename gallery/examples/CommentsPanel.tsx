import { useState } from 'react';
import { CommentsPanel, type PanelComment } from '@guynachshon/components/CommentsPanel';
const initial: PanelComment[] = [
  {
    id: 'question',
    author: { name: 'Sam' },
    createdAt: 1700000000000,
    text: 'Can we include a migration example?',
  },
  {
    id: 'edit',
    author: { name: 'Jo' },
    createdAt: 1700000060000,
    text: '/edit Shorten the introduction.',
  },
];
export default function Example() {
  const [comments, setComments] = useState(initial),
    [message, setMessage] = useState('No edit requested');
  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <CommentsPanel
        comments={comments}
        currentUser={{ name: 'You' }}
        now={1700000120000}
        onAdd={(comment) => setComments((c) => [comment, ...c])}
        onRunEdit={(comment) => setMessage(`Applied ${comment.id}`)}
        onUndoEdit={(comment) => setMessage(`Undid ${comment.id}`)}
        onResolve={(comment, resolved) =>
          setComments((c) => c.map((x) => (x.id === comment.id ? { ...x, resolved } : x)))
        }
      />
      <output>{message}</output>
    </div>
  );
}
