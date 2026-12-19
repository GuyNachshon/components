# DecisionInbox

A single card listing open decisions with two quick answers each, where answering confirms briefly, folds the row away, and lowers the count.

- Group: Oversight
- Import: `import { DecisionInbox } from "@guynachshon/components/DecisionInbox";`
- Copy the source: `npx github:GuyNachshon/components add DecisionInbox`
- Source: `src/DecisionInbox.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| decisions * | `Decision[]` |  |  |
| onDecide | `(decision: Decision, answer: "primary" \| "secondary") => void \| Promise<void>` |  | Called with the decision and the chosen answer |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { DecisionInbox } from '@guynachshon/components/DecisionInbox';
export default function Example() {
  const [answer, setAnswer] = useState('Pending');
  return (
    <>
      <DecisionInbox
        decisions={[
          {
            id: '1',
            title: 'Publish the weekly report?',
            detail: 'All checks passed.',
            primary: 'Publish',
            secondary: 'Later',
          },
        ]}
        onDecide={(_, answer) => setAnswer(answer)}
      />
      <p role="status">Demo decision: {answer}. Nothing is published.</p>
    </>
  );
}
```
