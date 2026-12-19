import { useState } from 'react';
import { ToolCallsNetwork, type NetworkCall } from '@guynachshon/components/ToolCallsNetwork';
const calls: NetworkCall[] = [
  {
    id: 'lookup',
    agent: 'research',
    name: 'Find documentation',
    kind: 'tool',
    status: 'done',
    start: 0,
    end: 900,
    bytes: 840,
    request: { query: 'Component API' },
    response: { documents: 3 },
  },
  {
    id: 'draft',
    agent: 'writer',
    name: 'Draft response',
    kind: 'llm',
    status: 'done',
    start: 950,
    end: 2200,
    tokensIn: 480,
    tokensOut: 96,
    request: { instruction: 'Summarize the supplied documentation' },
    response: 'Three API entries found.',
  },
];
export default function Example() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ToolCallsNetwork
        calls={calls}
        agents={[
          { id: 'research', name: 'Researcher' },
          { id: 'writer', name: 'Writer' },
        ]}
        now={2200}
        live={false}
        openId={open}
        onOpenChange={setOpen}
      />
      <output>{open ? `Inspecting ${open}` : 'No call selected'}</output>
    </div>
  );
}
