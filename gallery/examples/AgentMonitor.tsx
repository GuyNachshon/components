import { useState } from 'react';
import {
  AgentMonitor,
  type MonitorState,
  type MonitorStep,
} from '@guynachshon/components/AgentMonitor';
const now = Date.UTC(2026, 11, 19, 9);
const initialSteps: MonitorStep[] = [
  {
    id: 'read',
    label: 'Read project notes',
    kind: 'read',
    state: 'done',
    since: now - 45000,
    took: 12000,
    detail: 'Read the project brief and acceptance criteria.',
    output: '3 documents reviewed',
  },
  {
    id: 'edit',
    label: 'Update the settings form',
    kind: 'edit',
    state: 'done',
    since: now - 33000,
    took: 18000,
    detail: 'Applied the requested layout changes.',
    output: 'settings.tsx +24 -8',
  },
  { id: 'test', label: 'Check the preview', kind: 'web', state: 'running', since: now - 15000 },
];
export default function Example() {
  const [state, setState] = useState<MonitorState>('running');
  const [log, setLog] = useState('');
  return (
    <div style={{ width: '100%', display: 'grid', justifyItems: 'center', gap: 18 }}>
      <AgentMonitor
        agent={{ name: 'Builder', role: 'Preview app' }}
        state={state}
        steps={initialSteps.map((step) =>
          step.state === 'running' && state === 'finished'
            ? { ...step, state: 'done', took: 15000 }
            : step.state === 'running' && state === 'failed'
              ? { ...step, state: 'failed', took: 15000 }
              : step,
        )}
        since={now - 45000}
        now={now}
        cost={0.24}
        ask={{ title: 'Publish the preview?', command: 'Publish reviewed build' }}
        error="The preview service was unavailable."
        onPause={() => setState('paused')}
        onResume={() => setState('running')}
        onCancel={() => setState('cancelled')}
        onAllow={() => setState('running')}
        onDecline={() => setState('cancelled')}
        onRetry={() => setState('running')}
        onOpenLog={() => setLog('Opened the recorded run log.')}
        outcome={{ added: 24, removed: 8, files: 1 }}
      />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => setState('waiting')}>
          Request review
        </button>
        <button type="button" onClick={() => setState('failed')}>
          Show failure
        </button>
        <button type="button" onClick={() => setState('finished')}>
          Finish run
        </button>
        <button
          type="button"
          onClick={() => {
            setState('running');
            setLog('');
          }}
        >
          Reset monitor
        </button>
      </div>
      <output aria-live="polite">{log}</output>
    </div>
  );
}
