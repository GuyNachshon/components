# ToolActivity

A chart of daily tool call counts stacked by tool, with a legend and the latest total, plus an optional action button.

- Group: AI & models
- Import: `import { ToolActivity } from "@guynachshon/components/ToolActivity";`
- Copy the source: `npx github:GuyNachshon/components add ToolActivity`
- Source: `src/ToolActivity.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tools * | `ToolActivityTool[]` |  |  |
| days * | `ToolActivityDay[]` |  |  |
| latestLabel | `string` |  |  |
| unit | `string` |  |  |
| title | `string` |  |  |
| icon | `ReactNode` |  |  |
| actionLabel | `string` |  |  |
| onAction | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ToolActivity } from '@guynachshon/components/ToolActivity';
export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ToolActivity
        tools={[
          { id: 'docs', name: 'Documents' },
          { id: 'search', name: 'Search' },
        ]}
        days={[
          { label: 'Mon', counts: { docs: 12, search: 6 } },
          { label: 'Tue', counts: { docs: 18, search: 9 } },
          { label: 'Wed', counts: { docs: 23, search: 11 } },
        ]}
        latestLabel="Wednesday"
        onAction={() => setOpen(true)}
      />
      <output aria-label="Activity navigation">{open ? 'Opened details' : ''}</output>
    </>
  );
}
```
