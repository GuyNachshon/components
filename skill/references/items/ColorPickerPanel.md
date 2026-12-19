# ColorPickerPanel

The color card of ColorPicker on its own, without the swatch button, for a form or a settings page.

- Group: Inputs
- Import: `import { ColorPickerPanel } from "@guynachshon/components/ColorPicker";`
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

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { ColorPicker } from '@guynachshon/components/ColorPicker';

export default function Example() {
  return (<ColorPicker label="Accent color" defaultValue="#227a65" />);
}
```
