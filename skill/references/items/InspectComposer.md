# InspectComposer

A decorative 3D-tilted chat composer preview whose rows are highlighted in turn, showing draft text, a status line, and an approval mode label.

- Group: AI & models
- Import: `import { InspectComposer } from "@guynachshon/components/InspectComposer";`
- Copy the source: `npx github:GuyNachshon/components add InspectComposer`
- Source: `src/InspectComposer.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| message | `string` |  | Text shown in the main composer. Empty by default. |
| above | `string\|null` |  | Line shown above the main composer. Pass null or omit to hide it. |
| mode | `string` |  | Approval mode label shown in the toolbar, such as "Auto". |
| motion | `boolean` |  | Runs the decorative row-highlight animation. Set false for a static frame. Default true. |
| hold | `number` |  | Extra milliseconds each row highlight stays visible. Default 1600. |
| delay | `number` |  | Milliseconds before the first highlight starts. Default 600. |
| mirror | `boolean` |  | Mirror the layout to the opposite side. Default true. |
| flat | `boolean` |  | Remove the 3D tilt. Default false. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { InspectComposer } from '@guynachshon/components/InspectComposer';

export default function InspectComposerExample() {
  return (
    <InspectComposer
      message="Ship the new pricing page"
      above="Summarize the pricing research for the team"
      mode="Auto"
    />
  );
}
```
