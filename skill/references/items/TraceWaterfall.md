# TraceWaterfall

A waterfall of a trace's nested agent, model and tool spans on a time axis, with cost and tokens, collapsible branches, and span detail.

- Group: Oversight
- Import: `import { TraceWaterfall } from "@guynachshon/components/TraceWaterfall";`
- Copy the source: `npx github:GuyNachshon/components add TraceWaterfall`
- Source: `src/TraceWaterfall.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| root * | `TraceSpan` |  |  |
| now | `number` |  |  |
| startedAt | `number` |  |  |
| collapsed | `readonly string[]` |  |  |
| defaultCollapsed | `readonly string[]` |  |  |
| onCollapsedChange | `(ids:string[])=>void` |  |  |
| openId | `string\|null` |  |  |
| defaultOpenId | `string\|null` |  |  |
| onOpenChange | `(id:string\|null,span?:TraceSpan)=>void` |  |  |
| markSlowest | `boolean` |  |  |
| minRange | `number` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| title | `string` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { TraceWaterfall, type TraceSpan } from '@guynachshon/components/TraceWaterfall';
const root: TraceSpan = {
  id: 'run',
  name: 'Project review',
  kind: 'agent',
  status: 'done',
  start: 0,
  end: 12000,
  children: [
    {
      id: 'research',
      name: 'Research',
      kind: 'subagent',
      status: 'done',
      start: 0,
      end: 7000,
      children: [
        {
          id: 'read',
          name: 'Read notes',
          kind: 'tool',
          status: 'done',
          start: 500,
          end: 3000,
          input: 'project.md',
          output: 'Three milestones recorded',
        },
        {
          id: 'draft',
          name: 'Draft summary',
          kind: 'llm',
          status: 'done',
          start: 3000,
          end: 7000,
          tokensIn: 2400,
          tokensOut: 800,
          cost: 0.02,
          model: 'Writing model',
          output: 'Milestones summarized',
        },
      ],
    },
    {
      id: 'review',
      name: 'Review summary',
      kind: 'llm',
      status: 'done',
      start: 7000,
      end: 12000,
      tokensIn: 900,
      tokensOut: 300,
      cost: 0.01,
    },
  ],
};
export default function Example() {
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <TraceWaterfall
        root={root}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        openId={open}
        onOpenChange={setOpen}
      />
      <output aria-live="polite">{open ? `Inspecting ${open}` : 'Select a trace span'}</output>
    </div>
  );
}
```
