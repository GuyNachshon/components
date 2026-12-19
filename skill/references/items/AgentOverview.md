# AgentOverview

A dashboard of agent runs with a route-style progress bar, a latency chart with target, token budget by run, and a tool activity grid.

- Group: Agents
- Import: `import { AgentOverview } from "@guynachshon/components/AgentOverview";`
- Copy the source: `npx github:GuyNachshon/components add AgentOverview`
- Source: `src/AgentOverview.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  | Heading above the grid. Omit to hide the heading. |
| subtitle | `string` |  | Muted line under the heading. |
| activity | `AgentOverviewActivityProps` |  | Tool activity panel. Omit to hide it. |
| timeSplit | `AgentOverviewTimeSplitProps` |  | Time split panel. Omit to hide it. |
| budget | `AgentOverviewBudgetProps` |  | Token budget panel. Omit to hide it. |
| latency | `AgentOverviewLatencyProps` |  | Latency range panel. Omit to hide it. |
| transit | `AgentOverviewTransitProps` |  | Run transit panel. Omit to hide it. |
| window | `AgentOverviewWindowProps` |  | Run window panel. Omit to hide it. |
| motion | `boolean` |  | Set to false to turn off all animation and transitions. Defaults to true. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { AgentOverview } from '@guynachshon/components/AgentOverview';

const agent = { id: 'research-agent', name: 'Research agent' };

export default function Example() {
  return (
    <AgentOverview
      title="Run overview"
      subtitle="Caller-supplied data for this example"
      transit={{
        from: { code: 'DRAFT', label: 'Outline' },
        to: { code: 'REVIEW', label: 'Ready to share' },
        progress: 0.6,
        eta: 180000,
        agent,
        title: 'Report run',
        actionLabel: 'Open run',
        onAction: () => {},
      }}
      latency={{
        points: [
          { label: '09', p50: 1200, p95: 3400, runs: 12 },
          { label: '10', p50: 1500, p95: 4100, runs: 18 },
          { label: '11', p50: 900, p95: 2600, runs: 9 },
        ],
        target: 3000,
        title: 'Latency',
      }}
      budget={{
        runs: [
          { id: 'r1', tokens: 42000, model: 'm1' },
          { id: 'r2', tokens: 61000, model: 'm2' },
          { id: 'r3', tokens: 38000, model: 'm1' },
        ],
        limit: 50000,
        models: [
          { id: 'm1', name: 'Fast model' },
          { id: 'm2', name: 'Large model' },
        ],
        title: 'Token budget',
      }}
      timeSplit={{
        slices: [
          { id: 'plan', label: 'Planning', ms: 120000 },
          { id: 'tools', label: 'Tools', ms: 300000 },
          { id: 'write', label: 'Writing', ms: 180000 },
        ],
        live: true,
        title: 'Time split',
      }}
      activity={{
        tools: [
          { id: 'search', name: 'Search' },
          { id: 'read', name: 'Read file' },
        ],
        days: [
          { label: 'Mon', counts: { search: 14, read: 6 } },
          { label: 'Tue', counts: { search: 9, read: 11 } },
        ],
        unit: 'calls',
        title: 'Tool activity',
      }}
      window={{
        range: [540, 720],
        start: 560,
        end: 640,
        now: 600,
        agent,
        label: 'Research',
        title: 'Run window',
      }}
    />
  );
}
```
