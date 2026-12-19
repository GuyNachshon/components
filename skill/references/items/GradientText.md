# GradientText

Text filled with a flowing animated gradient of up to four colors, with an optional scroll-in sweep, rendered as any element.

- Group: Effects
- Import: `import { GradientText } from "@guynachshon/components/GradientText";`
- Copy the source: `npx github:GuyNachshon/components add GradientText`
- Source: `src/GradientText.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children * | `ReactNode` |  | Text to paint with the gradient. Comes from the app. |
| colors | `string[]` |  | Up to four colors, used as stops 1 to 4. Missing stops repeat the previous color. Defaults to the built-in palette. |
| speed | `number` |  | Seconds for one full gradient flow cycle. Default 8. |
| sweep | `boolean` |  | Reveal the gradient with a sweep once scrolled into view. Default true. |
| motion | `boolean` |  | Set false to turn off decorative animation (flow and sweep). The gradient stays visible. Default true. |
| as | `ElementType` |  | Element to render as. Default `span`. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { GradientText } from '@guynachshon/components/GradientText';

export default function Example() {
  return (
    <h2>
      Interfaces people actually <GradientText>feel.</GradientText>
    </h2>
  );
}
```
