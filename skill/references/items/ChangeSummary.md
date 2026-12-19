# ChangeSummary

A single card listing what changed since last time, one metric per row, each with a green, red, or gray trend arrow.

- Group: Apps
- Import: `import { ChangeSummary } from "@guynachshon/components/ChangeSummary";`
- Copy the source: `npx github:GuyNachshon/components add ChangeSummary`
- Source: `src/ChangeSummary.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `"What's changed"` |  |
| period | `string` |  | Small text on the right of the heading, e.g. "This week" |
| icon | `ReactNode` |  |  |
| changes * | `MetricChange[]` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { ChangeSummary } from '@guynachshon/components/ChangeSummary';

export default function Example() {
  return (
    <ChangeSummary
      changes={[
        { label: 'Revenue', change: 'Up 12% to $24,800', tone: 'good' },
        { label: 'Response time', change: 'Down to 180 ms', tone: 'good', direction: 'down' },
      ]}
    />
  );
}
```
