# BillingSchedule

An editor for a billing schedule phase where you add product lines with price, repeat and timing, apply discounts, and see totals.

- Group: Charts & data
- Import: `import { BillingSchedule } from "@guynachshon/components/BillingSchedule";`
- Copy the source: `npx github:GuyNachshon/components add BillingSchedule`
- Source: `src/BillingSchedule.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  |  |
| currency | `string` |  |  |
| catalog * | `BillingProduct[]` |  |  |
| value * | `BillingScheduleValue` |  |  |
| onChange * | `(value:BillingScheduleValue)=>void` |  |  |
| discountPercent | `number` |  |  |
| minimumAmount | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  BillingSchedule,
  type BillingScheduleValue,
} from '@guynachshon/components/BillingSchedule';
export default function Example() {
  const [value, setValue] = useState<BillingScheduleValue>({
    phase: 'Build-out phase',
    start: '2026-01-01',
    duration: 'milestone',
    lines: [
      {
        id: 'setup',
        kind: 'product',
        name: 'Set-up fee',
        repeat: 'once',
        price: 4999,
        timing: 'advance',
      },
    ],
  });
  return (
    <>
      <BillingSchedule
        value={value}
        onChange={setValue}
        catalog={[{ name: 'Platform licence', repeat: 'monthly', price: 1200 }]}
        discountPercent={10}
        minimumAmount={10000}
      />
      <output aria-label="Billing schedule state">{JSON.stringify(value)}</output>
    </>
  );
}
```
