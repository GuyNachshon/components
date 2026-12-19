# FeedbackMemory

A view of user feedback an agent has received and the rules it distilled from it, where each rule can be kept or forgotten.

- Group: Oversight
- Import: `import { FeedbackMemory } from "@guynachshon/components/FeedbackMemory";`
- Copy the source: `npx github:GuyNachshon/components add FeedbackMemory`
- Source: `src/FeedbackMemory.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| feedback * | `MemoryFeedback[]` |  |  |
| rules * | `FeedbackRule[]` |  |  |
| agent | `{id:string;name:string;color?:string}` |  |  |
| title | `string` |  |  |
| limit | `number` |  |  |
| onKeep | `(ruleId:string)=>void` |  |  |
| onForget | `(ruleId:string)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { FeedbackMemory, type FeedbackRule } from '@guynachshon/components/FeedbackMemory';
const initial: FeedbackRule[] = [
  { id: 'brief', text: 'Start updates with the outcome.', state: 'new', topic: 'Writing' },
  { id: 'citations', text: 'Link sources for factual claims.', state: 'new', topic: 'Research' },
];
const feedback = [
  { id: 'a', text: 'Put the result before the details.', rule: 'brief', at: 'Today' },
  { id: 'b', text: 'Please cite the report.', rule: 'citations', at: 'Today' },
];
export default function Example() {
  const [rules, setRules] = useState(initial);
  const [event, setEvent] = useState('Review the proposed rules.');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <FeedbackMemory
        feedback={feedback}
        rules={rules}
        agent={{ id: 'assistant', name: 'Assistant' }}
        onKeep={(id) => {
          setRules((r) => r.map((rule) => (rule.id === id ? { ...rule, state: 'kept' } : rule)));
          setEvent(`Kept ${id}`);
        }}
        onForget={(id) => {
          setRules((r) => r.filter((rule) => rule.id !== id));
          setEvent(`Forgot ${id}`);
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
