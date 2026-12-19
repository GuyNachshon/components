# DecisionTree

A tree of decisions where the user picks a choice or types a custom instruction, shown as pending, accepted, or failed with retry.

- Group: Oversight
- Import: `import { DecisionTree } from "@guynachshon/components/DecisionTree";`
- Copy the source: `npx github:GuyNachshon/components add DecisionTree`
- Source: `src/DecisionTree.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| decisions * | `TreeDecision[]` |  |  |
| onChoose | `(decision:TreeDecision,choice:TreeDecisionChoice)=>void\|string\|Promise<void\|string>` |  |  |
| allowOther | `boolean` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { DecisionTree, type TreeDecision } from '@guynachshon/components/DecisionTree';
const decisions: TreeDecision[] = [
  {
    id: 'scope',
    agent: 'Researcher',
    question: 'How broad should the review be?',
    context: 'Choose the scope before work continues.',
    options: [
      { label: 'Focused review', pick: true, effects: ['Review the public API and examples.'] },
      {
        label: 'Full review',
        next: {
          question: 'Which area first?',
          options: [
            { label: 'Accessibility', effects: ['Inspect keyboard and screen-reader behavior.'] },
            { label: 'Performance', effects: ['Measure rendering with representative data.'] },
          ],
        },
      },
    ],
  },
];
export default function Example() {
  const [event, setEvent] = useState('Choose a path or provide your own instruction.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <DecisionTree
        decisions={decisions}
        onChoose={(_, choice) => {
          setEvent(
            'other' in choice
              ? `Instruction: ${choice.other}`
              : `Selected: ${choice.then?.option.label ?? choice.option.label}`,
          );
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
