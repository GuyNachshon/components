# WorldMap

A world map that highlights one continent, with an optional switcher to change it and support for custom shapes and anchor points.

- Group: Charts & data
- Import: `import { WorldMap } from "@guynachshon/components/WorldMap";`
- Copy the source: `npx github:GuyNachshon/components add WorldMap`
- Source: `src/WorldMap.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| continent | `string` |  | Highlighted continent value (for example `asia`). Controlled when set. |
| defaultContinent | `string` |  | Initially highlighted continent when `continent` is not controlled. |
| onContinentChange | `(continent:string)=>void` |  | Called with the continent value when the switcher changes it. |
| showSwitcher | `boolean` |  | Show the continent switcher. Off by default. |
| label | `string\|((continent:string)=>string)` |  | Accessible label, or a function that receives the highlighted continent value. |
| shapes | `Record<string,string>` |  | Path data per continent value. Entries merge over the built-in shapes. |
| anchors | `Record<string,[number,number]>` |  | Anchor point `[x, y]` per continent value. Entries merge over the built-in anchors. |
| motion | `boolean` |  | Set to false to turn off decorative animation. Default true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { WorldMap } from '@guynachshon/components/WorldMap';

export default function Example() {
  const [continent, setContinent] = useState('asia');
  return (
    <WorldMap
      continent={continent}
      onContinentChange={setContinent}
      showSwitcher
      label={(value) => `Highlighted region: ${value}`}
    />
  );
}
```
