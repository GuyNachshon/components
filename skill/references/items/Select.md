# Select

A dropdown field for picking one option from a list, with icons, descriptions, a check on the chosen item, and type to jump.

- Group: Inputs
- Import: `import { Select } from "@guynachshon/components/Select";`
- Copy the source: `npx github:GuyNachshon/components add Select`
- Source: `src/Select.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| options * | `SelectOption[]` |  |  |
| value | `string \| null` |  | The chosen value – makes it controlled |
| defaultValue | `string \| null` | `null` |  |
| onChange | `(value: string, option: SelectOption) => void` |  |  |
| placeholder | `string` | `"Choose…"` | Shown while nothing is chosen |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it, in place of the hint |
| optional | `boolean` | `false` | "Optional" next to the label |
| size | `"sm" \| "md" \| "lg"` | `"md"` | sm 28 · md 32 · lg 36 high |
| disabled | `boolean` | `false` |  |
| name | `string` |  | Sends the value with a form, through a hidden input |
| required | `boolean` |  |  |
| id | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| aria-label | `string` |  |  |
| ref | `Ref<HTMLButtonElement>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Select } from '@guynachshon/components/Select';

export default function Example() {
  return (
    <Select
      label="Project status"
      options={[
        { value: 'active', label: 'Active' },
        { value: 'paused', label: 'Paused' },
        { value: 'complete', label: 'Complete' },
      ]}
    />
  );
}
```
