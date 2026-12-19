# VoiceOrb

A particle sphere that animates for idle, listening, thinking and speaking states, reacts to audio level and pointer, and can act as a button.

- Group: AI & models
- Import: `import { VoiceOrb } from "@guynachshon/components/VoiceOrb";`
- Copy the source: `npx github:GuyNachshon/components add VoiceOrb`
- Source: `src/VoiceOrb.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| state | `VoiceOrbState` |  | Current voice state. Defaults to 'idle'. |
| level | `number` |  | Caller-driven audio level from 0 to 1, used while listening or speaking. Defaults to 0. |
| size | `number` |  | Diameter in pixels. Defaults to 220. |
| dots | `number` |  | Number of particles on the sphere. Defaults to 520. |
| accent | `string` |  | Particle colour in any CSS colour. Defaults to the theme accent. |
| label | `boolean\|Partial<Record<VoiceOrbState,string>>` |  | true shows the default state labels, false hides them, or an object overrides label text per state. |
| interactive | `boolean` |  | Respond to pointer movement over the orb. Defaults to true. |
| onPress | `() => void` |  | When set, the orb renders as a button and calls this on press. |
| motion | `boolean` |  | Turn off decorative animation, including the JavaScript render loop. Defaults to true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { VoiceOrb } from '@guynachshon/components/VoiceOrb';
import type { VoiceOrbState } from '@guynachshon/components/VoiceOrb';
const state: VoiceOrbState = 'listening';
const level = 0.6;
export default function VoiceOrbExample() {
  return (
    <VoiceOrb state={state} level={level} size={180} label={{ listening: 'Listening to you' }} />
  );
}
```
