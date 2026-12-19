# PromptComposer

A chat input with a growing text area, toolbar and attachment slots, a send button, and a stop state while a response is generating.

- Group: AI & models
- Import: `import { PromptComposer } from "@guynachshon/components/PromptComposer";`
- Copy the source: `npx github:GuyNachshon/components add PromptComposer`
- Source: `src/PromptComposer.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value * | `string` |  |  |
| onValueChange * | `(value: string) => void` |  |  |
| onSend * | `(value: string) => void \| Promise<void>` |  |  |
| running | `boolean` | `false` | True while the app is generating a response. |
| onStop | `() => void \| Promise<void>` |  |  |
| disabled | `boolean` | `false` |  |
| label | `string` | `'Message'` |  |
| placeholder | `string` | `'Write a message…'` |  |
| attachments | `ReactNode` |  | App-owned attachment chips and controls; no hidden upload or model dependency. |
| toolbar | `ReactNode` |  | App-owned controls on the left of the footer, such as a model or mode picker. |
| motion | `boolean` | `true` | Set false to stop the status-dot animation. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { PromptComposer } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [value, setValue] = useState('');
  const [sent, setSent] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <PromptComposer
        motion={appearance.motion}
        value={value}
        onValueChange={setValue}
        toolbar={<small>Enter to send · Shift+Enter for a new line</small>}
        onSend={(message) => {
          setSent(message);
          setValue('');
        }}
      />
      {sent && <p role="status">Submitted locally: {sent}</p>}
    </div>
  );
}
```
