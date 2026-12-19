# CollaborationStream

A live feed of messages between agents with questions, handoffs, spawns, attachments, typing indicators, and replies, plus a composer to message agents.

- Group: Agents
- Import: `import { CollaborationStream } from "@guynachshon/components/CollaborationStream";`
- Copy the source: `npx github:GuyNachshon/components add CollaborationStream`
- Source: `src/CollaborationStream.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `CollaborationStreamAgent[]` |  |  |
| messages * | `CollaborationStreamMessage[]` |  |  |
| task | `string` |  |  |
| live | `boolean` |  |  |
| selected | `string\|null` |  |  |
| onSelectedChange | `(id:string\|null)=>void` |  |  |
| focusAgent | `string\|null` |  |  |
| onFocusAgentChange | `(id:string\|null)=>void` |  |  |
| maxHeight | `number` |  |  |
| logos | `Record<string,ReactNode>` |  |  |
| onSend | `(message:CollaborationStreamDraft)=>void` |  |  |
| placeholder | `string` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useRef, useState } from 'react';
import {
  CollaborationStream,
  type CollaborationStreamMessage,
} from '@guynachshon/components/CollaborationStream';
const initial: CollaborationStreamMessage[] = [
  {
    id: 'source',
    from: 'researcher',
    to: 'writer',
    text: 'The source summary is ready.',
    at: '10:42',
    attachments: [
      {
        label: 'sources.md',
        preview: '# Source summary\nCustomer interviews support a simpler first step.',
      },
    ],
    details: { facts: [{ label: 'Sources', value: '12 reviewed' }] },
  },
  {
    id: 'question',
    from: 'writer',
    to: 'you',
    kind: 'question',
    text: 'Should the brief include a customer quote?',
    at: '10:43',
  },
];
export default function Example() {
  const [messages, setMessages] = useState(initial),
    [selected, setSelected] = useState<string | null>(null),
    [focus, setFocus] = useState<string | null>(null),
    [status, setStatus] = useState('No action yet'),
    next = useRef(0);
  return (
    <>
      <CollaborationStream
        agents={[
          { id: 'researcher', name: 'Researcher' },
          { id: 'writer', name: 'Writer' },
        ]}
        messages={messages}
        maxHeight={320}
        selected={selected}
        onSelectedChange={(id) => {
          setSelected(id);
          setStatus(`Selected: ${id ?? 'none'}`);
        }}
        focusAgent={focus}
        onFocusAgentChange={(id) => {
          setFocus(id);
          setStatus(`Focus: ${id ?? 'everyone'}`);
        }}
        onSend={(draft) => {
          setMessages((items) => [
            ...items,
            { id: `sent-${++next.current}`, from: 'you', ...draft },
          ]);
          setStatus(
            `Sent: ${draft.to.join(',')}${draft.replyTo ? ` replying to ${draft.replyTo}` : ''}`,
          );
        }}
      />
      <p role="status">{status}</p>
    </>
  );
}
```
