import { useState } from 'react';
import { AgentStateMachine, type MachineState } from '@guynachshon/components/AgentStateMachine';
const states: MachineState[] = [
  { id: 'plan', label: 'Plan', visits: 1, time: 12000, col: 0, row: 0 },
  { id: 'work', label: 'Work', visits: 2, time: 32000, col: 1, row: 0 },
  {
    id: 'review',
    label: 'Review',
    kind: 'waiting',
    visits: 1,
    col: 2,
    row: 0,
    description: 'Approve the reviewed result.',
  },
  { id: 'done', label: 'Done', kind: 'final', col: 3, row: 0 },
  { id: 'retry', label: 'Retry', kind: 'error', visits: 1, col: 1, row: 1 },
];
const transitions = [
  { from: 'plan', to: 'work', label: 'Start', count: 1 },
  { from: 'work', to: 'review', label: 'Ready', count: 1 },
  { from: 'review', to: 'done', label: 'Approve', count: 0 },
  { from: 'work', to: 'retry', label: 'Failure', count: 1 },
  { from: 'retry', to: 'work', label: 'Retry', count: 1 },
];
export default function Example() {
  const [current, setCurrent] = useState('review'),
    [message, setMessage] = useState('Select a state or transition'),
    [motion, setMotion] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 1000, display: 'grid', gap: 16 }}>
      <AgentStateMachine
        title="Release lifecycle"
        states={states}
        transitions={transitions}
        current={current}
        motion={motion}
        agent={{ id: 'release', name: 'Release agent' }}
        onSelect={(s) =>
          setMessage(
            s
              ? 'state' in s
                ? `State: ${s.state.label}`
                : `Transition: ${s.transition.label}`
              : 'Selection cleared',
          )
        }
        onApprove={() => setCurrent('done')}
        onReject={() => setCurrent('retry')}
      />
      <output aria-live="polite">{message}</output>
      <label>
        <input type="checkbox" checked={motion} onChange={(e) => setMotion(e.target.checked)} />
        Animate state machine
      </label>
      <button onClick={() => setCurrent('review')}>Reset lifecycle</button>
    </div>
  );
}
