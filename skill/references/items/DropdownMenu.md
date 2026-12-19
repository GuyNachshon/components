# DropdownMenu

A menu opened from any trigger, with icons, shortcuts, dividers, destructive items, radio and checkbox choices, submenus, and type-ahead.

- Group: Overlays
- Import: `import { DropdownMenu } from "@guynachshon/components/DropdownMenu";`
- Copy the source: `npx github:GuyNachshon/components add DropdownMenu`
- Source: `src/DropdownMenu.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| trigger * | `(props: { open: boolean; toggle: (event?: { detail?: number }) => void; triggerProps: DropdownMenuTriggerProps }) => ReactNode` |  | Draws the trigger – it gets the open state, a toggle and the props to spread on it |
| items * | `DropdownMenuItem[]` |  |  |
| align | `"start" \| "end"` | `"start"` | start: the menu's left edge on the trigger's · end: the right edges line up |
| side | `"bottom" \| "top"` | `"bottom"` | Where it opens; it flips when there is no room |
| title | `string` |  | A small heading above the items – it also names the menu |
| header | `ReactNode` |  | Anything above the items, e.g. who is signed in |
| open | `boolean` |  | Makes it controlled |
| defaultOpen | `boolean` | `false` |  |
| onOpenChange | `(open: boolean) => void` |  |  |
| menuClassName | `string` |  | Classes on the menu panel itself (className goes on the wrapper around trigger and menu) |
| width | `number \| string` |  | The menu's width – by default it fits its items (at least 168px) |
| empty | `ReactNode` | `"Nothing here yet"` | Shown when there are no items |
| className | `string` |  | On the wrapper around the trigger |
| style | `import("react").CSSProperties` |  |  |
| aria-label | `string` |  | Names the menu when there is no title |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { useState } from 'react';
import { DropdownMenu } from '@guynachshon/components/DropdownMenu';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <DropdownMenu
      trigger={({ triggerProps }) => (
        <Button variant="secondary" {...triggerProps}>
          Actions
        </Button>
      )}
      items={[
        { label: 'Duplicate', onSelect: () => setCount(count + 1) },
        { label: 'Archive', divider: true },
      ]}
      title={String(count) + ' copies created'}
    />
  );
}
```
