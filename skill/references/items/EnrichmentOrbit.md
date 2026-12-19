# EnrichmentOrbit

A small animated illustration of a product tile inside two rings, with comets circling the rings and three data nodes orbiting.

- Group: Effects
- Import: `import { EnrichmentOrbit } from "@guynachshon/components/EnrichmentOrbit";`
- Copy the source: `npx github:GuyNachshon/components add EnrichmentOrbit`
- Source: `src/EnrichmentOrbit.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| mark | `import("react").ReactNode` |  | SVG children drawn in a 24 by 24 viewBox. |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"A product tile with data nodes orbiting around it"` | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { EnrichmentOrbit } from '@guynachshon/components/EnrichmentOrbit';
export default function Example() {
  return (
    <EnrichmentOrbit
      mark={<path d="M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z" fill="#6475d9" />}
    />
  );
}
```
