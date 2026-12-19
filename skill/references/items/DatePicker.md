# DatePicker

A date field that opens a month calendar to pick one day, with min and max limits, disabled days, and full keyboard navigation.

- Group: Inputs
- Import: `import { DatePicker } from "@guynachshon/components/DatePicker";`
- Copy the source: `npx github:GuyNachshon/components add DatePicker`
- Source: `src/DatePicker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `Date \| null` |  | The chosen day – makes it controlled; null shows the placeholder |
| defaultValue | `Date \| null` | `null` | Starting day when uncontrolled |
| onChange | `(date: Date) => void` |  | Called with the picked day (local midnight) |
| min | `Date` |  | Days before this can't be picked |
| max | `Date` |  | Days after this can't be picked |
| isDateDisabled | `(date: Date) => boolean` |  | Rules out single days, e.g. weekends – they stay visible but can't be picked |
| locale | `string` |  | BCP 47 locale for month names, weekdays and the shown value – defaults to the browser's |
| weekStartsOn | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` |  | 0 = Sunday … 6 = Saturday – defaults to the locale's first day of the week |
| placeholder | `string` | `"Pick a date"` | Shown while nothing is chosen |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it, in place of the hint |
| optional | `boolean` | `false` | "Optional" next to the label |
| size | `"sm" \| "md" \| "lg"` | `"md"` | sm 28 · md 32 · lg 36 high |
| disabled | `boolean` | `false` |  |
| name | `string` |  | Sends the day as YYYY-MM-DD with a form, through a hidden input |
| required | `boolean` |  |  |
| today | `Date` |  | "Today" for the marker – defaults to the real today |
| defaultOpen | `boolean` | `false` | Open the calendar right away (it doesn't take the focus) – nice for previews |
| id | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| aria-label | `string` |  |  |
| ref | `Ref<HTMLButtonElement>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { DatePicker } from '@guynachshon/components/DatePicker';

export default function Example() {
  return (<DatePicker label="Due date" locale="en-US" defaultValue={new Date(2026, 11, 18)} />);
}
```
