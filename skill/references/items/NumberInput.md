# NumberInput

A numeric field with minus and plus buttons, arrow and page keys, optional unit, min and max clamping, locale formatting, label, hint, and error.

- Group: Inputs
- Import: `import { NumberInput } from "@guynachshon/components/NumberInput";`
- Copy the source: `npx github:GuyNachshon/components add NumberInput`
- Source: `src/NumberInput.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `number \| null` |  | The number; null is an empty field. Pass it with onValueChange to control the field |
| defaultValue | `number \| null` | `null` | The starting number when the field keeps its own value |
| onValueChange | `(value: number \| null) => void` |  | Called with the new number after a step, or when typing is done (blur or Enter) – null when emptied |
| min | `number` |  | The lowest value – typing less is raised to it, − stops there |
| max | `number` |  | The highest value – typing more is lowered to it, + stops there |
| step | `number` | `1` | How much − / + and the arrow keys change the value |
| largeStep | `number` |  | How much Page Up / Page Down change it – 10 steps by default |
| unit | `ReactNode` |  | Text after the value – e.g. "tokens" or "%" |
| prefix | `ReactNode` |  | Text or an icon before the value – e.g. "$" |
| locale | `string` |  | The locale the value is shown and read in – the browser's by default |
| formatOptions | `Intl.NumberFormatOptions` |  | How the value is shown, e.g. { maximumFractionDigits: 2 } or { style: "percent" } |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it, in place of the hint |
| optional | `boolean` | `false` | "Optional" next to the label |
| size | `"sm" \| "md" \| "lg"` | `"md"` | sm 28 · md 32 · lg 36 high |
| inputClassName | `string` |  | Extra class on the input itself; className goes on the wrapper |

`*` required. Also takes every native `<input>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { NumberInput } from '@guynachshon/components/NumberInput';

export default function Example() {
  return (<NumberInput label="Team size" defaultValue={5} min={1} max={100} />);
}
```
