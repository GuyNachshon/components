import { useState } from 'react';
import { AgentIsland } from '@guynachshon/components/AgentIsland';
import type { AgentIslandStep, AgentIslandProps } from '@guynachshon/components/AgentIsland';
const steps: AgentIslandStep[] = [
  { id: 'search', kind: 'search', label: 'Searching the source library', detail: '7 sources' },
  { id: 'read', kind: 'read', label: 'Reading the project brief', detail: '12 pages' },
  { id: 'write', kind: 'write', label: 'Drafting the launch outline' },
];
export default function AgentIslandExample() {
  const [open, setOpen] = useState(false),
    [status, setStatus] = useState<AgentIslandProps['status']>('working'),
    [message, setMessage] = useState('Open the island for controls.');
  return (
    <div style={{ width: '100%' }}>
      <div style={{ minHeight: 220, paddingTop: 20 }}>
        <AgentIsland
          agent={{ id: 'researcher', name: 'Researcher' }}
          steps={status === 'idle' ? [] : steps}
          status={status}
          elapsed={42}
          progress={0.65}
          open={open}
          onOpenChange={(value) => {
            setOpen(value);
            setMessage(value ? 'Details opened' : 'Details closed');
          }}
          onPauseChange={(paused) => {
            setStatus(paused ? 'paused' : 'working');
            setMessage(paused ? 'Agent paused' : 'Agent resumed');
          }}
          onStop={() => {
            setStatus('idle');
            setMessage('Agent stopped');
          }}
        />
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
