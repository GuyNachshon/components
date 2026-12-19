# Spinner

A small spinning arc in the current text color for in progress work, announced to screen readers as a status when given a label.

- Group: Layout
- Import: `import { Spinner } from "@guynachshon/components/Spinner";`
- Copy the source: `npx github:GuyNachshon/components add Spinner`
- Source: `src/Spinner.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | `number` | `14` | Width and height in px |
| label | `string` |  | Announced to screen readers as a status – leave it out when text next to it already says what happens |

`*` required. Also takes every native `<svg>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Spinner } from '@guynachshon/components/Spinner';

export default function Example() {
  return (<Spinner label="Loading projects" size={24} />);
}
```
