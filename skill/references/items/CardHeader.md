# CardHeader

The header row of a Card, with a title, description, optional icon and an action on the end.

- Group: Layout
- Import: `import { CardHeader } from "@guynachshon/components/Card";`
- Copy the source: `npx github:GuyNachshon/components add Card`
- Source: `src/Card.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `ReactNode` |  | The title – text, or a link / button that makes the whole card clickable when the Card is interactive |
| description | `ReactNode` |  | A quiet line or two under the title |
| icon | `ReactNode` |  | Something small at the start: an icon, a logo, an agent's mark |
| action | `ReactNode` |  | Something at the end of the title line: an icon button, a menu, a badge |
| titleAs | `"h2" \| "h3" \| "h4" \| "p"` | `"h3"` | The title's element – h3 by default; pick the level that fits the page's outline |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Card, CardHeader, CardContent } from '@guynachshon/components/Card';

export default function Example() {
  return (
    <Card>
      <CardHeader title="Weekly report" description="Everything your team shipped." />
      <CardContent>12 updates are ready to review.</CardContent>
    </Card>
  );
}
```
