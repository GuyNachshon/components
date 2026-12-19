import { useState } from 'react';
import {
  GuardrailFunnel,
  type GuardrailFunnelStage,
} from '@guynachshon/components/GuardrailFunnel';
export default function Example() {
  const [range, setRange] = useState('24h'),
    [stage, setStage] = useState('privacy'),
    [resolved, setResolved] = useState(false);
  const stages: GuardrailFunnelStage[] = [
    { id: 'input', label: 'Requests', passed: 100 },
    {
      id: 'privacy',
      label: 'Privacy check',
      passed: 96,
      blocked: 4,
      changed: 6,
      examples: [
        {
          id: 'contact',
          text: 'Contact customer@example.com',
          match: 'customer@example.com',
          replace: '[email]',
          rule: 'Email redaction',
          action: 'Review',
          resolved: resolved ? 'Reviewed' : undefined,
        },
      ],
    },
    {
      id: 'output',
      label: 'Delivered',
      passed: 96,
      parts: [
        { id: 'support', label: 'Support', value: 72 },
        { id: 'other', label: 'Other', value: 24 },
      ],
    },
  ];
  return (
    <div style={{ width: '100%' }}>
      <GuardrailFunnel
        stages={stages}
        agent="Support assistant"
        ranges={['24h', '7d']}
        range={range}
        onRangeChange={setRange}
        stage={stage}
        onStageChange={setStage}
        onAction={() => setResolved(true)}
      />
      <output aria-label="Funnel state">
        {range} · {stage}
      </output>
    </div>
  );
}
