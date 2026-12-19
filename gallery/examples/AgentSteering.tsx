import { useRef, useState } from 'react';
import {
  AgentSteering,
  type AgentSteeringNote,
  type AgentSteeringStep,
} from '@guynachshon/components/AgentSteering';
export default function Example() {
  const [status, setStatus] = useState<'running' | 'paused' | 'done'>('running'),
    [draft, setDraft] = useState(''),
    [message, setMessage] = useState('No action yet'),
    next = useRef(0);
  const [queue, setQueue] = useState<AgentSteeringNote[]>([
    { id: 'tone', text: 'Keep the tone concise' },
  ]);
  const [steps, setSteps] = useState<AgentSteeringStep[]>([
    { id: 'read', title: 'Read the project brief', status: 'done', duration: 4200 },
    { id: 'draft', title: 'Draft the launch message', status: 'active' },
    { id: 'review', title: 'Review the final copy', status: 'pending' },
  ]);
  return (
    <>
      <AgentSteering
        title="Prepare a launch message"
        agent="Writing assistant"
        steps={steps}
        queue={queue}
        status={status}
        draft={draft}
        onDraftChange={setDraft}
        onPause={() => {
          setStatus('paused');
          setMessage('Paused');
        }}
        onResume={() => {
          setStatus('running');
          setMessage('Resumed');
        }}
        onQueue={(text) => {
          setQueue((items) => [...items, { id: `note-${++next.current}`, text }]);
          setMessage(`Queued: ${text}`);
        }}
        onRemove={(id) => {
          setQueue((items) => items.filter((item) => item.id !== id));
          setMessage(`Removed: ${id}`);
        }}
        onInterrupt={(text, id) => {
          setQueue((items) => items.filter((item) => item.id !== id));
          setSteps((items) =>
            items.map((item) =>
              item.id === 'draft'
                ? {
                    ...item,
                    notes: [
                      ...(item.notes ?? []),
                      { id: id ?? `note-${++next.current}`, text, picked: 'now' },
                    ],
                  }
                : item,
            ),
          );
          setMessage(`Interrupted: ${text}${id ? ` (${id})` : ''}`);
        }}
      />
      <p role="status">{message}</p>
    </>
  );
}
