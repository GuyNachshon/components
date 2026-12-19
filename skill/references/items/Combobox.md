# Combobox

A searchable select with single or multiple choice, grouped options with hints and icons, tag chips, and optional creation of new options.

- Group: Inputs
- Import: `import { Combobox } from "@guynachshon/components/Combobox";`
- Copy the source: `npx github:GuyNachshon/components add Combobox`
- Source: `src/Combobox.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| options * | `ComboboxOption[]` |  |  |
| multiple | `boolean` |  |  |
| value | `string[]` |  |  |
| defaultValue | `string[]` |  |  |
| onChange | `(values:string[],options:ComboboxOption[])=>void` |  |  |
| placeholder | `string` |  |  |
| creatable | `boolean` |  |  |
| onCreate | `(text:string)=>ComboboxOption` |  |  |
| createLabel | `(text:string)=>string` |  |  |
| maxVisibleTags | `number` |  |  |
| label | `string` |  |  |
| defaultOpen | `boolean` |  |  |
| emptyText | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { Combobox } from '@guynachshon/components/Combobox';
export default function Example() {
  const [value, setValue] = useState<string[]>(['design']);
  return (
    <>
      <Combobox
        label="Teams"
        options={[
          { value: 'design', label: 'Design', color: '#a651f0' },
          { value: 'engineering', label: 'Engineering', color: '#0190fe' },
          { value: 'research', label: 'Research', color: '#13b3a0' },
        ]}
        value={value}
        onChange={setValue}
        creatable
        onCreate={(label) => ({ value: label.toLowerCase(), label })}
      />
      <output aria-label="Selected teams">{value.join(',')}</output>
    </>
  );
}
```
