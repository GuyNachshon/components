# ToolAccessMap

A map of which tools each agent can call, showing call history with inputs, outputs, status and timing, and a replay request.

- Group: Oversight
- Import: `import { ToolAccessMap } from "@guynachshon/components/ToolAccessMap";`
- Copy the source: `npx github:GuyNachshon/components add ToolAccessMap`
- Source: `src/ToolAccessMap.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `ToolAccessAgent[]` |  |  |
| tools | `ToolAccessTool[]` |  |  |
| agent | `string` |  |  |
| defaultAgent | `string` |  |  |
| onAgentChange | `(id:string)=>void` |  |  |
| onReplay | `(call:ToolAccessCall,input:unknown,tool:ToolAccessTool,agent:ToolAccessAgent)=>void` |  |  |
| formatTime | `(milliseconds:number)=>string` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
