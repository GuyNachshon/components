# RateLimitPlanner

A day schedule where the user adds and drags planned runs against a tokens-per-minute limit, comparing actual usage and locking past runs.

- Group: Charts & data
- Import: `import { RateLimitPlanner } from "@guynachshon/components/RateLimitPlanner";`
- Copy the source: `npx github:GuyNachshon/components add RateLimitPlanner`
- Source: `src/RateLimitPlanner.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| runs * | `RateLimitPlannerRun[]` |  |  |
| onRunsChange * | `(runs:RateLimitPlannerRun[])=>void` |  |  |
| limit * | `number` |  |  |
| buffer | `number` |  |  |
| startHour | `number` |  |  |
| now | `number` |  |  |
| today | `'weekdays'\|'weekend'` |  |  |
| actual | `number[]` |  |  |
| checkpoint | `{at:number;label:string}` |  |  |
| selected | `string` |  |  |
| onSelectedChange | `(id:string)=>void` |  |  |
| createRun | `()=>RateLimitPlannerRun` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
