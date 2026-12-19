# BlurCrossfade

A wrapper that crossfades its content with a blur whenever its id changes, replacing the old children with the new ones in place.

- Group: Effects
- Import: `import { BlurCrossfade } from "@guynachshon/components/BlurCrossfade";`
- Copy the source: `npx github:GuyNachshon/components add BlurCrossfade`
- Source: `src/BlurCrossfade.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| id | `string\|number` |  | Identity of the content. Changing it crossfades from the previous children. |
| children | `ReactNode` |  | Content to show. Supplied by the caller. |
| duration | `number` |  | Crossfade duration in milliseconds. Default 420. |
| blur | `number` |  | Blur radius in pixels applied to the outgoing and incoming layers. Default 10. |
| morph | `'height'\|'both'\|'none'` |  | Which box dimensions animate between the old and new size. Default 'height'. |
| as | `'div'\|'span'` |  | Root element tag. Default 'div'. |
| motion | `boolean` | `true` | Set to false to turn off the decorative blur, fade and resize animation. Default true. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { BlurCrossfade } from '@guynachshon/components/BlurCrossfade';

const notes = ['First note', 'Second note', 'Third note'];

export default function Example() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setIndex((index + 1) % notes.length)}>
        Next
      </button>
      <BlurCrossfade id={index}>
        <p>{notes[index]}</p>
      </BlurCrossfade>
    </>
  );
}
```
