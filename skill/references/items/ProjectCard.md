# ProjectCard

A project card with title, status badge, task progress, assignee avatars, and an expandable task list.

- Group: Agents
- Import: `import { ProjectCard } from "@guynachshon/components/ProjectCard";`
- Copy the source: `npx github:GuyNachshon/components add ProjectCard`
- Source: `src/ProjectCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| tasks * | `readonly ProjectCardTask[]` |  |  |
| onTasksChange | `(tasks:ProjectCardTask[])=>void` |  |  |
| statuses | `readonly ProjectCardStatus[]` |  |  |
| status | `string` |  |  |
| onStatusChange | `(id:string)=>void` |  |  |
| due | `string` |  |  |
| members | `readonly ProjectCardMember[]` |  |  |
| action | `ProjectCardAction` |  |  |
| hint | `ReactNode` |  |  |
| trigger | `'hover'\|'click'` |  |  |
| open | `boolean` |  |  |
| defaultOpen | `boolean` |  |  |
| onOpenChange | `(open:boolean)=>void` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ProjectCard } from '@guynachshon/components/ProjectCard';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <ProjectCard
        title="Onboarding flow"
        tasks={[
          { id: 'welcome', label: 'Welcome screen', done: true, assignee: 'Mara' },
          { id: 'workspace', label: 'Workspace setup', done: true, assignee: 'Jonas' },
          { id: 'invite', label: 'Invite teammates', done: true, assignee: 'Mara' },
          { id: 'checklist', label: 'First-run checklist', assignee: 'Priya' },
          { id: 'emails', label: 'Lifecycle emails', assignee: 'Jonas' },
        ]}
        status="progress"
        statuses={[
          { id: 'todo', label: 'To do', tone: 'violet' },
          { id: 'progress', label: 'In progress', tone: 'amber' },
          { id: 'review', label: 'In review', tone: 'blue' },
          { id: 'done', label: 'Done', tone: 'green' },
        ]}
        due="Oct 24"
        members={[{ name: 'Mara' }, { name: 'Jonas' }, { name: 'Priya' }]}
        action={{ label: 'Open', onClick: () => {} }}
      />
    </div>
  );
}
```
