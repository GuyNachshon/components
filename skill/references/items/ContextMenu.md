# ContextMenu

A right-click menu opened at the pointer, or by long press or keyboard, with icons, shortcuts, dividers, destructive items, checks, and submenus.

- Group: Overlays
- Import: `import { ContextMenu } from "@guynachshon/components/ContextMenu";`
- Copy the source: `npx github:GuyNachshon/components add ContextMenu`
- Source: `src/ContextMenu.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children * | `ReactElement` |  | The area it opens on – exactly one element that takes a ref: a row, a card, a list, a canvas |
| items * | `ContextMenuItem[] \| ((target: HTMLElement) => ContextMenuItem[])` |  | The items – or a function that builds them for the element under the pointer (or the focused one), so one menu can cover a whole list: `(target) => target.closest("[data-file]") ? fileItems : listItems`. No items: the browser's own menu shows |
| title | `string` |  | A small heading above the items – it also names the menu |
| aria-label | `string` |  | Names the menu when there is no title |
| disabled | `boolean` |  | Never opens – the browser's own menu shows |
| onOpenChange | `(open: boolean, target: HTMLElement \| null) => void` |  | Called when it opens (with the element it opened on) and when it closes – e.g. to mark the row it is about |
| width | `number \| string` |  | The menu's width – by default it fits its items (at least 168px) |
| menuClassName | `string` |  | Classes on the menu panel |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { useState } from 'react';
import { ContextMenu } from '@guynachshon/components/ContextMenu';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <ContextMenu
      title="File actions"
      items={[{ label: 'Duplicate', onSelect: () => setCount(count + 1) }, { label: 'Archive' }]}
    >
      <Button variant="secondary">Right-click here · {count} copies</Button>
    </ContextMenu>
  );
}
```
