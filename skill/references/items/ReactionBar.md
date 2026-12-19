# ReactionBar

A row of like, comment, repost, and share chips that toggle on tap, with counts that roll digit by digit and abbreviate.

- Group: Inputs
- Import: `import { ReactionBar } from "@guynachshon/components/ReactionBar";`
- Copy the source: `npx github:GuyNachshon/components add ReactionBar`
- Source: `src/ReactionBar.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| reactions | `Partial<Record<ReactionKey, ReactionState>>` | `{}` | Starting counts and whether each action is already taken |
| onReact | `(key: ReactionKey, state: Required<ReactionState>) => void \| Promise<void>` |  | Called after an action was toggled, with its new state |
| actions | `ReactionKey[]` | `["like", "comment", "repost", "share"]` | Hide actions you don't need |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import {
  ReactionBar,
  type ReactionState,
  type ReactionKey,
} from '@guynachshon/components/ReactionBar';
export default function Example() {
  const [reactions, setReactions] = useState<Partial<Record<ReactionKey, ReactionState>>>({
    like: { count: 12 },
  });
  return (
    <ReactionBar
      reactions={reactions}
      actions={['like']}
      onReact={(key, value) => setReactions((current) => ({ ...current, [key]: value }))}
    />
  );
}
```
