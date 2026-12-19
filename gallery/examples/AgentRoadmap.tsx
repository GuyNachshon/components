import { useState } from 'react';
import { AgentRoadmap, type RoadmapLane } from '@guynachshon/components/AgentRoadmap';
const initial: RoadmapLane[] = [
  {
    id: 'sources',
    name: 'Research brief',
    start: '2026-12-01',
    target: '2026-12-12',
    progress: 1,
    history: [0.2, 0.6, 1],
    agent: { id: 'r', name: 'Researcher' },
    health: 'done',
  },
  {
    id: 'draft',
    name: 'Launch draft',
    start: '2026-12-10',
    target: '2026-12-24',
    projected: '2026-12-28',
    progress: 0.55,
    history: [0.1, 0.3, 0.55],
    agent: { id: 'w', name: 'Writer' },
    after: 'sources',
    working: true,
    status: 'Reviewing the outline',
    needs: { label: 'Choose the release date', action: 'Approve date' },
  },
  {
    id: 'review',
    name: 'Review and publish',
    start: '2026-12-24',
    target: '2027-01-02',
    progress: 0,
    agent: { id: 'q', name: 'Reviewer' },
    after: 'draft',
  },
];
export default function Example() {
  const [lanes, setLanes] = useState(initial),
    [message, setMessage] = useState('Select a workstream'),
    [motion, setMotion] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 1000 }}>
      <AgentRoadmap
        motion={motion}
        lanes={lanes}
        today="2026-12-19"
        from="2026-12-01"
        to="2027-01-08"
        onOpen={(lane) => setMessage(`Opened: ${lane.name}`)}
        onAction={(lane) => {
          setLanes((items) =>
            items.map((item) => (item.id === lane.id ? { ...item, needs: undefined } : item)),
          );
          setMessage(`Approved: ${lane.name}`);
        }}
      />
      <label>
        <input type="checkbox" checked={motion} onChange={(e) => setMotion(e.target.checked)} />
        Animate roadmap
      </label>
      <output aria-live="polite">{message}</output>
      <button onClick={() => setLanes(initial)}>Reset roadmap</button>
    </div>
  );
}
