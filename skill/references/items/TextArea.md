# TextArea

A multi line text field with label, hint, error, character counter, height that grows between row limits, and Cmd or Ctrl Enter to send.

- Group: Inputs
- Import: `import { TextArea } from "@guynachshon/components/TextArea";`
- Copy the source: `npx github:GuyNachshon/components add TextArea`
- Source: `src/TextArea.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Shown above the field and tied to it |
| hint | `ReactNode` |  | A quiet line under the field – the error takes its place while there is one |
| error | `ReactNode` |  | Marks the field invalid and shows this under it, in place of the hint |
| optional | `boolean` | `false` | "Optional" next to the label |
| counter | `boolean` | `false` | Shows "120/2000" under the field; needs maxLength |
| minRows | `number` | `3` | Height when empty, in lines |
| maxRows | `number` | `10` | It grows with the text up to this many lines, then scrolls |
| expandable | `boolean` | `false` | A small button in the corner that gives the field more room (expandedRows) and back |
| expandedRows | `number` | `16` | Lines while expanded |
| expanded | `boolean` |  | Controls the expanded state from outside |
| onExpandedChange | `(expanded: boolean) => void` |  |  |
| onSubmitShortcut | `(value: string) => void` |  | ⌘/Ctrl+Enter – e.g. save or send without leaving the keyboard |
| inputClassName | `string` |  | Extra class on the textarea itself; className goes on the wrapper |

`*` required. Also takes every native `<textarea>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { TextArea } from '@guynachshon/components/TextArea';

export default function Example() {
  return (<TextArea label="Project description" placeholder="What are you working on?" />);
}
```
