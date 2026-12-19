import { useState } from 'react';
import { AgentCrew } from '@guynachshon/components/AgentCrew';
import type { CrewAgent, CrewHandoff, CrewSteerAction } from '@guynachshon/components/AgentCrew';
const initial: CrewAgent = {
  id: 'lead',
  name: 'Coordinator',
  status: 'active',
  model: 'Reasoning model',
  activity: 'Preparing the launch report',
  context: 0.24,
  contextLimit: 128000,
  children: [
    {
      id: 'research',
      name: 'Researcher',
      status: 'active',
      activity: 'Comparing source material',
      context: 0.42,
      contextLimit: 64000,
      cost: 0.31,
      children: [
        {
          id: 'sources',
          name: 'Source checker',
          status: 'done',
          activity: 'Verified 12 references',
          context: 0.18,
        },
      ],
    },
    {
      id: 'writer',
      name: 'Writer',
      status: 'waiting',
      activity: 'Needs approval on the outline',
      context: 0.3,
      contextLimit: 64000,
      task: 'Draft the launch report',
      cost: 0.12,
    },
    {
      id: 'review',
      name: 'Reviewer',
      status: 'idle',
      activity: 'Waiting for the first draft',
      context: 0.06,
      contextLimit: 32000,
    },
  ],
};
function update(agent: CrewAgent, id: string, status: CrewAgent['status']): CrewAgent {
  return {
    ...agent,
    status: agent.id === id ? status : agent.status,
    children: agent.children?.map((child) => update(child, id, status)),
  };
}
export default function AgentCrewExample() {
  const [motion, setMotion] = useState(true);
  const [root, setRoot] = useState(initial),
    [project, setProject] = useState('launch'),
    [message, setMessage] = useState('Select an agent to inspect or steer it.'),
    [handoffs, setHandoffs] = useState<CrewHandoff[]>([]);
  function steer(agent: CrewAgent, action: CrewSteerAction, text?: string) {
    setMessage(`${action}: ${agent.name}${text ? ` — ${text}` : ''}`);
    const status: Partial<Record<CrewSteerAction, CrewAgent['status']>> = {
      pause: 'paused',
      resume: 'active',
      stop: 'done',
      retry: 'active',
      approve: 'active',
      decline: 'paused',
    };
    if (status[action]) setRoot((root) => update(root, agent.id, status[action]!));
  }
  return (
    <div style={{ width: '100%' }}>
      <AgentCrew
        motion={motion}
        root={root}
        projects={[
          { id: 'launch', name: 'Launch report' },
          { id: 'support', name: 'Support review' },
        ]}
        project={project}
        onProjectChange={(id) => {
          setProject(id);
          setMessage(`Project: ${id}`);
        }}
        onSteer={steer}
        onSelect={(agent) => setMessage(`Selected: ${agent.name}`)}
        handoffs={handoffs}
      />
      <label>
        <input
          type="checkbox"
          checked={motion}
          onChange={(event) => setMotion(event.target.checked)}
        />
        Animate handoffs
      </label>
      <p role="status">{message}</p>
      <button
        onClick={() =>
          setHandoffs((items) => [
            ...items,
            {
              id: `handoff-${items.length}`,
              from: 'research',
              to: 'writer',
              label: 'Sources ready',
            },
          ])
        }
      >
        Hand sources to writer
      </button>
    </div>
  );
}
