# CommentThread

A comment with its replies in one card, where an assistant reply folds open for details, plus a reply field and thinking state.

- Group: Apps
- Import: `import { CommentThread } from "@guynachshon/components/CommentThread";`
- Copy the source: `npx github:GuyNachshon/components add CommentThread`
- Source: `src/CommentThread.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `"Comment"` |  |
| messages * | `ThreadMessage[]` |  |  |
| currentUser * | `ThreadAuthor` |  |  |
| assistant | `ThreadAuthor` |  | The assistant that answers – used for the thinking state |
| onReply | `(text: string, message: ThreadMessage) => ThreadMessage \| Promise<ThreadMessage \| void> \| void` |  | Called with the text and the new message (including its stable ID). Persist that ID when updating messages. Return a message (or a promise of one) to let the assistant answer; return nothing to just post the reply. |
| onClose | `() => void` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { CommentThread, type ThreadMessage } from '@guynachshon/components/CommentThread';
import { useState } from 'react';
export default function Example() {
  const [messages, setMessages] = useState<ThreadMessage[]>([
    {
      id: '1',
      author: { name: 'Alex' },
      createdAt: new Date('2026-12-18T12:00:00Z'),
      text: 'The new layout is ready for review.',
    },
  ]);
  return (
    <CommentThread
      currentUser={{ name: 'You' }}
      messages={messages}
      onReply={(_, message) => setMessages((current) => [...current, message])}
    />
  );
}
```
