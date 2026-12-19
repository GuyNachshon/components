# GradientFloor

A drifting three-color gradient panel that fills its box and sits behind your content, with adjustable colors and speed.

- Group: Effects
- Import: `import { GradientFloor } from "@guynachshon/components/GradientFloor";`
- Copy the source: `npx github:GuyNachshon/components add GradientFloor`
- Source: `src/GradientFloor.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  |  |
| colors | `[string,string,string]` |  |  |
| speed | `number` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { GradientFloor } from '@guynachshon/components/GradientFloor';

export default function Example() {
  return (
    <GradientFloor style={{ height: 240, borderRadius: 16 }}>
      <p style={{ margin: 0, padding: 24 }}>Caller content sits above the floor.</p>
    </GradientFloor>
  );
}
```
