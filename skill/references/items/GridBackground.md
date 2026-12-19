# GridBackground

A fine line grid backdrop that slowly drifts and fades toward the edges, optionally revealed by a growing circle, behind your content.

- Group: Effects
- Import: `import { GridBackground } from "@guynachshon/components/GridBackground";`
- Copy the source: `npx github:GuyNachshon/components add GridBackground`
- Source: `src/GridBackground.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Content rendered above the grid |
| size | `number` | `48` | Cell size in px |
| color | `string` |  | Line color – defaults to a faint black, or a faint white in dark mode |
| speed | `number` | `3` | Seconds per cell; 0 keeps the grid still |
| direction | `GridDirection` | `"diagonal"` | Drift direction; "diagonal" runs from top right to bottom left |
| reveal | `boolean` | `true` | Uncover the grid with a growing circle when it first comes into view |
| fade | `number` | `70` | Radius of the edge fade, in % of the distance to the corners |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { GridBackground } from '@guynachshon/components/GridBackground';

export default function Example() {
  return (
    <GridBackground>
      <div style={{ height: 260, display: 'grid', placeItems: 'center' }}>
        A little room to think.
      </div>
    </GridBackground>
  );
}
```
