# CommandMenuOriginal

A command palette with grouped, searchable commands, number shortcuts for suggestions, a Cmd or Ctrl K shortcut, an ask-assistant row, and run confirmation.

- Group: Overlays
- Import: `import { CommandMenuOriginal } from "@guynachshon/components/CommandMenuOriginal";`
- Copy the source: `npx github:GuyNachshon/components add CommandMenuOriginal`
- Source: `src/CommandMenuOriginal.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| groups * | `readonly OriginalCommandGroup[]` |  |  |
| placeholder | `string` |  |  |
| onRun | `(id:string)=>void\|Promise<void>` |  |  |
| onAsk | `(query:string)=>void\|Promise<void>` |  |  |
| onClose | `()=>void` |  |  |
| autoFocus | `boolean` |  |  |
| shortcuts | `boolean` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { CommandMenuOriginal } from '@guynachshon/components/CommandMenuOriginal';
export default function Example() {
  const [action, setAction] = useState('No command selected');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <CommandMenuOriginal
        groups={[
          {
            id: 'suggestions',
            label: 'Suggestions',
            commands: [
              { id: 'new', label: 'Create a document', hint: 'Workspace', keywords: 'write draft' },
              { id: 'search', label: 'Search files', hint: 'Workspace', keywords: 'find' },
            ],
          },
          {
            id: 'workspace',
            label: 'Workspace',
            commands: [
              { id: 'settings', label: 'Workspace settings', keys: ['⌘', ','] },
              { id: 'team', label: 'Team members' },
            ],
          },
        ]}
        onRun={(id) => setAction(`Selected ${id}`)}
        onAsk={(query) => setAction(`Assistant request: ${query}`)}
        onClose={() => setAction('Close requested')}
      />
      <output aria-live="polite">{action}</output>
    </div>
  );
}
```
