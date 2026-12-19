# ConflictRadar

A radar view of agents editing the same files, marking overlapping edits and line ranges, with per-file winner choice and a merge button.

- Group: Oversight
- Import: `import { ConflictRadar } from "@guynachshon/components/ConflictRadar";`
- Copy the source: `npx github:GuyNachshon/components add ConflictRadar`
- Source: `src/ConflictRadar.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `ConflictAgent[]` |  |  |
| files * | `ConflictFile[]` |  |  |
| title | `string` |  |  |
| resolved | `Record<string,string>` |  |  |
| onResolve | `(path:string,agentId:string)=>void` |  |  |
| onMerge | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ConflictRadar } from '@guynachshon/components/ConflictRadar';
export default function Example() {
  const [resolved, setResolved] = useState<Record<string, string>>({}),
    [message, setMessage] = useState('Choose a change to keep');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <ConflictRadar
        agents={[
          { id: 'writer', name: 'Writer', status: 'done' },
          { id: 'reviewer', name: 'Reviewer', status: 'done' },
        ]}
        files={[
          {
            path: 'docs/guide.md',
            edits: [
              { agentId: 'writer', lines: [10, 24] },
              { agentId: 'reviewer', lines: [18, 30] },
            ],
          },
        ]}
        resolved={resolved}
        onResolve={(path, id) => {
          setResolved((r) => ({ ...r, [path]: id }));
          setMessage(`Kept ${id}`);
        }}
        onMerge={() => setMessage('Merge requested')}
      />
      <output>{message}</output>
    </div>
  );
}
```
