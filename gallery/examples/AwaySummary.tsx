import { useState } from 'react';
import { AwaySummary, type AwayItem } from '@guynachshon/components/AwaySummary';
const initial: AwayItem[] = [
  {
    id: 'review',
    kind: 'needs-you',
    title: 'Review the release outline',
    detail: 'Two sections are ready for feedback.',
  },
  {
    id: 'publish',
    kind: 'failed',
    title: 'Preview publication failed',
    detail: 'The preview service was unavailable.',
  },
  {
    id: 'sources',
    kind: 'done',
    title: 'Collected source references',
    detail: 'Six relevant pages added.',
  },
  { id: 'checks', kind: 'done', title: 'Checked the examples', detail: 'All examples render.' },
];
export default function Example() {
  const [items, setItems] = useState(initial);
  const [collapsed, setCollapsed] = useState(false);
  const [event, setEvent] = useState('Choose an update to act on it.');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <AwaySummary
        since={0}
        now={90 * 60000}
        items={items}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        limit={3}
        onAction={async (id, item) => {
          setEvent(`Opened: ${item.title}`);
          if (item.kind !== 'done')
            setItems((all) =>
              all.map((i) =>
                i.id === id ? { ...i, kind: 'done', detail: 'Resolved by the example action.' } : i,
              ),
            );
        }}
        onDismiss={() => setEvent('Summary dismissed')}
      />
      <button
        style={{ marginTop: 24 }}
        onClick={() => {
          setItems(initial);
          setCollapsed(false);
        }}
      >
        Reset
      </button>
      <p role="status">{event}</p>
    </div>
  );
}
