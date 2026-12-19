# TipsPanel

A white card of short tips, each with an action button that marks it done, a scrolling tip list, and a fixed close row.

- Group: Apps
- Import: `import { TipsPanel } from "@guynachshon/components/TipsPanel";`
- Copy the source: `npx github:GuyNachshon/components add TipsPanel`
- Source: `src/TipsPanel.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `"Tips"` |  |
| tips * | `Tip[]` |  |  |
| onClose | `() => void` |  | Shows the Close button in the footer |
| closeLabel | `string` | `"Close"` |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { TipsPanel } from '@guynachshon/components/TipsPanel';
export default function Example() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <TipsPanel
        tips={[
          {
            id: '1',
            title: 'Stay in the loop',
            description: 'Get a weekly project summary.',
            action: 'Enable',
            doneLabel: 'Enabled',
            primary: true,
            onAction: () => setEnabled(true),
          },
        ]}
      />
      <p role="status">Demo notifications: {enabled ? 'on' : 'off'}</p>
    </>
  );
}
```
