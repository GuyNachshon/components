# GlowKeyboard

A glass AI prompt field above a glass keyboard whose keys light up as you type, calling a handler with the text on Enter.

- Group: Effects
- Import: `import { GlowKeyboard } from "@guynachshon/components/GlowKeyboard";`
- Copy the source: `npx github:GuyNachshon/components add GlowKeyboard`
- Source: `src/GlowKeyboard.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| placeholder | `string` |  | Placeholder shown while the AI prompt is empty. |
| label | `string` |  | Accessible label for the group that holds the prompt and keyboard. |
| onSubmit | `(value: string) => void` |  | Called with the trimmed prompt text when Enter is pressed. The field is cleared afterwards. |
| motion | `boolean` |  | Set to false to stop decorative animation (floor drift, glow breathing, entry rise). Default true. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { GlowKeyboard } from '@guynachshon/components/GlowKeyboard';

export default function GlowKeyboardExample() {
  return (
    <GlowKeyboard placeholder="Ask about your project" onSubmit={(value) => console.log(value)} />
  );
}
```
