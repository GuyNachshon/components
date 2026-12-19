import { useState } from 'react';
import { AgentFindings, type AgentFinding, type FindingsAgent } from '@guynachshon/components';
const now = Date.UTC(2026, 11, 19, 9);
const initialAgents: FindingsAgent[] = [
  {
    id: 'copy',
    name: 'Copy reviewer',
    model: 'Language model',
    total: 12,
    done: 8,
    step: 'Reviewing the help text',
  },
  {
    id: 'accessibility',
    name: 'Accessibility',
    total: 10,
    done: 6,
    step: 'Checking keyboard navigation',
  },
  { id: 'data', name: 'Data reviewer', total: 8, done: 8, status: 'done' },
];
const initialFindings: AgentFinding[] = [
  {
    id: 'contrast',
    agentId: 'accessibility',
    severity: 'critical',
    title: 'Confirmation button cannot receive focus',
    location: 'Checkout / Confirm',
    at: now - 8000,
  },
  {
    id: 'label',
    agentId: 'copy',
    severity: 'warning',
    title: 'The save action needs a clearer label',
    location: 'Settings / Profile',
    at: now - 21000,
  },
  {
    id: 'format',
    agentId: 'data',
    severity: 'note',
    title: 'Date formats differ across the summary',
    location: 'Report / Overview',
    at: now - 64000,
  },
];
export default function Example() {
  const [agents, setAgents] = useState(initialAgents);
  const [findings, setFindings] = useState(initialFindings);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [opened, setOpened] = useState('Select a finding to inspect it.');
  return (
    <div style={{ width: '100%', maxWidth: 640, display: 'grid', gap: 16 }}>
      <AgentFindings
        title="Release verification"
        agents={agents}
        findings={findings}
        now={now}
        rows={4}
        selectedAgent={selectedAgent}
        onAgentChange={setSelectedAgent}
        onOpen={(finding) => setOpened(`${finding.title} — ${finding.location}`)}
      />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => {
            setAgents((items) =>
              items.map((item) => ({ ...item, done: item.total, status: 'done' })),
            );
            setFindings((items) =>
              items.some((item) => item.id === 'completion')
                ? items
                : [
                    ...items,
                    {
                      id: 'completion',
                      agentId: 'copy',
                      severity: 'note',
                      title: 'Help text review complete',
                      at: now,
                    },
                  ],
            );
          }}
        >
          Complete review
        </button>
        <button
          type="button"
          onClick={() => {
            setAgents(initialAgents);
            setFindings(initialFindings);
            setSelectedAgent(null);
            setOpened('Select a finding to inspect it.');
          }}
        >
          Reset findings
        </button>
      </div>
      <output aria-live="polite">{opened}</output>
    </div>
  );
}
