# MeteringChart

A usage bar chart over time with a hover breakdown tooltip, period totals, and a live mode that highlights the latest sample.

- Group: Charts & data
- Import: `import { MeteringChart } from "@guynachshon/components/MeteringChart";`
- Copy the source: `npx github:GuyNachshon/components add MeteringChart`
- Source: `src/MeteringChart.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| data * | `readonly MeteringPoint[]` |  |  |
| totals | `readonly MeteringTotal[]` |  |  |
| period | `ReactNode` |  |  |
| live | `boolean` |  |  |
| badge | `ReactNode` |  |  |
| format | `(value:number)=>string` |  |  |
| axisFormat | `(value:number)=>string` |  |  |
| colors | `readonly string[]` |  |  |
| accent | `string` |  |  |
| height | `number` |  |  |
| emptyText | `string` |  |  |
| breakdownLimit | `number` |  |  |
| otherLabel | `string` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { MeteringChart } from '@guynachshon/components/MeteringChart';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <MeteringChart
        title="Workspace usage"
        period="Last 6 hours"
        data={[
          { label: '09:00', value: 120 },
          { label: '10:00', value: 180 },
          { label: '11:00', value: 90 },
          { label: '12:00', value: 240 },
          { label: '13:00', value: 160 },
          {
            label: '14:00',
            value: 210,
            breakdown: [
              { label: 'Research', value: 140 },
              { label: 'Writing', value: 70 },
            ],
          },
        ]}
        totals={[{ label: 'Requests', value: 1000 }]}
        live
      />
    </div>
  );
}
```
