import { useState } from 'react';
import { ToolAccessMap } from '@guynachshon/components/ToolAccessMap';
export default function Example() {
  const [request, setRequest] = useState('');
  return (
    <>
      <ToolAccessMap
        agents={[
          {
            id: 'writer',
            name: 'Writing assistant',
            status: 'done',
            task: 'Prepare project update',
            tools: [
              {
                id: 'docs',
                name: 'Documents',
                calls: [
                  {
                    id: 'read',
                    status: 'done',
                    input: { file: 'brief.md' },
                    output: 'Project brief loaded',
                    at: 1000,
                    duration: 230,
                  },
                ],
              },
            ],
          },
        ]}
        tools={[
          { id: 'docs', name: 'Documents' },
          { id: 'calendar', name: 'Calendar' },
        ]}
        onReplay={(call, input, tool, agent) =>
          setRequest(JSON.stringify({ call: call.id, input, tool: tool.id, agent: agent.id }))
        }
      />
      <output aria-label="Requested replay">{request}</output>
    </>
  );
}
