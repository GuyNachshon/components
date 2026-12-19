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
