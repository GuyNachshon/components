# TiltCard

A card that tilts in 3D toward the pointer with an optional moving glare and hover scale, wrapping any content you place inside.

- Group: Effects
- Import: `import { TiltCard } from "@guynachshon/components/TiltCard";`
- Copy the source: `npx github:GuyNachshon/components add TiltCard`
- Source: `src/TiltCard.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | `ReactNode` |  | Card content. Rendered inside the tilting surface. |
| maxTilt | `number` |  | Maximum tilt in degrees on each axis. Default 10. |
| glare | `boolean` |  | Show the light sheen that follows the pointer. Default true. |
| scale | `number` |  | Scale while the pointer is over the card. Default 1.02. |
| perspective | `number` |  | CSS perspective in pixels. Default 900. |
| motion | `boolean` |  | Set false to turn off pointer tilt, glare and hover lift. Default true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { TiltCard } from '@guynachshon/components/TiltCard';

export default function Example() {
  return (
    <TiltCard>
      <div
        style={{
          padding: 24,
          borderRadius: 20,
          background: 'linear-gradient(135deg,#2f6bff,#7c4dff)',
          color: '#fff',
          width: 320,
        }}
      >
        <strong>Team plan</strong>
        <p style={{ margin: '8px 0 0' }}>Up to 25 seats, shared billing and audit logs.</p>
      </div>
    </TiltCard>
  );
}
```
