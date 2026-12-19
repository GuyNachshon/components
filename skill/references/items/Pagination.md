# Pagination

A pager showing the visible range of total rows, previous and next buttons, page numbers with ellipses, and an optional rows-per-page choice.

- Group: Layout
- Import: `import { Pagination } from "@guynachshon/components/Pagination";`
- Copy the source: `npx github:GuyNachshon/components add Pagination`
- Source: `src/Pagination.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| page * | `number` |  | The page shown, from 1 |
| onPageChange * | `(page: number) => void` |  |  |
| total | `number` |  | All rows – shows the range ("1–20 of 1,284") and works out the pages |
| pageSize | `number` | `20` | Rows on a page |
| pageCount | `number` |  | The number of pages, when you don't know the total rows |
| pageSizes | `number[]` |  | Shows a rows-per-page choice with these sizes, e.g. [10, 20, 50] |
| onPageSizeChange | `(pageSize: number) => void` |  | A new size; the page that holds the first row you saw is passed to onPageChange as well |
| siblings | `number` | `1` | Page numbers on each side of the current one |
| compact | `boolean` | `false` | Only the range and the arrows – no page numbers, e.g. under a small table |
| disabled | `boolean` | `false` | While rows load: shown, but nothing can be pressed |

`*` required. Also takes every native `<nav>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { useState } from 'react';
import { Pagination } from '@guynachshon/components/Pagination';

export default function Example() {
  const [page, setPage] = useState(1);
  return (<Pagination page={page} onPageChange={setPage} total={120} pageSize={10} />);
}
```
