# AgentWorkbench

A workbench linking the user, an agent, its tools and files, showing the request, tool scopes, last actions and steps, with details on selection.

- Group: Agents
- Import: `import { AgentWorkbench } from "@guynachshon/components/AgentWorkbench";`
- Copy the source: `npx github:GuyNachshon/components add AgentWorkbench`
- Source: `src/AgentWorkbench.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| user * | `{name:string;message?:string;avatar?:ReactNode;photo?:string}` |  |  |
| agent * | `{id:string;name:string;subtitle?:string;details?:WorkbenchFact[]}` |  |  |
| tools * | `WorkbenchTool[]` |  | Tool IDs must not use reserved user/files connection IDs. |
| files | `WorkbenchFile[]` |  |  |
| steps * | `WorkbenchStep[]` |  |  |
| reading | `string` |  |  |
| done | `boolean` |  |  |
| title | `string` |  |  |
| onInspect | `(selection:WorkbenchSelection)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentWorkbench } from '@guynachshon/components/AgentWorkbench';
export default function Example() {
  const [done, setDone] = useState(false);
  const [event, setEvent] = useState('Inspect the agent, tools or files.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <AgentWorkbench
        user={{ name: 'Alex', message: 'Prepare a launch brief from the notes.' }}
        agent={{
          id: 'editor',
          name: 'Editor',
          subtitle: 'Writing assistant',
          details: [{ label: 'Workspace', value: 'Product' }],
        }}
        tools={[
          {
            id: 'search',
            name: 'Search',
            scope: 'Read public sources',
            last: 'Found supporting references',
            details: [{ label: 'Access', value: 'Read only' }],
          },
          {
            id: 'docs',
            name: 'Documents',
            scope: 'Draft documents',
            last: 'Opened the brief',
            details: [{ label: 'Access', value: 'Read and write' }],
          },
          { id: 'review', name: 'Review', scope: 'Check draft quality' },
        ]}
        files={[
          {
            id: 'notes',
            name: 'launch-notes.md',
            meta: '4 KB',
            details: [{ label: 'Type', value: 'Markdown' }],
          },
        ]}
        steps={[
          { id: 'read', text: 'Reading the launch notes', at: 'files' },
          { id: 'find', text: 'Checking supporting sources', at: 'search' },
          { id: 'write', text: 'Preparing the launch brief', at: 'docs', running: !done },
        ]}
        done={done}
        onInspect={(s) =>
          setEvent(s ? `Inspecting ${s.kind}: ${s.id}` : 'Inspect the agent, tools or files.')
        }
      />
      <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
        <button onClick={() => setDone(true)}>Complete draft</button>
        <button onClick={() => setDone(false)}>Reset</button>
      </div>
      <p role="status">{event}</p>
    </div>
  );
}
```
