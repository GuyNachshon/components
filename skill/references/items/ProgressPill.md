# ProgressPill

A compact pill for a running task showing task name, who is working, the current step label, a progress bar, and a finished state.

- Group: Agents
- Import: `import { ProgressPill } from "@guynachshon/components/ProgressPill";`
- Copy the source: `npx github:GuyNachshon/components add ProgressPill`
- Source: `src/ProgressPill.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  | Task name shown at the top of the pill. |
| name | `string` |  | Who is working; shown before the current step. |
| agent | `string` |  | Identity that seeds the pixel mark, so the same id always draws the same pattern. |
| steps * | `string[]` |  | Ordered step labels. The pill shows the label at `step`. |
| step | `number` |  | Index of the active step, starting at 0. |
| done | `boolean` |  | Shows the finished state at 100%. |
| motion | `boolean` |  | Decorative animation (pulsing mark, sheen, glow). Set false to turn it off. Default true. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ProgressPill } from '@guynachshon/components/ProgressPill';
export default function ProgressPillExample() {
  return (
    <ProgressPill
      title="Q3 revenue report"
      name="Analyst"
      agent="analyst"
      steps={['Read 24 sources', 'Pull the numbers', 'Draft the report']}
      step={1}
    />
  );
}
```
