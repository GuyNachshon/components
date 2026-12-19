# NotificationStack

A stack of notice cards where only the front is readable and the rest peek below; dismissing it slides the next up.

- Group: Overlays
- Import: `import { NotificationStack } from "@guynachshon/components/NotificationStack";`
- Copy the source: `npx github:GuyNachshon/components add NotificationStack`
- Source: `src/NotificationStack.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| notices * | `Notice[]` |  |  |
| onDismiss | `(notice: Notice) => void` |  | Called after a notice was dismissed |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { NotificationStack } from '@guynachshon/components/NotificationStack';

export default function Example() {
  return (
    <NotificationStack
      notices={[
        {
          id: '1',
          title: 'Report ready',
          text: 'Your weekly summary is ready to review.',
          badge: 'Workspace',
        },
        { id: '2', title: 'All caught up', text: 'No pending tasks.' },
      ]}
    />
  );
}
```
