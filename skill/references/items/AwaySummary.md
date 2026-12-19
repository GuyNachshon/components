# AwaySummary

A catch-up panel listing items that need you, failed items and finished work from while you were away, collapsible, with an action per item.

- Group: Agents
- Import: `import { AwaySummary } from "@guynachshon/components/AwaySummary";`
- Copy the source: `npx github:GuyNachshon/components add AwaySummary`
- Source: `src/AwaySummary.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| since * | `number\|Date\|string` |  |  |
| items * | `AwayItem[]` |  |  |
| onAction | `(id:string,item:AwayItem)=>void\|Promise<void>` |  |  |
| onDismiss | `()=>void` |  |  |
| defaultCollapsed | `boolean` |  |  |
| collapsed | `boolean` |  |  |
| onCollapsedChange | `(collapsed:boolean)=>void` |  |  |
| limit | `number` | `5` |  |
| timeStyle | `'duration'\|'clock'` |  |  |
| now | `number\|Date\|string` |  |  |
| locale | `string` |  |  |
| labels | `AwaySummaryLabels` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
