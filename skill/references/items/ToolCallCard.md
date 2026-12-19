# ToolCallCard

A card for one agent tool call showing name, summary and status with a live timer, expandable to JSON arguments and result, with retry.

- Group: AI & models
- Import: `import { ToolCallCard } from "@guynachshon/components/ToolCallCard";`
- Copy the source: `npx github:GuyNachshon/components add ToolCallCard`
- Source: `src/ToolCallCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  | Tool name as the agent calls it, shown in mono – e.g. "search_web" |
| summary | `ReactNode` |  | Short human summary – e.g. "Searched the web for 'CRM pricing 2026'" |
| icon | `ReactNode` |  | Icon in the tile on the left – defaults to a wrench |
| status * | `ToolCallStatus` |  |  |
| args | `unknown` |  | Arguments the tool was called with – objects are pretty-printed, JSON strings parsed |
| result | `unknown` |  | What the tool returned – objects are pretty-printed, JSON strings parsed, other text shown as is |
| error | `string` |  | Error message, shown when status is "error" |
| startedAt | `number` |  | When the call started (ms since epoch, e.g. Date.now()) – the live timer counts from here |
| duration | `number` |  | Final duration in ms – otherwise measured while the card shows "running" |
| defaultOpen | `boolean` | `false` | Start expanded (uncontrolled) |
| open | `boolean` |  | Expanded state (controlled) |
| onOpenChange | `(open: boolean) => void` |  |  |
| openOnError | `boolean` | `true` | Opens the card when the call fails and closes it again on the next run, unless someone toggled it |
| onRetry | `() => void` |  | Shows a Retry button next to the error |
| maxCodeHeight | `number` | `220` | Height in px after which arguments and result are capped with a fade and "Show all" |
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
