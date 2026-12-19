# ColorPicker

A swatch button that opens a color card with a saturation area, hue and opacity sliders, hex input, and preset swatches.

- Group: Inputs
- Import: `import { ColorPicker } from "@guynachshon/components/ColorPicker";`
- Copy the source: `npx github:GuyNachshon/components add ColorPicker`
- Source: `src/ColorPicker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string` |  | The color as hex – "#0190fe", or "#0190fecc" with opacity. Also takes #rgb and rgb() from outside |
| defaultValue | `string` |  | The starting color when value isn't controlled |
| onValueChange | `(value: string) => void` |  | Called on every change – while dragging too – with a lowercase hex string |
| alpha | `boolean` |  | Shows the opacity slider; below 100% the value gets two more digits (#rrggbbaa) |
| presets | `ColorPreset[]` |  | Swatches under the sliders – one press picks one |
| open | `boolean` |  | Whether the card is open – leave it out to let the picker handle it |
| defaultOpen | `boolean` | `false` | Open from the start, without taking the focus |
| onOpenChange | `(open: boolean) => void` |  |  |
| label | `string` | `"Color"` | What the color is for – names the button and the card for screen readers |
| showValue | `boolean` | `true` | Shows the hex next to the swatch; off: only the swatch |
| size | `"sm" \| "md"` | `"md"` | sm 24 · md 28 high |
| side | `"bottom" \| "top"` | `"bottom"` | Where the card opens; it flips when there is no room |
| align | `"start" \| "end"` | `"start"` | Which edges line up with the button |
| name | `string` |  | Sends the hex with a form |

`*` required. Also takes every native `<button>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { ColorPicker } from '@guynachshon/components/ColorPicker';

export default function Example() {
  return (<ColorPicker label="Accent color" defaultValue="#227a65" />);
}
```
