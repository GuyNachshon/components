# CardFooter

A row at the bottom: a status or meta on the start, buttons on the end (give the first button margin-inline-start: auto)

- Group: Layout
- Import: `import { CardFooter } from "@guynachshon/components/Card";`
- Copy the source: `npx github:GuyNachshon/components add Card`
- Source: `src/Card.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |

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
