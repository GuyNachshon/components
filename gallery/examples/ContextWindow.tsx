import { useState } from 'react';
import { ContextWindow, type ContextWindowPart } from '@guynachshon/components/ContextWindow';
export default function Example() {
  const [parts, setParts] = useState<ContextWindowPart[]>([
    { id: 'system', label: 'Instructions', tokens: 1000, locked: true },
    { id: 'history', label: 'Conversation', tokens: 6000, compact: true },
    { id: 'files', label: 'Files', items: [{ id: 'guide', label: 'guide.md', tokens: 2500 }] },
  ]);
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ContextWindow
        parts={parts}
        limit={16000}
        model="Workspace assistant"
        onCompact={(id) =>
          setParts((p) => p.map((x) => (x.id === id ? { ...x, tokens: 1800 } : x)))
        }
        onRemoveItem={(id, itemId) =>
          setParts((p) =>
            p.map((x) =>
              x.id === id ? { ...x, items: x.items?.filter((i) => i.id !== itemId) } : x,
            ),
          )
        }
      />
    </div>
  );
}
