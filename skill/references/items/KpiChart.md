# KpiChart

A multi-series metric chart with a headline value and delta, where hover or arrow keys inspect each point in a tooltip.

- Group: Charts & data
- Import: `import { KpiChart } from "@guynachshon/components/KpiChart";`
- Copy the source: `npx github:GuyNachshon/components add KpiChart`
- Source: `src/KpiChart.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| value * | `ReactNode` |  |  |
| delta | `number` |  |  |
| labels * | `readonly string[]` |  |  |
| tooltipLabels | `readonly string[]` |  |  |
| series * | `readonly KpiChartSeries[]` |  |  |
| format | `(value:number)=>string` |  |  |
| footer | `ReactNode` |  |  |
| defaultIndex | `number` |  |  |
| emptyText | `string` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { KpiChart } from '@guynachshon/components/KpiChart';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <KpiChart
        title="Completed reviews"
        value="128"
        delta={18}
        labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        tooltipLabels={['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']}
        series={[
          { label: 'Research', color: '#0190fe', values: [12, 18, 16, 24, 28] },
          { label: 'Writing', color: '#a651f0', values: [8, 10, 14, 16, 18] },
        ]}
        footer="Completed work recorded by the workspace"
      />
    </div>
  );
}
```
