# RegionDach

A map illustration of Germany, Austria and Switzerland with fading neighbors, a moving border band, and a menu that switches to other countries.

- Group: Charts & data
- Import: `import { RegionDach } from "@guynachshon/components/RegionDach";`
- Copy the source: `npx github:GuyNachshon/components add RegionDach`
- Source: `src/RegionDach.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| region | `Region` |  | Shown region (controlled) |
| defaultRegion | `Region` | `"dach"` | Region shown first when `region` is not set |
| onRegionChange | `(region: Region) => void` |  | Called when the viewer picks a region in the menu |
| showSwitcher | `boolean` | `true` | Show the region menu in the top-left corner |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string \| ((region: Region) => string)` |  | Accessible description of the map; a function receives the current region |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { RegionDach } from '@guynachshon/components/RegionDach';

export default function Example() {
  return (<RegionDach />);
}
```
