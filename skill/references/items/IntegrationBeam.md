# IntegrationBeam

An animated scene with a product between two columns of three tool logos, joined by curved beams with pulses; hover or click.

- Group: Effects
- Import: `import { IntegrationBeam } from "@guynachshon/components/IntegrationBeam";`
- Copy the source: `npx github:GuyNachshon/components add IntegrationBeam`
- Source: `src/IntegrationBeam.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| left | `BeamTool[]` | `[]` | Tools that send data in (left, or above on narrow widths) – three look best |
| right | `BeamTool[]` | `[]` | Tools that receive data (right, or below on narrow widths) – three look best |
| center * | `BeamCenter` |  | The product in the middle |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` |  | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { IntegrationBeam } from '@guynachshon/components/IntegrationBeam';
const tools = [
  {
    name: 'Research',
    color: '#6774e8',
    d: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm5 9 6 6 2-2-6-6Z',
  },
  {
    name: 'Writing',
    color: '#d9984a',
    d: 'm5 14 10-10 5 5L10 19l-7 2 2-7Zm12-12 2-2 5 5-2 2-5-5Z',
  },
  {
    name: 'Review',
    color: '#55a880',
    d: 'M12 1 22 5v7c0 6-10 11-10 11S2 18 2 12V5L12 1Zm-2 15 8-8-2-2-6 6-3-3-2 2 5 5Z',
  },
  {
    name: 'Analysis',
    color: '#b47cd5',
    d: 'M3 12h4v9H3v-9Zm7-8h4v17h-4V4Zm7 4h4v13h-4V8Z',
  },
  {
    name: 'Planning',
    color: '#4f9cc5',
    d: 'M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z',
  },
  {
    name: 'Design',
    color: '#de7c91',
    d: 'm12 1 11 11-11 11L1 12 11 1Zm0 5-6 6 6 6 6-6-6-6Z',
  },
  {
    name: 'Testing',
    color: '#808897',
    d: 'M5 1h14v3h-3v5l6 10v4H2v-4L8 9V4H5V1Zm6 3v6l-5 9h12l-5-9V4h-2Z',
  },
];
export default function Example() {
  const items = tools.map(({ name, color, d }) => ({
    name,
    logo: (
      <svg viewBox="0 0 24 24">
        <path d={d} fill={color} />
      </svg>
    ),
  }));
  return <IntegrationBeam center={items[0]} left={items.slice(1, 4)} right={items.slice(4)} />;
}
```
