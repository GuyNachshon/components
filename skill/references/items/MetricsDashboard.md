# MetricsDashboard

A sales dashboard with a switchable KPI chart for revenue, orders, or refunds over 7, 30, or 90 days, plus ranked lists.

- Group: Charts & data
- Import: `import { MetricsDashboard } from "@guynachshon/components/MetricsDashboard";`
- Copy the source: `npx github:GuyNachshon/components add MetricsDashboard`
- Source: `src/MetricsDashboard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  | Heading shown at the top-left. Omit for no title. |
| site | `string` |  | Subtitle beside the period label, for example a store name. Omit to hide. |
| defaultRange | `MetricsDashboardRange` |  | Initially selected period; the last 7, 30 or 90 entries of `data`. Default `'30d'`. |
| defaultMetric | `MetricsDashboardMetric` |  | Initially selected KPI. Default `'revenue'`. |
| data * | `readonly MetricsDashboardDay[]` |  | Daily series, oldest first. Required; the component renders no sample data. |
| products | `readonly MetricsDashboardShare[]` |  | Product breakdown rows. Default empty, which shows "No products yet". |
| channels | `readonly MetricsDashboardShare[]` |  | Channel breakdown rows. Default empty, which shows "No channels yet". |
| currency | `string` |  | ISO 4217 currency code for money values. Default `'USD'`. |
| onExport | `(range: MetricsDashboardRange, metric: MetricsDashboardMetric) => void` |  | Called with the selected period and metric when Export is pressed. |
| motion | `boolean` |  | Set to `false` to turn off decorative transitions. Default `true`. Reduced-motion is always respected. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import {
  MetricsDashboard,
  type MetricsDashboardDay,
} from '@guynachshon/components/MetricsDashboard';

const days: MetricsDashboardDay[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 0, i + 1);
  const orders = 40 + i;
  return { date, orders, revenue: orders * 60, refunded: Math.round(orders * 0.02) };
});

export default function Example() {
  return (
    <MetricsDashboard
      title="Sales"
      site="Example store"
      data={days}
      products={[
        { name: 'Tote', share: 0.6 },
        { name: 'Beanie', share: 0.4 },
      ]}
    />
  );
}
```
