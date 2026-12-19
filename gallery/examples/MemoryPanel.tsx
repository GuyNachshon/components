import { useState } from 'react';
import { MemoryPanel, type MemoryPanelMemory } from '@guynachshon/components/MemoryPanel';
export default function Example() {
  const [memories, setMemories] = useState<MemoryPanelMemory[]>([
    {
      id: 'tone',
      text: 'Keep project updates concise',
      category: 'Preferences',
      source: 'Project brief',
      date: 'Dec 18',
    },
    {
      id: 'review',
      text: 'Review drafts on Fridays',
      category: 'Workflow',
      source: 'Team agreement',
      date: 'Dec 19',
    },
  ]);
  const [enabled, setEnabled] = useState(true);
  return (
    <div style={{ width: '100%' }}>
      <MemoryPanel
        memories={memories}
        onChange={setMemories}
        enabled={enabled}
        onEnabledChange={setEnabled}
        categories={['Preferences', 'Workflow']}
        createMemory={(text, category) => ({
          id: crypto.randomUUID(),
          text,
          category,
          source: 'Added in gallery',
          date: 'Today',
        })}
      />
      <output aria-label="Memory record count">{memories.length}</output>
    </div>
  );
}
