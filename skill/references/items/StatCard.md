# StatCard

A metric card with a label and animated value, a change indicator that can treat lower as better, and optional chart or action.

- Group: Charts & data
- Import: `import { StatCard } from "@guynachshon/components/StatCard";`
- Copy the source: `npx github:GuyNachshon/components add StatCard`
- Source: `src/StatCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label * | `string` |  |  |
| value * | `number\|string\|null` |  |  |
| format | `(value:number)=>string` |  |  |
| change | `number` |  |  |
| changeFormat | `(value:number)=>string` |  |  |
| changeLabel | `string` |  |  |
| lowerIsBetter | `boolean` |  |  |
| icon | `ReactNode` |  |  |
| chart | `ReactNode` |  |  |
| layout | `'stacked'\|'inline'` |  |  |
| footer | `ReactNode` |  |  |
| loading | `boolean` |  |  |
| href | `string` |  |  |
| onClick | `MouseEventHandler<HTMLButtonElement>` |  |  |
| hitProps | `HTMLAttributes<HTMLElement>` |  |  |
| action | `ReactNode` |  |  |
| selected | `boolean` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { StatCard } from '@guynachshon/components/StatCard';
export default function Example() {
  const [opened, setOpened] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <StatCard
        label="Completed reviews"
        value={128}
        change={18}
        changeLabel="vs. previous week"
        onClick={() => setOpened(true)}
        footer="Project workspace"
      />
      <output aria-live="polite">
        {opened ? 'Review report requested' : 'Select the metric to open its report'}
      </output>
    </div>
  );
}
```
