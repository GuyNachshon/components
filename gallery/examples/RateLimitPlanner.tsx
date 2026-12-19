import { useRef, useState } from 'react';
import {
  RateLimitPlanner,
  type RateLimitPlannerRun,
} from '@guynachshon/components/RateLimitPlanner';
export default function Example() {
  const next = useRef(0);
  const [runs, setRuns] = useState<RateLimitPlannerRun[]>([
    { id: 'research', name: 'Research', at: 540, peak: 60000, rise: 45, halfLife: 70 },
    { id: 'draft', name: 'Draft', at: 600, peak: 70000, rise: 50, halfLife: 80 },
  ]);
  return (
    <>
      <RateLimitPlanner
        runs={runs}
        onRunsChange={setRuns}
        limit={100000}
        createRun={() => ({
          id: `run-${++next.current}`,
          name: 'Review',
          at: 0,
          peak: 30000,
          rise: 30,
          halfLife: 45,
        })}
      />
      <output aria-label="Scheduled run data">
        {JSON.stringify(runs.map(({ id, at }) => ({ id, at })))}
      </output>
    </>
  );
}
