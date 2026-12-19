# VoiceCapture

A voice recording indicator with a blinking dot, level bars and an elapsed m:ss timer, all driven by values you pass in.

- Group: AI & models
- Import: `import { VoiceCapture } from "@guynachshon/components/VoiceCapture";`
- Copy the source: `npx github:GuyNachshon/components add VoiceCapture`
- Source: `src/VoiceCapture.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| elapsed | `number` |  | Seconds elapsed in the current capture, shown as m:ss. Caller-driven; defaults to 0. |
| levels | `number[]` |  | Level per bar, each 0 to 1, oldest first. Caller-driven; omitted means an empty well. |
| motion | `boolean` |  | Set to false to stop the glow drift and recording-dot blink. Defaults to true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { VoiceCapture } from '@guynachshon/components/VoiceCapture';

const levels = [0.2, 0.5, 0.3, 0.9, 0.4, 0.7, 0.2, 0.6, 0.8, 0.3, 0.5, 0.2];

export default function VoiceCaptureExample() {
  return <VoiceCapture elapsed={42} levels={levels} />;
}
```
