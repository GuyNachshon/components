import { useState } from 'react';
import { PlanVsActual, type PlannedStep } from '@guynachshon/components/PlanVsActual';
const initial: PlannedStep[] = [
  {
    id: 'research',
    title: 'Research',
    plan: 30000,
    start: 0,
    end: 35000,
    cost: 0.08,
    planCost: 0.06,
  },
  {
    id: 'draft',
    title: 'Draft',
    plan: 45000,
    start: 35000,
    deps: ['research'],
    cost: 0.04,
    planCost: 0.08,
  },
  { id: 'review', title: 'Review', plan: 20000, deps: ['draft'], planCost: 0.03 },
];
export default function Example() {
  const [done, setDone] = useState(false);
  const steps = done
    ? initial.map((step) =>
        step.id === 'draft'
          ? { ...step, end: 90000 }
          : step.id === 'review'
            ? { ...step, start: 90000, end: 110000, cost: 0.03 }
            : step,
      )
    : initial;
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <PlanVsActual steps={steps} now={done ? 110000 : 65000} task="Prepare a research brief" />
      <button style={{ marginTop: 16 }} onClick={() => setDone((v) => !v)}>
        {done ? 'Reset run' : 'Receive completed run'}
      </button>
    </div>
  );
}
