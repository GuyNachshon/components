import { useState } from 'react';
import { ComputerUse } from '@guynachshon/components/ComputerUse';
export default function Example() {
  const [control, setControl] = useState<'agent' | 'you'>('agent'),
    [message, setMessage] = useState('No action yet');
  return (
    <>
      <ComputerUse
        agent={{ id: 'browser', name: 'Workspace assistant' }}
        url="workspace.example/projects"
        steps={[
          { id: 'open', label: 'Open project workspace', kind: 'open' },
          {
            id: 'select',
            label: 'Select the launch project',
            kind: 'select',
            detail: 'Project list',
          },
          { id: 'review', label: 'Review project details', kind: 'check' },
        ]}
        current={1}
        cursor={{ x: 62, y: 48 }}
        control={control}
        onTakeOver={() => {
          setControl('you');
          setMessage('Takeover requested');
        }}
        onHandBack={() => {
          setControl('agent');
          setMessage('Handback requested');
        }}
      >
        <div style={{ padding: 28, minHeight: 240, background: '#fafafa' }}>
          <h3>Projects</h3>
          <p>Launch brief</p>
          <p>Customer research</p>
          <p>Documentation</p>
        </div>
      </ComputerUse>
      <p role="status">{message}</p>
    </>
  );
}
