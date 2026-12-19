# LayerStack

An isometric stack of five layers beside a list of five entries; the chosen entry lifts its layer, stepping automatically and pausing on hover.

- Group: Layout
- Import: `import { LayerStack } from "@guynachshon/components/LayerStack";`
- Copy the source: `npx github:GuyNachshon/components add LayerStack`
- Source: `src/LayerStack.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `LayerStackItem[]` |  | Up to five entries, top layer first |
| defaultIndex | `number` | `0` | Entry to start on |
| interval | `number` | `2600` | Time per entry while it plays on its own, in ms |
| onChange | `(index: number) => void` |  | Called when an entry is picked by the user |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { LayerStack } from '@guynachshon/components/LayerStack';
export default function Example() {
  return (
    <LayerStack
      items={[
        { title: 'Data', hint: 'Your source of truth', icon: 'database' },
        { title: 'Connections', hint: 'Tools working together', icon: 'plug' },
        { title: 'Actions', hint: 'From idea to execution', icon: 'bolt' },
      ]}
    />
  );
}
```
