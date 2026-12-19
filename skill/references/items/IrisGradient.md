# IrisGradient

An animated lavender-toned gradient background with a five-color palette, adjustable speed, strength, and bottom fade, drawing child content on top.

- Group: Effects
- Import: `import { IrisGradient } from "@guynachshon/components/IrisGradient";`
- Copy the source: `npx github:GuyNachshon/components add IrisGradient`
- Source: `src/IrisGradient.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Content drawn on top of the gradient. |
| colors | `IrisGradientColors` |  | Optional 5-colour palette: paper, light, mid, deep, accent. Unset values use the theme defaults. |
| speed | `number` | `20` | Animation speed in seconds per cycle. Ignored when `motion` is false. Default 20. |
| fade | `number` |  | Fade toward the paper colour at the bottom edge, 0 to 1. Default 1. |
| intensity | `number` |  | Colour strength, 0 to 1. Default 0.75. |
| motion | `boolean` | `true` | Set to false to stop all animation (CSS and JavaScript loops); the gradient renders as a still frame. Default true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { IrisGradient } from '@guynachshon/components/IrisGradient';

export default function IrisGradientExample() {
  return (
    <IrisGradient
      style={{ height: 240, borderRadius: 16 }}
      colors={['#f8f7ff', '#ddd7ff', '#ac9df6', '#6a50df', '#f3b6e3']}
    >
      <p style={{ padding: 24, margin: 0, fontSize: 20 }}>Quarterly review is ready</p>
    </IrisGradient>
  );
}
```
