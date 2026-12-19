import { useState } from 'react';
import { AgentBranches } from '@guynachshon/components/AgentBranches';
import type { BranchAgent, BranchTask } from '@guynachshon/components/AgentBranches';
const agents: BranchAgent[] = [
  { id: 'lead', name: 'Report lead', base: 3000 },
  { id: 'market', name: 'Market research', parent: 'lead', start: 6.5, summary: 2400, base: 1500 },
  { id: 'rivals', name: 'Competitors', parent: 'lead', start: 6.5, summary: 3100, base: 1500 },
  { id: 'voice', name: 'Customer voice', parent: 'lead', start: 6.5, summary: 1800, base: 1500 },
];
const toolIcon = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="6" cy="6" r="4" />
    <path d="m9 9 4 4" />
  </svg>
);
const tasks: BranchTask[] = [
  { id: 'plan', agent: 'lead', label: 'Plan research', start: 0, end: 6, tokens: 3000 },
  {
    id: 'sources',
    agent: 'market',
    label: 'Read market sources',
    tool: toolIcon,
    start: 8,
    end: 32,
    tokens: 18000,
  },
  {
    id: 'compare',
    agent: 'rivals',
    label: 'Compare competitors',
    tool: toolIcon,
    start: 8,
    end: 37,
    tokens: 24000,
  },
  {
    id: 'interviews',
    agent: 'voice',
    label: 'Review interviews',
    tool: toolIcon,
    start: 8,
    end: 29,
    tokens: 12000,
  },
  { id: 'report', agent: 'lead', label: 'Write report', start: 40, end: 60, tokens: 9000 },
];
export default function AgentBranchesExample() {
  const [time, setTime] = useState(24);
  const [reportedTime, setReportedTime] = useState(24);
  return (
    <div style={{ width: '100%' }}>
      <AgentBranches
        title="Research a market"
        agents={agents}
        tasks={tasks}
        duration={60}
        window={45}
        contextLimit={64000}
        time={time}
        onTime={setReportedTime}
      />
      <label>
        Run time{' '}
        <input
          aria-label="Run time"
          type="range"
          min={0}
          max={60}
          value={time}
          onChange={(event) => setTime(Number(event.target.value))}
        />{' '}
        {time}s
      </label>
      <output aria-label="Displayed run time" style={{ marginLeft: 12 }}>
        Displayed: {reportedTime}s
      </output>
    </div>
  );
}
