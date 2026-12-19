import { useState } from 'react';
import {
  MemoryGraph,
  type MemoryGraphMemory,
  type MemoryGraphTool,
} from '@guynachshon/components/MemoryGraph';
export default function Example() {
  const [memories, setMemories] = useState<MemoryGraphMemory[]>([
    {
      id: 'tone',
      text: 'Use concise project updates',
      tag: 'Preference',
      source: 'Project brief',
      via: 'docs',
      artifact: { name: 'brief.md' },
      learned: Date.UTC(2026, 11, 18),
      uses: 4,
    },
    { id: 'schedule', text: 'Review on Fridays', source: 'Team agreement', related: ['tone'] },
  ]);
  const [tools, setTools] = useState<MemoryGraphTool[]>([
    { id: 'docs', name: 'Documents', access: 'Read', scope: 'Project folder', calls: 12 },
  ]);
  return (
    <MemoryGraph
      agent={{ id: 'assistant', name: 'Project assistant', subtitle: 'Team workspace' }}
      memories={memories}
      tools={tools}
      recalling={['tone']}
      title="Workspace memory"
      now={Date.UTC(2026, 11, 19)}
      onToggle={(kind, id, enabled) => {
        if (kind === 'memory')
          setMemories(memories.map((m) => (m.id === id ? { ...m, disabled: !enabled } : m)));
        else setTools(tools.map((t) => (t.id === id ? { ...t, disabled: !enabled } : t)));
      }}
      onForget={(memory) => setMemories(memories.filter((m) => m.id !== memory.id))}
    />
  );
}
