import { useState } from 'react';
import { AgentConsensus, type ConsensusVote } from '@guynachshon/components';

const agents = [
  { id: 'architect', name: 'Architect' },
  { id: 'cost', name: 'Cost agent' },
  { id: 'security', name: 'Security agent' },
  { id: 'data', name: 'Data agent' },
  { id: 'ops', name: 'Ops agent' },
];
const options = [
  { id: 'column', label: 'Column store', detail: 'Analytics optimized' },
  { id: 'relational', label: 'Relational store', detail: 'Existing infrastructure' },
  { id: 'managed', label: 'Managed warehouse', detail: 'Managed service' },
];
const rounds: ConsensusVote[][] = [
  [],
  [
    { agent: 'architect', option: 'column' },
    { agent: 'cost', option: 'relational' },
    { agent: 'security', option: 'relational', reason: 'Keeps events inside our own network' },
    { agent: 'data', option: 'column' },
    { agent: 'ops', option: 'managed' },
  ],
  [
    { agent: 'architect', option: 'column' },
    { agent: 'cost', option: 'column' },
    { agent: 'security', option: 'relational', reason: 'Keeps events inside our own network' },
    { agent: 'data', option: 'column' },
    { agent: 'ops', option: 'column' },
  ],
];
export default function Example() {
  const [step, setStep] = useState(0);
  return (
    <div style={{ width: '100%', maxWidth: 640, display: 'grid', gap: 16 }}>
      <AgentConsensus
        agents={agents}
        options={options}
        votes={rounds[step]}
        round={step === 2 ? 2 : 1}
        question="Where should analytics events live?"
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" disabled={step === 2} onClick={() => setStep((value) => value + 1)}>
          {step === 0 ? 'Collect votes' : 'Reconsider votes'}
        </button>
        <button type="button" onClick={() => setStep(0)}>
          Reset votes
        </button>
      </div>
    </div>
  );
}
