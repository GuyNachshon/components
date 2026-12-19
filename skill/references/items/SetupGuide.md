# SetupGuide

A checklist panel of grouped setup tasks with progress, where the user ticks tasks off, and can edit or close the guide.

- Group: Agents
- Import: `import { SetupGuide } from "@guynachshon/components/SetupGuide";`
- Copy the source: `npx github:GuyNachshon/components add SetupGuide`
- Source: `src/SetupGuide.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  |  |
| groups * | `SetupGuideGroup[]` |  |  |
| onChange | `(completedIds:string[])=>void` |  |  |
| onEdit | `()=>void` |  |  |
| onClose | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { SetupGuide, type SetupGuideGroup } from '@guynachshon/components/SetupGuide';
export default function Example() {
  const [groups, setGroups] = useState<SetupGuideGroup[]>([
    {
      id: 'workspace',
      title: 'Set up your workspace',
      tasks: [
        { id: 'name', label: 'Choose a workspace name' },
        { id: 'invite', label: 'Invite your team' },
      ],
    },
    {
      id: 'project',
      title: 'Create your first project',
      tasks: [{ id: 'create', label: 'Create project' }],
    },
  ]);
  return (
    <SetupGuide
      groups={groups}
      onChange={(ids) =>
        setGroups((groups) =>
          groups.map((group) => ({
            ...group,
            tasks: group.tasks.map((task) => ({ ...task, done: ids.includes(task.id) })),
          })),
        )
      }
    />
  );
}
```
