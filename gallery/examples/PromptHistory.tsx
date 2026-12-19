import { useState } from 'react';
import { PromptHistory, type PromptTurn } from '@guynachshon/components/PromptHistory';
const initial: PromptTurn[] = [
  { id: 'first', prompt: 'Draft a project update', status: 'done', files: ['project-notes.md'] },
  { id: 'second', parent: 'first', prompt: 'Make it shorter', status: 'done', cost: 0.02 },
  {
    id: 'third',
    parent: 'first',
    prompt: 'Include the next milestone',
    status: 'done',
    cost: 0.03,
  },
];
export default function Example() {
  const [turns, setTurns] = useState(initial);
  const [head, setHead] = useState('third');
  const [event, setEvent] = useState('Edit the active prompt or reopen another version.');
  return (
    <div style={{ width: '100%', maxWidth: 800 }}>
      <PromptHistory
        turns={turns}
        head={head}
        chat="Project update"
        onEdit={(turn, prompt) => {
          const id = `turn-${turns.length + 1}`;
          setTurns((t) => [...t, { id, parent: turn.parent, prompt, status: 'writing' }]);
          setHead(id);
          setEvent(`New version: ${prompt}`);
        }}
        onOpen={(turn) => {
          setHead(turn.id);
          setEvent(`Opened ${turn.prompt}`);
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
