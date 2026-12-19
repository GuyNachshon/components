# ApricotGradient

A soft gradient background built from five caller-set colors, with a slot for content drawn over it, for hero panels or card backdrops.

- Group: Effects
- Import: `import { ApricotGradient } from "@guynachshon/components/ApricotGradient";`
- Copy the source: `npx github:GuyNachshon/components add ApricotGradient`
- Source: `src/ApricotGradient.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Content drawn on top of the gradient. |
| colors | `ApricotGradientColors` |  | Five-colour ramp: paper, light, mid, deep, accent. Sets the --ui-apg-* variables on the root. |
| speed | `number` | `20` | Seconds for one full animation cycle. Default 20. Ignored when `motion` is false. |
| fade | `number` |  | How strongly the bottom edge fades back to paper, 0 to 1. Default 1. |
| intensity | `number` |  | Colour strength, 0 to 1. Default 0.75. |
| motion | `boolean` | `true` | Set false to freeze the gradient on a still frame. Default true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ApricotGradient } from '@guynachshon/components/ApricotGradient';
export default function ApricotGradientExample() {
  return (
    <div style={{ width: '100%', height: 240 }}>
      <ApricotGradient
        colors={['#fff8f1', '#ffe2c4', '#ffb47c', '#ec6a3a', '#ffd46a']}
        style={{ height: '100%', borderRadius: 16 }}
      >
        <div style={{ padding: 24 }}>
          <strong>Your headline</strong>
          <p>Caller content sits above the gradient.</p>
        </div>
      </ApricotGradient>
    </div>
  );
}
```
