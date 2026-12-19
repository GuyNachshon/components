# TagInput

A field that turns typed or pasted values into removable chips, with validation messages, duplicate detection, and keyboard navigation between chips.

- Group: Inputs
- Import: `import { TagInput } from "@guynachshon/components/TagInput";`
- Copy the source: `npx github:GuyNachshon/components add TagInput`
- Source: `src/TagInput.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string[]` |  | The chips – makes it controlled |
| defaultValue | `string[]` | `[]` |  |
| onChange | `(tags: string[]) => void` |  |  |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – a message takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it |
| optional | `boolean` | `false` | "Optional" next to the label |
| placeholder | `string` | `"Add…"` |  |
| validate | `(tag: string) => true \| string` |  | Checks a value before it becomes a chip: true to accept, or a message that says what's wrong |
| normalize | `(tag: string) => string` | `(t) => t.trim()` | Cleans a value before it's checked, e.g. trims and lowercases an email (default: trim) |
| splitOnSpace | `boolean` | `false` | Also split on spaces – right for emails and single words, wrong for names with spaces |
| max | `number` |  | At most this many chips |
| avatar | `boolean` | `false` | A small circle with the first letter on every chip, e.g. for people |
| disabled | `boolean` | `false` |  |
| name | `string` |  | Sends the chips with a form, as one hidden input per chip |
| id | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| aria-label | `string` |  |  |
| ref | `Ref<HTMLInputElement>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { TagInput } from '@guynachshon/components/TagInput';

export default function Example() {
  return (
    <TagInput label="Topics" defaultValue={['Design', 'Engineering']} placeholder="Add a topic" />
  );
}
```
