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
