# FormField

A wrapper around any input adding a label, required or optional mark, hint, error message, and count, and wiring its id and ARIA attributes.

- Group: Inputs
- Import: `import { FormField } from "@guynachshon/components/FormField";`
- Copy the source: `npx github:GuyNachshon/components add FormField`
- Source: `src/FormField.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Shown above the control and tied to it |
| hint | `ReactNode` |  | A quiet line under the control – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the control invalid and shows this under it, in place of the hint; true marks it without a message |
| required | `boolean` | `false` | A small mark after the label, and aria-required on the control |
| optional | `boolean` | `false` | "Optional" next to the label – for forms where most fields are required |
| counter | `ReactNode` |  | Under the control at the end, e.g. "12/40" – read out with the hint |
| disabled | `boolean` | `false` | Dims the field and disables the control |
| htmlFor | `string` |  | The control's id – it keeps its own id if it has one, otherwise one is made up |
| children * | `ReactElement \| ((control: FormFieldControlProps) => ReactNode)` |  | One control element – it gets the ids and aria attributes – or a function that spreads them where they belong |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { TextField } from '@guynachshon/components/TextField';
import { FormField } from '@guynachshon/components/FormField';

export default function Example() {
  return (
    <FormField label="Project name" hint="Keep it short.">
      {({ labelId, ...props }) => (
        <TextField {...props} aria-labelledby={labelId} placeholder="Field notes" />
      )}
    </FormField>
  );
}
```
