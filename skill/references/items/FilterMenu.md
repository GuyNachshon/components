# FilterMenu

A filter card with removable chips for active filters and collapsible groups of checkbox options with counts, operated by arrow keys.

- Group: Overlays
- Import: `import { FilterMenu } from "@guynachshon/components/FilterMenu";`
- Copy the source: `npx github:GuyNachshon/components add FilterMenu`
- Source: `src/FilterMenu.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| groups * | `FilterGroup[]` |  |  |
| value | `FilterValue` |  | Controlled value |
| defaultValue | `FilterValue` | `{}` | Starting value when uncontrolled |
| onChange | `(value: FilterValue) => void` |  |  |
| defaultOpen | `string[]` |  | Groups that start open – by default the first one |
| title | `string` | `"Filters"` |  |
| hints | `boolean` | `true` | Show the keyboard hints as the last row of the card |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { FilterMenu } from '@guynachshon/components/FilterMenu';

export default function Example() {
  return (
    <FilterMenu
      groups={[
        {
          id: 'status',
          label: 'Status',
          options: [
            { id: 'active', label: 'Active' },
            { id: 'paused', label: 'Paused' },
          ],
        },
      ]}
    />
  );
}
```
