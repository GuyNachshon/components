# ThinkingLoader

A small chip showing a model is working, with a spinner and a label cycling through phases, then a check and elapsed time.

- Group: AI & models
- Import: `import { ThinkingLoader } from "@guynachshon/components/ThinkingLoader";`
- Copy the source: `npx github:GuyNachshon/components add ThinkingLoader`
- Source: `src/ThinkingLoader.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| phases | `string[]` | `DEFAULT_PHASES` | Labels to walk through, one after another |
| interval | `number` | `2200` | Time per phase, in ms |
| phase | `number` |  | Show a specific phase instead of advancing on a timer – e.g. from your stream events |
| loop | `boolean` | `false` | Start over after the last phase instead of holding it |
| done | `boolean` | `false` | Finished: the spinner turns into a check and the label into doneLabel |
| doneLabel | `string \| ((seconds: number) => string)` | `(s) => `Thought for ${took(s)}`` | Label once done – a string, or a function that gets the seconds since the loader started |
| size | `"sm" \| "md"` | `"md"` |  |
| variant | `"pill" \| "plain"` | `"pill"` | "pill" = bordered capsule, "plain" = just the spinner and the label, e.g. inside a chat bubble |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { ThinkingLoader } from '@guynachshon/components/ThinkingLoader';

export default function Example() {
  return (
    <ThinkingLoader phases={['Reading the brief', 'Exploring ideas', 'Putting it together']} />
  );
}
```
