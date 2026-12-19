import { useState } from 'react';
import { TaskBoard } from '@guynachshon/components/TaskBoard';
import type { TaskBoardTask } from '@guynachshon/components/TaskBoard';
const statuses = [
  { id: 'todo', label: 'To do', color: '#b3d8f6' },
  { id: 'doing', label: 'In progress', color: '#0190fe' },
  { id: 'done', label: 'Done', color: '#1e8a4f' },
];
const labels = [
  { id: 'bug', label: 'Bug', color: '#f04438' },
  { id: 'ux', label: 'UX', color: '#a651f0' },
];
const people = [
  { id: 'ada', name: 'Ada Lovelace' },
  { id: 'lin', name: 'Lin Zhao' },
];
const initial: TaskBoardTask[] = [
  {
    id: '1',
    key: 'APP-1',
    title: 'Fix login redirect',
    status: 'todo',
    priority: 3,
    labels: ['bug'],
    assignee: 'ada',
    subtasks: [0, 2],
  },
  {
    id: '2',
    key: 'APP-2',
    title: 'Redesign empty state',
    status: 'doing',
    priority: 2,
    labels: ['ux'],
    assignee: 'lin',
    dueIn: 4,
  },
];
export default function TaskBoardExample() {
  const [tasks, setTasks] = useState(initial);
  return (
    <TaskBoard
      tasks={tasks}
      statuses={statuses}
      labels={labels}
      people={people}
      path={['Acme', 'Web app']}
      onChange={setTasks}
    />
  );
}
