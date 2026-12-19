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
