# AgentIssueStack

A stack of issue cards showing priority, age, affected user count, diff size, linked pull request or branch, and the agent working on each.

- Group: Agents
- Import: `import { AgentIssueStack } from "@guynachshon/components/AgentIssueStack";`
- Copy the source: `npx github:GuyNachshon/components add AgentIssueStack`
- Source: `src/AgentIssueStack.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| issues * | `StackIssue[]` |  |  |
| variant | `'stack' \| 'cycle'` |  |  |
| autoPlay | `boolean` | `false` | Presentation-only cycling; does not change issue data. Pauses on hover/focus. |
| interval | `number` |  |  |
| index | `number` |  |  |
| defaultIndex | `number` |  |  |
| onChange | `(issue: StackIssue, index: number) => void` |  |  |
| label | `string` |  |  |
| empty | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & { [variable: `--${string}`]: string \| number }` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentIssueStack, type StackIssue } from '@guynachshon/components/AgentIssueStack';
const issues: StackIssue[] = [
  {
    id: 'access',
    title: 'Restore access to the project',
    text: 'The support agent isolated the permission mismatch. A reviewer is checking the proposed change.',
    time: '4 min ago',
    priority: 'high',
    users: 78,
    color: '#EE3E9E',
    ref: { kind: 'pr', label: '#412' },
    owner: { id: 'triage', name: 'Triage', working: true },
  },
  {
    id: 'export',
    title: 'Add an export for selected records',
    text: 'The builder prepared the export flow with date and format controls.',
    time: '18 min ago',
    priority: 'medium',
    diff: { add: 214, del: 12 },
    color: '#F28A2E',
    ref: { kind: 'branch', label: 'feat/export' },
    owner: { id: 'builder', name: 'Builder', working: true, color: '#A651F0' },
  },
  {
    id: 'review',
    title: 'Review the updated form',
    text: 'The new validation messages are ready for a keyboard and screen reader check.',
    time: '32 min ago',
    priority: 'medium',
    diff: { add: 96, del: 131 },
    color: '#0190FE',
    ref: { kind: 'pr', label: '#415' },
    owner: { id: 'reviewer', name: 'Reviewer' },
  },
  {
    id: 'docs',
    title: 'Publish the updated guide',
    text: 'Each new setting now has a complete example and a link to its reference.',
    time: '1 h ago',
    priority: 'low',
    color: '#22A55B',
    ref: { kind: 'merged', label: '#405' },
    owner: { id: 'docs', name: 'Docs' },
  },
];
export default function Example() {
  const [variant, setVariant] = useState<'stack' | 'cycle'>('stack');
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'grid', gap: 20 }}>
      <div role="group" aria-label="Layout" style={{ display: 'flex', gap: 8 }}>
        {(['stack', 'cycle'] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
          >
            {value === 'stack' ? 'Stack' : 'Cycle'}
          </button>
        ))}
        <label>
          <input
            type="checkbox"
            checked={autoPlay}
            onChange={(event) => setAutoPlay(event.target.checked)}
          />
          Auto-play
        </label>
      </div>
      <AgentIssueStack
        issues={issues}
        variant={variant}
        index={index}
        onChange={(_, next) => setIndex(next)}
        autoPlay={autoPlay}
        label="Issues the agents found"
      />
      <output aria-live="polite">Selected issue: {issues[index].title}</output>
    </div>
  );
}
```
