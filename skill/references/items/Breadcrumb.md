# Breadcrumb

A trail of links from the top of a hierarchy to the current page, separated by slashes or chevrons, ending in plain text.

- Group: Layout
- Import: `import { Breadcrumb } from "@guynachshon/components/Breadcrumb";`
- Copy the source: `npx github:GuyNachshon/components add Breadcrumb`
- Source: `src/Breadcrumb.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `BreadcrumbItem[]` |  | From the top down; the last one is the page you are on |
| separator | `"slash" \| "chevron" \| ReactNode` | `"slash"` | What sits between the crumbs |
| maxItems | `number` | `4` | The most crumbs shown before the middle folds into … (the first and the last ones stay) |

`*` required. Also takes every native `<nav>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Breadcrumb } from '@guynachshon/components/Breadcrumb';

export default function Example() {
  return <Breadcrumb items={[{ label: 'Workspace', href: '#' }, { label: 'Components' }]} />;
}
```
