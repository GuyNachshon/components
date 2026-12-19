# ResizableHandle

The draggable, keyboard operable divider between two panes of a ResizablePanelGroup.

- Group: Layout
- Import: `import { ResizableHandle } from "@guynachshon/components/ResizablePanelGroup";`
- Copy the source: `npx github:GuyNachshon/components add ResizablePanelGroup`
- Source: `src/ResizablePanelGroup.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| withHandle | `boolean` | `false` | A small grip on the line, so it reads as draggable |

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
