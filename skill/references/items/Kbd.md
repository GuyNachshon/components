# Kbd

A keyboard key chip for shortcuts, showing one key or a combo like Command K, where mod maps to Command or Ctrl.

- Group: Layout
- Import: `import { Kbd } from "@guynachshon/components/Kbd";`
- Copy the source: `npx github:GuyNachshon/components add Kbd`
- Source: `src/Kbd.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| keys | `string \| readonly string[]` |  | One key or a combo, e.g. "esc" or ["mod", "K"]. Named keys: mod, cmd, ctrl, alt (option), shift, enter, esc, tab, space, backspace, delete, up, down, left, right, pageup, pagedown, home, end – anything else is shown as it is. Leave it out to show the children as one plain key. |
| size | `"sm" \| "md"` | `"sm"` | sm: 16px high, 10.5px text – in menus and hints · md: 20px high, 12px text – in lists and help |
| platform | `KbdPlatform` |  | Draw the keys for a Mac (⌘ ⌥ ⇧) or for Windows and Linux (Ctrl, Alt, Shift) – found out on its own when left out |

`*` required. Also takes every native `<kbd>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Kbd } from '@guynachshon/components/Kbd';

export default function Example() {
  return (<Kbd keys={['mod', 'K']} />);
}
```
