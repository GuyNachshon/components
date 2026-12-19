# MissionControl

A board of agents and sub-agents with status filter, live elapsed timers, recap of recent activity, and a timeline of events needing attention.

- Group: Agents
- Import: `import { MissionControl } from "@guynachshon/components/MissionControl";`
- Copy the source: `npx github:GuyNachshon/components add MissionControl`
- Source: `src/MissionControl.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents | `AgentTreeAgent[]` | `[]` | Root agents, each with optional nested `children`. Required; pass `[]` for an empty board. |
| events | `MissionControlEvent[]` |  | Timeline entries shown beside the board. |
| since | `number` | `Date.now()-3_600_000` | Epoch ms of the window start for the recap and timeline. Defaults to one hour before render. |
| now | `number` |  | Epoch ms used as "now" for elapsed time. Defaults to the live clock. |
| filter | `MissionControlFilter` |  | Controlled status filter. |
| defaultFilter | `MissionControlFilter` |  | Initial filter when uncontrolled. Defaults to `all`. |
| onFilterChange | `(filter:MissionControlFilter)=>void` |  |  |
| onApprove | `(agent:AgentTreeAgent)=>void` |  |  |
| onReject | `(agent:AgentTreeAgent)=>void` |  |  |
| onRetry | `(agent:AgentTreeAgent)=>void` |  |  |
| onDismiss | `(agent:AgentTreeAgent)=>void` |  |  |
| title | `string` |  | Heading text. Defaults to "Mission control". |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |
| motion | `boolean` |  | Set `false` to turn off decorative CSS transitions and animations. Defaults to `true`. |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { MissionControl } from '@guynachshon/components/MissionControl';
import type { AgentTreeAgent } from '@guynachshon/components/AgentTree';

const agents: AgentTreeAgent[] = [
  {
    id: 'triage',
    name: 'Support triage',
    status: 'running',
    task: 'Sorting the overnight queue',
    cost: 0.42,
    started: Date.now() - 120_000,
  },
  {
    id: 'deploy',
    name: 'Release check',
    status: 'waiting',
    task: 'Waiting for a go/no-go',
    ask: 'Ship build 1.8.2 to production?',
    cost: 0.13,
  },
  {
    id: 'sync',
    name: 'Catalog sync',
    status: 'failed',
    task: 'Pushing catalog updates',
    error: 'Rate limited by upstream',
  },
];

export default function MissionControlExample() {
  const [motion, setMotion] = useState(true);
  return (
    <div style={{ width: '100%' }}>
      <MissionControl
        motion={motion}
        agents={agents}
        events={[
          { agent: 'deploy', kind: 'needs', at: Date.now() - 60_000, title: 'Approval requested' },
        ]}
        onApprove={() => {}}
        onReject={() => {}}
        onRetry={() => {}}
        onDismiss={() => {}}
      />
      <label>
        <input
          type="checkbox"
          checked={motion}
          onChange={(event) => setMotion(event.target.checked)}
        />
        Motion
      </label>
    </div>
  );
}
```
