# ResizablePanelGroup

A split layout of side by side or stacked panes with draggable, keyboard operable dividers, percent sizes, minimum and maximum limits, and collapsible panes.

- Group: Layout
- Import: `import { ResizablePanelGroup } from "@guynachshon/components/ResizablePanelGroup";`
- Copy the source: `npx github:GuyNachshon/components add ResizablePanelGroup`
- Source: `src/ResizablePanelGroup.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| direction | `"horizontal" \| "vertical"` | `"horizontal"` | horizontal: panes side by side · vertical: stacked |
| onLayout | `(sizes: number[]) => void` |  | Called with every pane's size in % (in order) after the user resizes – store it to bring the layout back |
| keyboardStep | `number` | `5` | How far an arrow key moves a handle, in % (Shift: 2 ×) |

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
