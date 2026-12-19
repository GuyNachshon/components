import { useState } from 'react';
import { HandoffRelay } from '@guynachshon/components/HandoffRelay';
export default function Example() {
  const [time, setTime] = useState(1000),
    [message, setMessage] = useState('Researching');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <HandoffRelay
        agents={[
          { id: 'research', name: 'Researcher', role: 'Find sources' },
          { id: 'write', name: 'Writer', role: 'Prepare draft' },
        ]}
        task="Release summary"
        events={[
          { at: 0, agent: 'research', detail: 'Read sources' },
          { at: 2000, agent: 'research', to: 'write', detail: 'Share source notes' },
          { at: 5000, end: 'done' },
        ]}
        time={time}
        onHandoff={() => setMessage('Handed to writer')}
        onFinish={() => setMessage('Finished')}
      />
      <button onClick={() => setTime((t) => (t === 1000 ? 2500 : 5000))}>
        Advance caller event
      </button>
      <output>{message}</output>
    </div>
  );
}
