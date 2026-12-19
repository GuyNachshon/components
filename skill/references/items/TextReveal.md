# TextReveal

A text effect that fades in words or letters one by one out of a blur as they scroll into view.

- Group: Effects
- Import: `import { TextReveal } from "@guynachshon/components/TextReveal";`
- Copy the source: `npx github:GuyNachshon/components add TextReveal`
- Source: `src/TextReveal.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text * | `string` |  | The text to reveal |
| by | `"word" \| "char"` | `"word"` | Reveal word by word or letter by letter |
| stagger | `number` | `40` | Time between two pieces, in ms |
| delay | `number` | `0` | Wait before the first piece, in ms |
| duration | `number` | `700` | Time each piece takes to arrive, in ms |
| as | `"p" \| "h1" \| "h2" \| "h3" \| "span"` | `"p"` | Element to render |
| once | `boolean` | `true` | Reveal only the first time; otherwise it plays again each time it enters the view |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { TextReveal } from '@guynachshon/components/TextReveal';

export default function Example() {
  return (<TextReveal text="Make room for your next idea." />);
}
```
