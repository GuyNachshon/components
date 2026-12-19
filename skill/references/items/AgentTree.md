# AgentTree

A live tree of an agent and its sub-agents showing status, task, cost and elapsed time, with sub-agent folding and approval prompts.

- Group: Agents
- Import: `import { AgentTree } from "@guynachshon/components/AgentTree";`
- Copy the source: `npx github:GuyNachshon/components add AgentTree`
- Source: `src/AgentTree.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| root * | `AgentTreeAgent` |  |  |
| beside | `AgentTreeAgent` |  |  |
| top | `ReactNode` |  |  |
| lead | `ReactNode` |  |  |
| collapsed | `string[]` |  |  |
| defaultCollapsed | `string[]` |  |  |
| onCollapsedChange | `(ids:string[])=>void` |  |  |
| selected | `string` |  |  |
| onSelect | `(agent:AgentTreeAgent)=>void` |  |  |
| onResolve | `(agent:AgentTreeAgent,action:'approve'\|'reject'\|'retry'\|'dismiss')=>void` |  |  |
| now | `number` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| title | `string` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { AgentTree } from '@guynachshon/components/AgentTree';
import type { AgentTreeAgent } from '@guynachshon/components/AgentTree';
const root: AgentTreeAgent = {
  id: 'lead',
  name: 'Planner',
  status: 'running',
  task: 'Plan the launch',
  cost: 0.42,
  started: Date.now() - 48000,
  children: [
    { id: 'research', name: 'Researcher', status: 'done', task: 'Compare competitors', cost: 0.18 },
    {
      id: 'build',
      name: 'Coder',
      status: 'waiting',
      task: 'Wire up checkout',
      ask: 'Approve the file write?',
    },
  ],
};
export default function AgentTreeExample() {
  return (
    <div style={{ width: '100%' }}>
      <AgentTree root={root} title="Launch run" />
    </div>
  );
}
```
