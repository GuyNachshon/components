# TrendChart

A line, bar or sparkline chart for one or more series over labeled points, with a tooltip, previous period series, and animated updates.

- Group: Charts & data
- Import: `import { TrendChart } from "@guynachshon/components/TrendChart";`
- Copy the source: `npx github:GuyNachshon/components add TrendChart`
- Source: `src/TrendChart.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| labels * | `readonly string[]` |  |  |
| tooltipLabels | `readonly string[]` |  |  |
| series * | `readonly TrendChartSeries[]` |  |  |
| variant | `'line'\|'bar'\|'sparkline'` |  |  |
| format | `(value:number)=>string` |  |  |
| axisFormat | `(value:number)=>string` |  |  |
| height | `number` |  |  |
| axis | `boolean\|'x'` |  |  |
| tooltip | `boolean` |  |  |
| zero | `boolean` |  |  |
| index | `number\|null` |  |  |
| onIndexChange | `(index:number\|null)=>void` |  |  |
| defaultIndex | `number` |  |  |
| label | `string` |  |  |
| emptyText | `string` |  |  |
| fill | `boolean` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { TrendChart } from '@guynachshon/components/TrendChart';
export default function Example() {
  const [index, setIndex] = useState<number | null>(null);
  const [variant, setVariant] = useState<'line' | 'bar'>('line');
  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <TrendChart
        label="Review activity"
        labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[
          { label: 'This week', values: [12, 18, 16, 24, 28] },
          { label: 'Previous week', values: [10, 12, 18, 16, 20], previous: true },
        ]}
        variant={variant}
        index={index}
        onIndexChange={setIndex}
      />
      <button onClick={() => setVariant((value) => (value === 'line' ? 'bar' : 'line'))}>
        Switch chart
      </button>
      <output aria-live="polite">
        {index === null ? 'Inspect a day' : `Inspecting day ${index + 1}`}
      </output>
    </div>
  );
}
```
