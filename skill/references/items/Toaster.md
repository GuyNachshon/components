# Toaster

A stack of toast notifications at a screen edge or corner, with auto dismiss, a close button, hotkey focus, and a visible toast limit.

- Group: Overlays
- Import: `import { Toaster } from "@guynachshon/components/Toaster";`
- Copy the source: `npx github:GuyNachshon/components add Toaster`
- Source: `src/Toaster.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| position | `ToasterPosition` |  | Screen corner or edge for the stack. |
| inline | `boolean` |  | Render in normal flow instead of fixed to the viewport. |
| id | `string` |  | Only shows toasts created with the same `toaster` id. Omit for the default stack. |
| duration | `number` |  | Auto-dismiss delay in ms. |
| visibleToasts | `number` |  |  |
| expand | `boolean` |  |  |
| offset | `number` |  | Distance from the viewport edge in px. |
| gap | `number` |  |  |
| hotkey | `string \| null` |  | Key that moves focus into the stack. Pass null to disable. |
| hairline | `boolean` |  |  |
| closeButton | `boolean` |  |  |
| label | `string` |  | Accessible name of the notification region. |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { Toaster, toast } from '@guynachshon/components/Toaster';
import { Button } from '@guynachshon/components/Button';
export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <Toaster inline position="top-center" />
      <Button
        onClick={() =>
          toast.success('Draft saved', { description: 'Q3 Board Report · all changes kept' })
        }
      >
        Save draft
      </Button>
      <Button
        onClick={() =>
          toast('File moved to trash', {
            description: 'Budget-2027.xlsx',
            action: { label: 'Undo', onClick: () => toast.success('File restored') },
          })
        }
      >
        Delete file
      </Button>
    </div>
  );
}
```
