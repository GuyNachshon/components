"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './task-board-original.js';

export interface TaskBoardStatus {
  /** Stable id; matched by `TaskBoardTask.status`. */
  id: string;
  label: string;
  /** Shown before the column title. */
  icon?: ReactNode;
  /** Any CSS colour. */
  color?: string;
}
export interface TaskBoardLabel {
  id: string;
  label: string;
  color?: string;
}
export interface TaskBoardPerson {
  id: string;
  name: string;
  /** Image URL. Without it, the initial of the name is shown. */
  avatar?: string;
}
export interface TaskBoardTask {
  id: string;
  /** Short human key shown on the card, e.g. "ENG-42". */
  key: string;
  title: string;
  /** Matches a `TaskBoardStatus.id`. */
  status: string;
  /** 0 = none, 1 = low, 2 = medium, 3 = high, 4 = urgent. */
  priority?: 0 | 1 | 2 | 3 | 4;
  /** Matches `TaskBoardLabel.id` values. */
  labels?: string[];
  /** Matches a `TaskBoardPerson.id`. */
  assignee?: string;
  /** Days until due; negative when overdue. */
  dueIn?: number;
  estimate?: number | string;
  /** Display text for the creation date. */
  created?: string;
  /** [done, total] sub-task counts. */
  subtasks?: [number, number];
}
export interface TaskBoardProps {
  tasks: TaskBoardTask[];
  statuses: TaskBoardStatus[];
  labels?: TaskBoardLabel[];
  people?: TaskBoardPerson[];
  /** Breadcrumb segments, e.g. ["Team", "Project", "Sprint"]. */
  path?: string[];
  /** Called with the full next task list after any edit (move, create, edit, delete). */
  onChange?: (tasks: TaskBoardTask[]) => void;
  /** Set false to turn off decorative animation. Default true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable: `--${string}`]: string | number};
}

const Board = render as unknown as ComponentType<TaskBoardProps>;
/** Kanban board of tasks grouped by status, with search, labels, drag and keyboard editing. Data comes from the app. */
export function TaskBoard(props: TaskBoardProps) {
  // The original reads task.labels without a fallback, so default it here.
  return <Board {...props} tasks={props.tasks.map(task => ({...task, labels: task.labels ?? []}))} />;
}
