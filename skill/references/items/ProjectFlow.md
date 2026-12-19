# ProjectFlow

A layout shell for a project flow diagram, drawing caller-supplied scene markup on a light or dark canvas with optional animated flow.

- Group: Agents
- Import: `import { ProjectFlow } from "@guynachshon/components/ProjectFlow";`
- Copy the source: `npx github:GuyNachshon/components add ProjectFlow`
- Source: `src/ProjectFlow.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| theme | `'light'\|'dark'` |  |  |
| label | `string` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |
| motion | `boolean` |  |  |
| children | `ReactNode` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ProjectFlow } from '@guynachshon/components/ProjectFlow';

export default function ProjectFlowExample() {
  return (
    <ProjectFlow label="Project flow example" theme="light" style={{ maxWidth: 900 }}>
      <div
        className="pf-abs"
        style={{ left: 240, top: 300, padding: 24, background: '#fff', borderRadius: 16 }}
      >
        <p className="pf-t-title">Plan the launch</p>
        <p className="pf-t-sub">Owner: your team</p>
      </div>
    </ProjectFlow>
  );
}
```
