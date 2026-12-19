# TextField

A single line input with label, hint, error, prefix and suffix, sizes, character count, and clear, reveal password or copy buttons.

- Group: Inputs
- Import: `import { TextField } from "@guynachshon/components/TextField";`
- Copy the source: `npx github:GuyNachshon/components add TextField`
- Source: `src/TextField.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it, in place of the hint |
| prefix | `ReactNode` |  | Text or an icon inside the field, before the value – e.g. "https://" or a search icon |
| suffix | `ReactNode` |  | Text or an icon inside the field, after the value – e.g. ".acme.app" or "USD" |
| size | `"sm" \| "md" \| "lg"` | `"md"` | sm 28 · md 32 · lg 36 high |
| optional | `boolean` | `false` | "Optional" next to the label |
| clearable | `boolean` | `false` | A small × that empties the field while it has a value |
| copyable | `boolean` | `false` | A copy button – for API keys, links and IDs, usually with readOnly |
| counter | `boolean` | `false` | Shows "12/40" under the field; needs maxLength |
| onClear | `() => void` |  | Called after the × emptied the field (onChange fires too) |
| inputClassName | `string` |  | Extra class on the input itself; className goes on the wrapper |

`*` required. Also takes every native `<input>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { TextField } from '@guynachshon/components/TextField';

export default function Example() {
  return (<TextField label="Project name" placeholder="Field notes" clearable />);
}
```
