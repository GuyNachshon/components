# ReviewCenter

A review queue where a person approves, rejects, edits or skips agent proposals, each with a risk level, confidence, reasoning, diff files, and undo.

- Group: Oversight
- Import: `import { ReviewCenter } from "@guynachshon/components/ReviewCenter";`
- Copy the source: `npx github:GuyNachshon/components add ReviewCenter`
- Source: `src/ReviewCenter.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `ReviewCenterItem[]` |  |  |
| onDecide * | `(item:ReviewCenterItem,decision:ReviewCenterDecision)=>void` |  |  |
| onUndo * | `(item:ReviewCenterItem,decision:ReviewCenterDecision)=>void` |  |  |
| onSkip | `(item:ReviewCenterItem)=>void` |  |  |
| reviewed | `number` |  |  |
| total | `number` |  |  |
| now * | `number` |  |  |
| sla | `number` |  |  |
| lowConfidence | `number` |  |  |
| reasons | `string[]` |  |  |
| order | `'risk'\|'oldest'\|'given'` |  |  |
| filter | `'all'\|'high'\|'unsure'` |  |  |
| defaultFilter | `'all'\|'high'\|'unsure'` |  |  |
| onFilterChange | `(filter:'all'\|'high'\|'unsure')=>void` |  |  |
| onCurrentChange | `(item:ReviewCenterItem\|undefined)=>void` |  |  |
| title | `string` |  |  |
| ref | `Ref<ReviewCenterHandle>` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  ReviewCenter,
  type ReviewCenterDecision,
  type ReviewCenterItem,
} from '@guynachshon/components/ReviewCenter';
const now = Date.UTC(2026, 11, 19, 10);
const items: ReviewCenterItem[] = [
  {
    id: 'draft',
    title: 'Approve the project update',
    agent: 'Writing assistant',
    type: 'Draft',
    risk: 'medium',
    confidence: 0.86,
    createdAt: now - 300000,
    body: 'The project is ready for review.',
    reasoning: 'The draft includes all requested milestones.',
  },
  {
    id: 'tag',
    title: 'Apply project labels',
    agent: 'Organizer',
    type: 'Labels',
    risk: 'low',
    confidence: 0.97,
    createdAt: now - 120000,
    fields: [{ label: 'Label', value: 'Project' }],
  },
];
export default function Example() {
  const [decisions, setDecisions] = useState<Record<string, ReviewCenterDecision>>({});
  return (
    <>
      <ReviewCenter
        items={items}
        now={now}
        onDecide={(item, value) => setDecisions((d) => ({ ...d, [item.id]: value }))}
        onUndo={(item) =>
          setDecisions((d) => {
            const next = { ...d };
            delete next[item.id];
            return next;
          })
        }
      />
      <output aria-label="Recorded review decisions">{JSON.stringify(decisions)}</output>
    </>
  );
}
```
