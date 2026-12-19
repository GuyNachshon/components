# ComputerUse

A viewer of an agent operating a browser, with a step list, cursor and click marker, status, and take over or hand back buttons.

- Group: AI & models
- Import: `import { ComputerUse } from "@guynachshon/components/ComputerUse";`
- Copy the source: `npx github:GuyNachshon/components add ComputerUse`
- Source: `src/ComputerUse.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agent * | `{id?:string;name:string;color?:string}` |  |  |
| model | `{name:string;logo?:ReactNode}` |  |  |
| url | `string` |  |  |
| steps * | `ComputerUseStep[]` |  |  |
| current * | `number` |  |  |
| status | `'running'\|'done'\|'failed'` |  |  |
| cursor | `{x:number;y:number;/** Change this value to replay the click indicator. */click?:string\|number}` |  |  |
| control | `'agent'\|'you'` |  |  |
| onTakeOver | `()=>void` |  |  |
| onHandBack | `()=>void` |  |  |
| children | `ReactNode` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ComputerUse } from '@guynachshon/components/ComputerUse';
export default function Example() {
  const [control, setControl] = useState<'agent' | 'you'>('agent'),
    [message, setMessage] = useState('No action yet');
  return (
    <>
      <ComputerUse
        agent={{ id: 'browser', name: 'Workspace assistant' }}
        url="workspace.example/projects"
        steps={[
          { id: 'open', label: 'Open project workspace', kind: 'open' },
          {
            id: 'select',
            label: 'Select the launch project',
            kind: 'select',
            detail: 'Project list',
          },
          { id: 'review', label: 'Review project details', kind: 'check' },
        ]}
        current={1}
        cursor={{ x: 62, y: 48 }}
        control={control}
        onTakeOver={() => {
          setControl('you');
          setMessage('Takeover requested');
        }}
        onHandBack={() => {
          setControl('agent');
          setMessage('Handback requested');
        }}
      >
        <div style={{ padding: 28, minHeight: 240, background: '#fafafa' }}>
          <h3>Projects</h3>
          <p>Launch brief</p>
          <p>Customer research</p>
          <p>Documentation</p>
        </div>
      </ComputerUse>
      <p role="status">{message}</p>
    </>
  );
}
```
