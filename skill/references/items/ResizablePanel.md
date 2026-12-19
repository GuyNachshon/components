# ResizablePanel

One pane inside a ResizablePanelGroup, with its default, minimum and maximum size in percent and optional collapsing.

- Group: Layout
- Import: `import { ResizablePanel } from "@guynachshon/components/ResizablePanelGroup";`
- Copy the source: `npx github:GuyNachshon/components add ResizablePanelGroup`
- Source: `src/ResizablePanelGroup.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultSize | `number` |  | The size it starts at, in % of the group; panes without one share what is left |
| minSize | `number` | `0` | The smallest it gets, in % |
| maxSize | `number` | `100` | The largest it gets, in % |
| collapsible | `boolean` | `false` | Snaps to collapsedSize when dragged past half its minimum – Enter on its handle folds it and brings it back |
| collapsedSize | `number` | `0` | Its size when folded, in % – 0 hides it; a little more keeps an icon rail |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from '@guynachshon/components/ResizablePanelGroup';

export default function Example() {
  return (
    <ResizablePanelGroup style={{ height: 200 }}>
      <ResizablePanel id="left">
        <p>Drag the divider</p>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel id="right">
        <p>Or focus it and use arrow keys</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
```
