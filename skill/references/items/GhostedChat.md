# GhostedChat

A small illustration of three unanswered outgoing messages, the last marked Read with a red glow, and a thumbs-down reply on hover.

- Group: AI & models
- Import: `import { GhostedChat } from "@guynachshon/components/GhostedChat";`
- Copy the source: `npx github:GuyNachshon/components add GhostedChat`
- Source: `src/GhostedChat.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| messages * | `[string, string, string]` |  |  |
| status | `string` | `"No new messages"` |  |
| readLabel | `string` | `"Read"` |  |
| reply | `import("react").ReactNode` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"A chat with three unanswered messages marked as read"` | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { GhostedChat } from '@guynachshon/components/GhostedChat';
export default function Example() {
  return (
    <GhostedChat
      messages={[
        'Hello team',
        'Any feedback on the latest draft?',
        'Let me know when you have a moment.',
      ]}
      reply="Thanks!"
    />
  );
}
```
