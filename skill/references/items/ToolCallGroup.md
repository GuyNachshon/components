# ToolCallGroup

Several tool call cards folded into one quiet line such as "Used 3 tools · 2.4s" that opens to show each call.

- Group: AI & models
- Import: `import { ToolCallGroup } from "@guynachshon/components/ToolCallCard";`
- Copy the source: `npx github:GuyNachshon/components add ToolCallCard`
- Source: `src/ToolCallCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children * | `ReactNode` |  | ToolCallCard elements – the group reads their name, icon, status and duration |
| label | `string` |  | Label once all calls are done – defaults to "Used 3 tools" |
| runningLabel | `string` | `"Using tools…"` | Label while any call is running |
| duration | `number` |  | Total duration in ms – otherwise the sum of the cards' durations, or the time measured while running |
| defaultOpen | `boolean` | `false` |  |
| open | `boolean` |  |  |
| onOpenChange | `(open: boolean) => void` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { ToolCallCard } from '@guynachshon/components/ToolCallCard';

export default function Example() {
  return (
    <ToolCallCard
      name="search_projects"
      status="success"
      summary="Found 3 matching projects"
      args={{ query: 'design' }}
      result={{ count: 3 }}
      duration={240}
    />
  );
}
```
