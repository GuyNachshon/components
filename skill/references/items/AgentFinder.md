# AgentFinder

A file-browser style view of agents and sub-agents with status, tokens and cost, where you open each agent's files and inspect tool requests.

- Group: Agents
- Import: `import { AgentFinder } from "@guynachshon/components/AgentFinder";`
- Copy the source: `npx github:GuyNachshon/components add AgentFinder`
- Source: `src/AgentFinder.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `FinderAgent[]` |  |  |
| title | `string` |  |  |
| subtitle | `string` |  |  |
| defaultView | `'icons'\|'list'` |  |  |
| onOpen | `(agent:FinderAgent)=>void` |  |  |
| onOpenFile | `(file:FinderFile,owner:FinderAgent)=>void` |  |  |
| onSelect | `(agent:FinderAgent\|null,file?:FinderFile)=>void` |  |  |
| onAction | `(action:FinderAction,agent:FinderAgent,file?:FinderFile)=>void` |  | Consumer owns mutations; clipboard actions also copy the requested text. |
| onArrange | `(positions:Record<string,{x:number;y:number}>,folder:FinderAgent\|null)=>void` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| empty | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentFinder } from '@guynachshon/components/AgentFinder';
import type { FinderAgent, FinderAction, FinderFile } from '@guynachshon/components/AgentFinder';
const initial: FinderAgent[] = [
  {
    id: 'research',
    name: 'Researcher',
    status: 'running',
    model: 'Research model',
    task: 'Collect launch evidence',
    progress: 0.65,
    tokens: 8400,
    cost: 0.25,
    files: [
      {
        id: 'sources',
        name: 'Sources.json',
        tool: 'Search',
        type: 'JSON',
        size: '4 KB',
        duration: '320 ms',
        request: '{"query":"launch evidence"}',
        response: '{"sources":12}',
      },
      {
        id: 'notes',
        name: 'Notes.md',
        tool: 'Read',
        detail: 'Research notes',
        response: '# Launch notes\nTwelve sources verified.',
      },
    ],
    children: [{ id: 'verify', name: 'Source verifier', status: 'done', tokens: 2000, cost: 0.04 }],
  },
  {
    id: 'writer',
    name: 'Writer',
    status: 'waiting',
    model: 'Writing model',
    task: 'Draft release notes',
    tokens: 3200,
    cost: 0.12,
    files: [
      { id: 'draft', name: 'Draft.md', detail: 'Release notes draft', response: '# Release notes' },
    ],
  },
  {
    id: 'review',
    name: 'Reviewer',
    status: 'idle',
    task: 'Check the final report',
    tokens: 0,
    cost: 0,
  },
];
export default function AgentFinderExample() {
  const [agents, setAgents] = useState(initial),
    [message, setMessage] = useState('Open an agent folder or inspect its files.');
  function action(action: FinderAction, agent: FinderAgent, file?: FinderFile) {
    setMessage(`${action}: ${agent.name}`);
    if (action === 'pause' || action === 'start' || action === 'restart')
      setAgents((agents) =>
        agents.map((item) =>
          item.id === agent.id
            ? { ...item, status: action === 'pause' ? 'idle' : 'running' }
            : item,
        ),
      );
    if (action === 'remove')
      setAgents((agents) =>
        file
          ? agents.map((item) =>
              item.id === agent.id
                ? { ...item, files: item.files?.filter((entry) => entry.id !== file.id) }
                : item,
            )
          : agents.filter((item) => item.id !== agent.id),
      );
  }
  return (
    <div style={{ width: '100%' }}>
      <AgentFinder
        agents={agents}
        title="Launch workspace"
        subtitle="Agent outputs and tool calls"
        onOpen={(agent) => setMessage(`Opened: ${agent.name}`)}
        onOpenFile={(file, owner) => setMessage(`Opened file: ${owner.name}/${file.name}`)}
        onSelect={(agent, file) => setMessage(`Selected: ${file?.name ?? agent?.name ?? 'none'}`)}
        onAction={action}
        onArrange={(_, folder) => setMessage(`Arranged: ${folder?.name ?? 'workspace'}`)}
      />
      <p role="status">{message}</p>
    </div>
  );
}
```
