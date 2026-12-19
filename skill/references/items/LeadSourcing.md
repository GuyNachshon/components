# LeadSourcing

A card illustration with a product tile joined by a shining line to configurable integration marks, with empty tiles fading out around it.

- Group: Apps
- Import: `import { LeadSourcing } from "@guynachshon/components/LeadSourcing";`
- Copy the source: `npx github:GuyNachshon/components add LeadSourcing`
- Source: `src/LeadSourcing.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| leftMark | `import("react").ReactNode` |  | SVG children drawn in a 24 by 24 viewBox. |
| rightMark | `import("react").ReactNode` |  |  |
| centerMark | `import("react").ReactNode` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"A product tile connected to integrations, surrounded by empty tiles"` | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { LeadSourcing } from '@guynachshon/components/LeadSourcing';
export default function Example() {
  return (
    <LeadSourcing
      leftMark={
        <path
          d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm5 9 6 6 2-2-6-6Z"
          fill="#6774e8"
        />
      }
      rightMark={<path d="m5 14 10-10 5 5L10 19l-7 2 2-7Zm12-12 2-2 5 5-2 2-5-5Z" fill="#d9984a" />}
      centerMark={
        <path d="M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z" fill="#475569" />
      }
    />
  );
}
```
