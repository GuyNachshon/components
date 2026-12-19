# MissionTimeline

A swim-lane timeline of agents and sub-agents showing each task over time, with a since-you-looked list of recent events such as approvals needed.

- Group: Agents
- Import: `import { MissionTimeline } from "@guynachshon/components/MissionTimeline";`
- Copy the source: `npx github:GuyNachshon/components add MissionTimeline`
- Source: `src/MissionTimeline.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `MissionAgent[]` |  | Agent tree from the app. Nothing is sampled or simulated by the library. |
| events | `MissionEvent[]` |  | Recent events for the "Since you looked" recap. |
| since | `number` |  | Start of the recap window, epoch milliseconds. Defaults to one hour before the first render. |
| now | `number` |  | Current time, epoch milliseconds. Pass it from the app so the lanes stay in sync. |
| span | `number` |  | Visible time span of the lanes, in milliseconds. |
| filter | `MissionFilter` |  | Controlled status filter. Omit to let the component manage it. |
| defaultFilter | `MissionFilter` |  | Initial filter when uncontrolled. Defaults to 'all'. |
| onFilterChange | `(filter:MissionFilter)=>void` |  |  |
| onApprove | `(agent:MissionAgent)=>void` |  |  |
| onReject | `(agent:MissionAgent)=>void` |  |  |
| onRetry | `(agent:MissionAgent)=>void` |  |  |
| onDismiss | `(agent:MissionAgent)=>void` |  |  |
| title | `string` |  | Accessible and visible heading. |
| motion | `boolean` | `true` | Turns off decorative animation when false. Default true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { MissionTimeline } from '@guynachshon/components/MissionTimeline';
import type { MissionAgent, MissionEvent } from '@guynachshon/components/MissionTimeline';

const now = Date.now();
const agents: MissionAgent[] = [
  {
    id: 'lead',
    name: 'Lead',
    status: 'running',
    task: 'Ship the release',
    cost: 0.42,
    started: now - 20 * 60_000,
    tasks: [
      {
        id: 'plan',
        title: 'Plan the release',
        status: 'done',
        start: now - 20 * 60_000,
        end: now - 12 * 60_000,
      },
    ],
  },
  {
    id: 'tests',
    name: 'Tests',
    status: 'waiting',
    task: 'Run the suite',
    ask: 'Merge after green run?',
    cost: 0.11,
    started: now - 9 * 60_000,
    tasks: [{ id: 'suite', title: 'Run the suite', status: 'waiting', start: now - 9 * 60_000 }],
  },
];
const events: MissionEvent[] = [
  {
    id: 'e1',
    agent: 'tests',
    at: now - 3 * 60_000,
    kind: 'needs',
    title: 'Merge the release branch',
    detail: 'all tests green',
  },
];

export default function MissionTimelineExample() {
  return (
    <MissionTimeline
      agents={agents}
      events={events}
      since={now - 60 * 60_000}
      now={now}
      title="Release mission"
    />
  );
}
```
