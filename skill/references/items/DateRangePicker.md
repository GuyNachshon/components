# DateRangePicker

A date range field with a two-month calendar, preset ranges, and an optional comparison period such as the previous period or year.

- Group: Inputs
- Import: `import { DateRangePicker } from "@guynachshon/components/DateRangePicker";`
- Copy the source: `npx github:GuyNachshon/components add DateRangePicker`
- Source: `src/DateRangePicker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `DateRange` |  |  |
| defaultValue | `DateRange` |  |  |
| onChange | `(range:DateRange,comparison:DateRange\|null,mode:DateRangeComparison)=>void` |  |  |
| presets | `readonly DateRangePreset[]` |  |  |
| compare | `boolean` |  |  |
| defaultCompare | `DateRangeComparison` |  |  |
| weekStartsOn | `0\|1` |  |  |
| min | `Date` |  |  |
| max | `Date` |  |  |
| today | `Date` |  |  |
| defaultOpen | `boolean` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { DateRangePicker, type DateRange } from '@guynachshon/components/DateRangePicker';
export default function Example() {
  const [value, setValue] = useState<DateRange>({
    start: new Date(2026, 11, 1),
    end: new Date(2026, 11, 14),
  });
  const [result, setResult] = useState('Choose a reporting period');
  return (
    <div style={{ width: '100%', maxWidth: 780, minHeight: 540 }}>
      <DateRangePicker
        value={value}
        today={new Date(2026, 11, 19)}
        defaultOpen
        defaultCompare="off"
        onChange={(range, comparison, mode) => {
          setValue(range);
          setResult(`${range.start.getDate()}–${range.end.getDate()} December · ${mode}`);
        }}
      />
      <output aria-live="polite" style={{ display: 'block', marginTop: 500 }}>
        {result}
      </output>
    </div>
  );
}
```
