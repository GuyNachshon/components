import { useState } from 'react';
import { JudgeBracket, type JudgeVerdict } from '@guynachshon/components/JudgeBracket';
export default function Example() {
  const [verdicts, setVerdicts] = useState<Record<string, JudgeVerdict>>({}),
    [message, setMessage] = useState('Awaiting verdict');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <JudgeBracket
        contenders={[
          { id: 'a', name: 'Draft A' },
          { id: 'b', name: 'Draft B' },
        ]}
        verdicts={verdicts}
        task="Choose the clearest summary"
        onPick={(c) => setMessage(`Picked ${c.id}`)}
      />
      <button
        onClick={() =>
          setVerdicts({
            '0:0': { winner: 'a', scores: { a: 9, b: 7 }, reason: 'Clearer introduction' },
          })
        }
      >
        Receive verdict
      </button>
      <output>{message}</output>
    </div>
  );
}
