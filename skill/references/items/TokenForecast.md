# TokenForecast

A usage chart of tokens used so far with a forecast fan of likely and possible ranges, a period switch, event markers, and inspection.

- Group: Charts & data
- Import: `import { TokenForecast } from "@guynachshon/components/TokenForecast";`
- Copy the source: `npx github:GuyNachshon/components add TokenForecast`
- Source: `src/TokenForecast.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| periods | `readonly TokenForecastPeriod[]` |  |  |
| period | `string` |  |  |
| onPeriodChange | `(id:string)=>void` |  |  |
| points * | `readonly TokenForecastPoint[]` |  |  |
| events | `readonly TokenForecastEvent[]` |  |  |
| usedLabel | `string` |  |  |
| forecastLabel | `string` |  |  |
| likelyLabel | `string` |  |  |
| possibleLabel | `string` |  |  |
| unit | `string` |  |  |
| format | `(value:number)=>string` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { TokenForecast } from '@guynachshon/components/TokenForecast';
const points = [
  { label: 'Jan 5', value: 1.2e6, tick: 'Jan' },
  { label: 'Jan 12', value: 1.5e6 },
  { label: 'Jan 19', value: 1.4e6 },
  { label: 'Jan 26', value: 1.9e6, tick: 'Jan' },
  { label: 'Feb 2', value: 2.2e6, forecast: 2.2e6, low: 2e6, high: 2.4e6 },
  { label: 'Feb 9', forecast: 2.6e6, low: 2.2e6, high: 3e6 },
  { label: 'Feb 16', forecast: 3e6, low: 2.4e6, high: 3.6e6 },
];
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <TokenForecast
        title="Token usage forecast"
        usedLabel="Used this week"
        forecastLabel="Forecast by month end"
        periods={[
          { id: '3m', label: '3 months' },
          { id: '12m', label: '12 months' },
        ]}
        period="3m"
        points={points}
        events={[{ at: 3, label: 'Model upgrade' }]}
        format={(value) => `${(value / 1e6).toFixed(1)}M`}
      />
    </div>
  );
}
```
