# ScrollArea

A scrollable box with a slim custom scrollbar that appears on hover or scroll, a draggable thumb, track paging, and optional edge fades.

- Group: Layout
- Import: `import { ScrollArea } from "@guynachshon/components/ScrollArea";`
- Copy the source: `npx github:GuyNachshon/components add ScrollArea`
- Source: `src/ScrollArea.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Which way it scrolls – vertical, horizontal or both |
| type | `"hover" \| "scroll" \| "always"` | `"hover"` | When the scrollbar shows: on hover and while scrolling · only while scrolling · always (when there is more) |
| fade | `boolean` | `false` | Soft fades at the edges where there is more to scroll |
| maxHeight | `number \| string` |  | The most it grows before it scrolls – or give it a height with className / style |
| viewportRef | `Ref<HTMLDivElement>` |  | The element that scrolls – for scrollTo, scrollTop or an observer |
| onScroll | `UIEventHandler<HTMLDivElement>` |  | Fires on the element that scrolls |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { ScrollArea } from '@guynachshon/components/ScrollArea';

export default function Example() {
  return (
    <ScrollArea style={{ height: 200 }}>
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i}>Activity {i + 1} · Project updated</p>
      ))}
    </ScrollArea>
  );
}
```
