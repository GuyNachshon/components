# WritingAssistant

A chat panel for a writing assistant with a greeting, suggestion chips, message history, a busy state, new chat, and optional dictation controls.

- Group: AI & models
- Import: `import { WritingAssistant } from "@guynachshon/components/WritingAssistant";`
- Copy the source: `npx github:GuyNachshon/components add WritingAssistant`
- Source: `src/WritingAssistant.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  |  |
| tagline | `string` |  |  |
| greeting * | `string` |  |  |
| suggestions | `string[]` |  |  |
| placeholder | `string` |  |  |
| messages * | `WritingAssistantMessage[]` |  | Caller supplies completed or incrementally streamed message text. |
| busy | `boolean` |  |  |
| onSend * | `(text:string)=>void` |  | Requests generation; caller appends messages and manages busy/error state. |
| onNewChat | `()=>void` |  |  |
| listening | `boolean` |  | Optional caller-owned dictation; the component never opens a microphone itself. |
| transcript | `string` |  |  |
| onDictationStart | `()=>void` |  |  |
| onDictationStop | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  WritingAssistant,
  type WritingAssistantMessage,
} from '@guynachshon/components/WritingAssistant';
export default function Example() {
  const [messages, setMessages] = useState<WritingAssistantMessage[]>([]);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <WritingAssistant
        name="Quill"
        tagline="Your writing companion."
        greeting="What should we write?"
        suggestions={['Polish my email', 'Make it shorter', 'Fix the tone', 'Draft a reply']}
        messages={messages}
        busy={busy}
        onSend={(text) => {
          setMessages((items) => [...items, { id: items.length, role: 'user', text }]);
          setBusy(true);
        }}
        onNewChat={() => {
          setMessages([]);
          setBusy(false);
        }}
      />
      {busy && (
        <button
          onClick={() => {
            setMessages((items) => [
              ...items,
              {
                id: items.length,
                role: 'assistant',
                text: 'Thanks for the update. Friday works for me.',
              },
            ]);
            setBusy(false);
          }}
        >
          Deliver example response
        </button>
      )}
    </>
  );
}
```
