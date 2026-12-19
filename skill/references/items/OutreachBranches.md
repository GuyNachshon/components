# OutreachBranches

A decorative diagram of one trunk line branching into three tiles with flowing lines, with tile content such as icons supplied by the caller.

- Group: Apps
- Import: `import { OutreachBranches } from "@guynachshon/components/OutreachBranches";`
- Copy the source: `npx github:GuyNachshon/components add OutreachBranches`
- Source: `src/OutreachBranches.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tiles | `OutreachBranchesTiles` |  | Tile content supplied by the caller. Empty tiles render as plain white squares. |
| label | `string` |  | Accessible description of the diagram. |
| motion | `boolean` |  | Set to false to stop the decorative flowing lines. Defaults to true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { OutreachBranches } from '@guynachshon/components/OutreachBranches';
export default function OutreachBranchesExample() {
  return (
    <div style={{ width: '100%', maxWidth: 480 }}>
      <OutreachBranches
        label="Outbound channels"
        tiles={{
          left: <span style={{ fontWeight: 600 }}>Mail</span>,
          center: <span style={{ fontWeight: 600 }}>Core</span>,
          right: <span style={{ fontWeight: 600 }}>Docs</span>,
        }}
      />
    </div>
  );
}
```
