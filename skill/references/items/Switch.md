# Switch

A labeled on or off toggle for settings that apply immediately, with an optional description, start or end placement, and two sizes.

- Group: Inputs
- Import: `import { Switch } from "@guynachshon/components/Switch";`
- Copy the source: `npx github:GuyNachshon/components add Switch`
- Source: `src/Switch.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Shown next to the switch; clicking it toggles |
| description | `ReactNode` |  | A quiet second line under the label |
| placement | `"start" \| "end"` | `"start"` | start: the switch before the text · end: after it, across the row – the settings look |
| size | `"sm" \| "md"` | `"md"` | sm 16 · md 20 high |

`*` required. Also takes every native `<input>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Switch } from '@guynachshon/components/Switch';

export default function Example() {
  return (<Switch label="Enable notifications" defaultChecked />);
}
```
