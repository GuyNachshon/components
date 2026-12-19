# TimePicker

A time of day field you can type into or open as a list of times at set intervals, with min and max limits.

- Group: Inputs
- Import: `import { TimePicker } from "@guynachshon/components/TimePicker";`
- Copy the source: `npx github:GuyNachshon/components add TimePicker`
- Source: `src/TimePicker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string \| null` |  | The chosen time as "HH:mm" (24 h) – makes it controlled; null shows the placeholder |
| defaultValue | `string \| null` | `null` | Starting time when uncontrolled |
| onChange | `(value: string \| null) => void` |  | Called with "HH:mm", or null when the field is cleared |
| step | `number` | `15` | Minutes between the times in the list – typing can still set any minute |
| min | `string` |  | The earliest time, "HH:mm" – the list starts here |
| max | `string` |  | The latest time, "HH:mm" |
| hourCycle | `12 \| 24` |  | 12 (9:30 PM) or 24 (21:30) hours – defaults to the locale's |
| locale | `string` |  | BCP 47 locale for how times are written – defaults to the browser's |
| placeholder | `string` |  | Shown while nothing is chosen – defaults to an example time in the right format |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it, in place of the hint |
| optional | `boolean` | `false` | "Optional" next to the label |
| size | `"sm" \| "md" \| "lg"` | `"md"` | sm 28 · md 32 · lg 36 high |
| disabled | `boolean` | `false` |  |
| name | `string` |  | Sends "HH:mm" with a form, through a hidden input |
| required | `boolean` |  |  |
| id | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| aria-label | `string` |  |  |
| ref | `Ref<HTMLInputElement>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { TimePicker } from '@guynachshon/components/TimePicker';

export default function Example() {
  return (<TimePicker label="Meeting time" defaultValue="09:30" locale="en-US" />);
}
```
