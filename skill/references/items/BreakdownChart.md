# BreakdownChart

A chart that breaks records down by a chosen dimension and measure, such as count or hours, letting you switch dimensions and select segments.

- Group: Charts & data
- Import: `import { BreakdownChart } from "@guynachshon/components/BreakdownChart";`
- Copy the source: `npx github:GuyNachshon/components add BreakdownChart`
- Source: `src/BreakdownChart.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| records * | `Record<string,unknown>[]` |  |  |
| dimensions * | `BreakdownDimension[]` |  |  |
| measures * | `BreakdownMeasure[]` |  |  |
| title | `string` |  |  |
| defaultMeasure | `string` |  |  |
| defaultSlice | `string` |  |  |
| defaultSegment | `string` |  |  |
| onSelectionChange | `(selection:BreakdownSelection)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { BreakdownChart } from '@guynachshon/components/BreakdownChart';
export default function Example() {
  const [selection, setSelection] = useState('');
  return (
    <>
      <BreakdownChart
        title="Workload"
        records={[
          { status: 'Planned', team: 'Design', hours: 3 },
          { status: 'Planned', team: 'Engineering', hours: 5 },
          { status: 'Done', team: 'Engineering', hours: 2 },
        ]}
        dimensions={[
          { key: 'status', label: 'Status', values: ['Planned', 'Done'] },
          { key: 'team', label: 'Team', values: ['Design', 'Engineering'] },
        ]}
        measures={[
          { key: 'count', label: 'Tasks', unit: 'tasks' },
          { key: 'hours', label: 'Hours', unit: 'hours', field: 'hours' },
        ]}
        onSelectionChange={(value) => setSelection(JSON.stringify(value))}
      />
      <output aria-label="Breakdown selection">{selection}</output>
    </>
  );
}
```
