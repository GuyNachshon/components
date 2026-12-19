# Dialog

A modal dialog on a dimmed backdrop with title, description, content, footer actions, and close button, plus an alert dialog variant for confirmations.

- Group: Overlays
- Import: `import { Dialog } from "@guynachshon/components/Dialog";`
- Copy the source: `npx github:GuyNachshon/components add Dialog`
- Source: `src/Dialog.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open | `boolean` |  | Shows it – pass it with onOpenChange to control it, or leave it out and use trigger |
| defaultOpen | `boolean` |  | Open from the start when it isn't controlled |
| onOpenChange | `(open: boolean) => void` |  | Called with false on Escape, a backdrop press, the × or an action – and with true from the trigger |
| trigger | `ReactElement<TriggerProps>` |  | A button that opens it – it gets the click, aria-haspopup and aria-expanded, and the focus back on close |
| title * | `ReactNode` |  | The heading – it also names the dialog |
| description | `ReactNode` |  | A quiet line under the title – read out with it |
| size | `"sm" \| "md" \| "lg"` | `"md"` | sm: 400px · md: 480px · lg: 720px – never wider than the window |
| width | `number \| string` |  | Any width instead of a size, e.g. 560 or "40rem" |
| initialFocus | `RefObject<HTMLElement \| null>` |  | The control that gets the focus on open – by default the first one in the content, then in the footer |
| contained | `boolean` |  | Stays inside its nearest positioned parent (an app frame, a preview) instead of covering the window |
| children | `ReactNode` |  | The content – it scrolls when it is taller than the window |
| footer | `ReactNode` |  | The actions, aligned to the end – they stay in view while the content scrolls |
| closeOnBackdrop | `boolean` | `true` | A press on the backdrop closes it |
| closeButton | `boolean` | `true` | Shows the close × in the corner |
| closeLabel | `string` | `"Close"` | The ×'s accessible name and tooltip |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { Dialog } from '@guynachshon/components/Dialog';

export default function Example() {
  return (
    <Dialog
      title="Project settings"
      description="Make this workspace your own."
      trigger={<Button variant="secondary">Open dialog</Button>}
    >
      <p>Press Escape or the close button to return.</p>
    </Dialog>
  );
}
```
