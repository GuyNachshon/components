# RepoMap

A map of repository files sized by line count, showing which agents are reading or editing each file and lines added or removed.

- Group: AI & models
- Import: `import { RepoMap } from "@guynachshon/components/RepoMap";`
- Copy the source: `npx github:GuyNachshon/components add RepoMap`
- Source: `src/RepoMap.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| files * | `RepoFile[]` |  |  |
| agents * | `RepoAgent[]` |  |  |
| title | `string` |  |  |
| branch | `string` |  |  |
| depth | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { RepoMap, type RepoFile } from '@guynachshon/components/RepoMap';
const files: RepoFile[] = [
  { path: 'src/App.tsx', lines: 180, edits: [{ agent: 'builder', added: 12, removed: 3 }] },
  { path: 'src/styles.css', lines: 120 },
  { path: 'tests/app.test.ts', lines: 100, edits: [{ agent: 'reviewer', added: 8 }] },
  { path: 'README.md', lines: 60 },
];
export default function Example() {
  const [conflict, setConflict] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <RepoMap
        files={files}
        agents={[
          { id: 'builder', name: 'Builder', file: 'src/App.tsx', action: 'edit' },
          {
            id: 'reviewer',
            name: 'Reviewer',
            file: conflict ? 'src/App.tsx' : 'tests/app.test.ts',
            action: conflict ? 'edit' : 'read',
          },
        ]}
        title="Project files"
        branch="feature/update"
      />
      <button style={{ marginTop: 16 }} onClick={() => setConflict((v) => !v)}>
        {conflict ? 'Move reviewer to tests' : 'Show concurrent edit'}
      </button>
    </div>
  );
}
```
