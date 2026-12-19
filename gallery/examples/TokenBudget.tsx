import { useState } from 'react';
import { TokenBudget } from '@guynachshon/components/TokenBudget';
const models = [
  { id: 'fast', name: 'Fast model' },
  { id: 'deep', name: 'Deep model' },
];
const runs = Array.from({ length: 36 }, (_, i) => ({
  id: `run-${i}`,
  label: `Review ${i + 1}`,
  tokens: 1200 + ((i * 937) % 8000),
  model: i % 3 ? 'fast' : 'deep',
}));
export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <TokenBudget runs={runs} models={models} limit={6000} onAction={() => setOpen(true)} />
      <output aria-live="polite">{open ? 'Usage details opened' : ''}</output>
    </div>
  );
}
