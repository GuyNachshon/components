# AgentSequence

A sequence diagram of people, agents and tools as lifelines, with timed call and reply arrows, grouped frames, and message details shown on selection.

- Group: Agents
- Import: `import { AgentSequence } from "@guynachshon/components/AgentSequence";`
- Copy the source: `npx github:GuyNachshon/components add AgentSequence`
- Source: `src/AgentSequence.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| participants * | `AgentSequenceParticipant[]` |  |  |
| messages * | `AgentSequenceMessage[]` |  |  |
| title | `string` |  |  |
| running | `boolean` |  |  |
| onSelect | `(message:AgentSequenceMessage\|null)=>void` |  |  |
| times | `boolean` |  |  |
| formatTime | `(milliseconds:number)=>string` |  |  |
| emptyLabel | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentSequence } from '@guynachshon/components/AgentSequence';
import type {
  AgentSequenceParticipant,
  AgentSequenceMessage,
} from '@guynachshon/components/AgentSequence';
const participants: AgentSequenceParticipant[] = [
  { id: 'you', name: 'You', kind: 'person' },
  { id: 'writer', name: 'Writer', description: 'Prepares the project brief' },
  { id: 'search', name: 'Search', kind: 'tool', description: 'Finds supporting sources' },
];
const initial: AgentSequenceMessage[] = [
  {
    id: 'brief',
    from: 'you',
    to: 'writer',
    label: 'Prepare a launch brief',
    at: 0,
    detail: 'Summarize the goals and supporting evidence.',
  },
  {
    id: 'sources',
    from: 'writer',
    to: 'search',
    label: 'Find sources',
    at: 1000,
    frame: 'Research',
    detail: 'Search the project library.',
  },
  {
    id: 'results',
    from: 'search',
    to: 'writer',
    label: 'Sources ready',
    kind: 'reply',
    replyTo: 'sources',
    at: 5000,
    frame: 'Research',
    detail: 'Found seven relevant references.',
  },
  { id: 'draft', from: 'writer', to: 'writer', label: 'Draft the outline', at: 6000 },
];
export default function AgentSequenceExample() {
  const [messages, setMessages] = useState(initial),
    [message, setMessage] = useState('Select a message or participant.');
  return (
    <div style={{ width: '100%' }}>
      <AgentSequence
        participants={participants}
        messages={messages}
        title="Launch brief"
        onSelect={(item) => setMessage(item ? `Selected: ${item.id}` : 'Selection cleared')}
      />
      <button
        type="button"
        onClick={() => {
          setMessages((items) => items.filter((item) => item.id !== 'sources'));
          setMessage('Source call removed');
        }}
      >
        Remove source call
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
```
