# AgentBoard

A board that links agents to projects and shows each agent's updates traveling along wires to output destinations, with per-project needs and output totals.

- Group: Agents
- Import: `import { AgentBoard } from "@guynachshon/components/AgentBoard";`
- Copy the source: `npx github:GuyNachshon/components add AgentBoard`
- Source: `src/AgentBoard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `AgentBoardAgent[]` |  | IDs must be unique across all node collections for highlighting. |
| projects * | `AgentBoardProject[]` |  |  |
| updates * | `AgentBoardUpdate[]` |  |  |
| outputs | `AgentBoardOutput[]` |  |  |
| leads | `AgentBoardLead[]` |  | First listed lead wins if an agent appears in more than one lead. |
| destinations | `AgentBoardDestination[]` |  | First listed destination wins if an output appears in more than one destination. |
| onReview | `(project: AgentBoardProject) => void` |  |  |
| onOpen | `(target: AgentBoardTarget) => void` |  |  |
| highlight | `string \| null` |  |  |
| onHighlight | `(id: string \| null) => void` |  |  |
| title | `string` |  |  |
| empty | `ReactNode` |  |  |
| countLabel | `string` |  | Suffix for output totals; use "today" only when supplying today's updates. |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & { [variable: `--${string}`]: string \| number }` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentBoard, type AgentBoardProject, type AgentBoardUpdate } from '@guynachshon/components';

const agents = [
  { id: 'researcher', name: 'Researcher', tone: 'orange' as const },
  { id: 'builder', name: 'Builder', tone: 'blue' as const },
  { id: 'reviewer', name: 'Reviewer', tone: 'purple' as const },
];
const initialProjects: AgentBoardProject[] = [
  { id: 'support', name: 'Support inbox', source: { name: 'Help desk' } },
  {
    id: 'billing',
    name: 'Billing API',
    source: { name: 'Repository' },
    needs: { agent: 'builder', text: 'Review the retry policy' },
  },
  { id: 'docs', name: 'Getting started', source: { name: 'Documentation' } },
];
const initialUpdates: AgentBoardUpdate[] = [
  {
    id: 'one',
    agent: 'researcher',
    project: 'support',
    text: 'Grouped recurring questions',
    output: 'answers',
    ref: 'FAQ draft',
  },
  {
    id: 'two',
    agent: 'builder',
    project: 'billing',
    text: 'Added retry handling',
    output: 'changes',
    ref: 'PR #42',
  },
  {
    id: 'three',
    agent: 'reviewer',
    project: 'docs',
    text: 'Checked setup instructions',
    output: 'answers',
    ref: 'Setup guide',
  },
];
export default function Example() {
  const [projects, setProjects] = useState(initialProjects);
  const [updates, setUpdates] = useState(initialUpdates);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [opened, setOpened] = useState('Select a node to inspect it.');
  return (
    <div style={{ width: '100%', display: 'grid', gap: 20 }}>
      <AgentBoard
        agents={agents}
        projects={projects}
        updates={updates}
        outputs={[
          { id: 'answers', name: 'Answers' },
          { id: 'changes', name: 'Changes' },
        ]}
        highlight={highlight}
        onHighlight={setHighlight}
        onOpen={(target) => setOpened(`${target.kind}: ${target.id}`)}
        onReview={(project) => {
          setProjects((items) =>
            items.map((item) => (item.id === project.id ? { ...item, needs: undefined } : item)),
          );
          setOpened(`Reviewed ${project.name}`);
        }}
      />
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() =>
            setUpdates((items) => [
              ...items,
              {
                id: `update-${items.length}`,
                agent: 'builder',
                project: 'billing',
                output: 'changes',
                text: 'Validated the next change',
                ref: `Change ${items.length + 1}`,
              },
            ])
          }
        >
          Add update
        </button>
        <button
          type="button"
          onClick={() => {
            setProjects(initialProjects);
            setUpdates(initialUpdates);
            setOpened('Select a node to inspect it.');
          }}
        >
          Reset board
        </button>
        <output aria-live="polite">{opened}</output>
      </div>
    </div>
  );
}
```
