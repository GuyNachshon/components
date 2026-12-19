# KpiBoard

A dashboard of key metrics with switchable date ranges and segments, comparing current figures against the previous period, with setup and action buttons.

- Group: Charts & data
- Import: `import { KpiBoard } from "@guynachshon/components/KpiBoard";`
- Copy the source: `npx github:GuyNachshon/components add KpiBoard`
- Source: `src/KpiBoard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| data * | `Readonly<Record<string,KpiBoardRangeData>>` |  | Figures keyed by range id. Each entry must match a `ranges` id. |
| ranges | `readonly KpiBoardOption[]` | `[]` | Selectable date ranges. The range picker is hidden when empty. |
| range | `string` |  | Controlled range id. |
| defaultRange | `string` |  | Initial range id when uncontrolled. Defaults to the first range. |
| onRangeChange | `(id:string) => void` |  |  |
| segments | `readonly KpiBoardOption[]` |  | Selectable overview segments. Requires `data.overview.segments` keyed by id. |
| segment | `string` |  | Controlled segment id. |
| defaultSegment | `string` |  | Initial segment id when uncontrolled. Defaults to the first segment. |
| onSegmentChange | `(id:string) => void` |  |  |
| compareLabel | `string` |  | Caption after the overview and focus deltas. |
| currentLabel | `string` |  | Label for the current period in the focus legend. |
| previousLabel | `string` |  | Label for the previous period in the focus legend. |
| formatMoney | `(value:number) => string` |  | Formats money values. Defaults to USD. |
| icon | `ReactNode` |  | Icon shown next to the focus metric. |
| title | `string` |  | Board heading. |
| setup | `KpiBoardAction` |  | Optional button in the focus card header. |
| action | `KpiBoardAction` |  | Optional button at the bottom of the focus card. |
| motion | `boolean` |  | Set false to turn off decorative animation (count-up, entrance rise, chart transitions). |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { KpiBoard, type KpiBoardRangeData } from '@guynachshon/components/KpiBoard';

const last7: KpiBoardRangeData = {
  stats: [
    {
      id: 'signups',
      label: 'New signups',
      kind: 'count',
      labels: ['Mon', 'Tue', 'Wed'],
      values: [12, 18, 15],
      previous: 40,
    },
    {
      id: 'churn',
      label: 'Churned',
      kind: 'count',
      labels: ['Mon', 'Tue', 'Wed'],
      values: [2, 1, 3],
      previous: 6,
      lowerIsBetter: true,
    },
  ],
  overview: {
    title: 'Bookings',
    labels: ['Mon', 'Tue', 'Wed'],
    current: [120, 150, 140],
    previous: [100, 130, 110],
  },
  focus: {
    title: 'Seats',
    metric: 'Seats added',
    unit: 'seats',
    labels: ['Mon', 'Tue', 'Wed'],
    values: [5, 7, 4],
    previous: 14,
  },
};

export default function Example() {
  return (
    <KpiBoard
      title="Weekly KPIs"
      ranges={[{ id: '7d', label: 'Last 7 days' }]}
      data={{ '7d': last7 }}
    />
  );
}
```
