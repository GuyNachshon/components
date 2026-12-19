# CompactBreakdown

A compact card splitting a total into labeled colored segments with values, a change percentage, and period tabs that switch the data.

- Group: Charts & data
- Import: `import { CompactBreakdown } from "@guynachshon/components/CompactBreakdown";`
- Copy the source: `npx github:GuyNachshon/components add CompactBreakdown`
- Source: `src/CompactBreakdown.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  |  |
| items * | `CompactBreakdownItem[]` |  |  |
| periods | `CompactBreakdownPeriod[]` |  |  |
| period | `string` |  |  |
| defaultPeriod | `string` |  |  |
| onPeriodChange | `(period:string)=>void` |  |  |
| delta | `number` |  |  |
| format | `(value:number)=>string` |  |  |
| totalLabel | `string` |  |  |
| footer | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { CompactBreakdown } from '@guynachshon/components/CompactBreakdown';
const data: Record<string, { label: string; value: number }[]> = {
  '7d': [
    { label: 'Direct', value: 4820 },
    { label: 'Organic search', value: 3910 },
    { label: 'Referrals', value: 2240 },
  ],
  '30d': [
    { label: 'Direct', value: 16900 },
    { label: 'Organic search', value: 18400 },
    { label: 'Referrals', value: 7300 },
  ],
};
export default function Example() {
  const [period, setPeriod] = useState('7d');
  return (
    <>
      <CompactBreakdown
        title="Traffic"
        items={data[period]}
        periods={[
          { id: '7d', label: '7d' },
          { id: '30d', label: '30d' },
        ]}
        period={period}
        onPeriodChange={setPeriod}
      />
      <output aria-label="Breakdown period">{period}</output>
    </>
  );
}
```
