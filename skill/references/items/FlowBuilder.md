# FlowBuilder

A workflow editor for adding, ordering, and configuring steps from templates and triggers, showing step status and duration during runs, with run and stop.

- Group: Apps
- Import: `import { FlowBuilder } from "@guynachshon/components/FlowBuilder";`
- Copy the source: `npx github:GuyNachshon/components add FlowBuilder`
- Source: `src/FlowBuilder.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | `string` |  |  |
| steps | `FlowBuilderStep[]` |  |  |
| defaultSteps | `FlowBuilderStep[]` |  |  |
| onStepsChange | `(steps:FlowBuilderStep[])=>void` |  |  |
| templates | `FlowBuilderTemplate[]` |  |  |
| triggers | `FlowBuilderTemplate[]` |  |  |
| status | `Record<string,'idle'\|'running'\|'done'\|'failed'\|'skipped'>` |  |  |
| durations | `Record<string,number>` |  |  |
| selected | `string\|null` |  |  |
| defaultSelected | `string\|null` |  |  |
| onSelect | `(stepId:string\|null)=>void` |  |  |
| onRun | `()=>void` |  |  |
| onStop | `()=>void` |  |  |
| height | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { FlowBuilder, type FlowBuilderStep } from '@guynachshon/components/FlowBuilder';
export default function Example() {
  const [steps, setSteps] = useState<FlowBuilderStep[]>([
    {
      id: 'request',
      kind: 'trigger',
      icon: 'webhook',
      title: 'Request received',
      detail: 'Project intake',
    },
    { id: 'draft', kind: 'agent', title: 'Draft response', detail: 'Writing assistant' },
  ]);
  const [request, setRequest] = useState('');
  return (
    <div style={{ width: '100%' }}>
      <FlowBuilder
        name="Response workflow"
        steps={steps}
        onStepsChange={setSteps}
        templates={[
          { kind: 'action', icon: 'mail', title: 'Send reply', detail: 'Mail service' },
          { kind: 'branch', title: 'Needs review?', paths: ['Yes', 'No'] },
        ]}
        triggers={[{ kind: 'trigger', title: 'Request received', icon: 'webhook' }]}
        onRun={() => setRequest('Run requested')}
      />
      <output aria-label="Flow state">
        {steps.length} steps · {request}
      </output>
    </div>
  );
}
```
