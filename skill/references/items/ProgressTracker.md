# ProgressTracker

A checklist card with a progress bar and checkable steps, optionally ticking steps automatically until someone interacts.

- Group: Agents
- Import: `import { ProgressTracker } from "@guynachshon/components/ProgressTracker";`
- Copy the source: `npx github:GuyNachshon/components add ProgressTracker`
- Source: `src/ProgressTracker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `"Getting started"` |  |
| steps * | `ProgressStep[]` |  |  |
| autoPlay | `boolean` | `false` | Ticks the open steps one after another, then starts over – stops as soon as someone interacts |
| interval | `number` | `2200` | Pause between two automatic steps, in ms |
| onChange | `(steps: ProgressStep[]) => void` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { ProgressTracker } from '@guynachshon/components/ProgressTracker';

export default function Example() {
  return (
    <ProgressTracker
      steps={[
        { id: '1', label: 'Create workspace', done: true },
        { id: '2', label: 'Invite your team' },
        { id: '3', label: 'Ship something' },
      ]}
    />
  );
}
```
