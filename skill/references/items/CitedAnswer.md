# CitedAnswer

An answer paragraph with numbered inline citations; hovering or opening one previews its source with a quote, site, and date, plus a pages-read count.

- Group: AI & models
- Import: `import { CitedAnswer } from "@guynachshon/components/CitedAnswer";`
- Copy the source: `npx github:GuyNachshon/components add CitedAnswer`
- Source: `src/CitedAnswer.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| segments * | `CitedSegment[]` |  |  |
| sources * | `CitedSource[]` |  |  |
| pagesRead | `number` |  |  |
| defaultOpen | `string` |  |  |
| onOpenSource | `(source:CitedSource)=>void` |  |  |
| onPreviewChange | `(id:string\|null)=>void` |  |  |
| action | `{label:string;onClick:()=>void}` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { CitedAnswer, type CitedSource } from '@guynachshon/components/CitedAnswer';
const sources: CitedSource[] = [
  {
    id: 'research',
    site: 'Research notes',
    title: 'Keeping people in control',
    quote: 'People need a clear way to inspect evidence and correct an automated decision.',
    highlight: ['inspect evidence'],
  },
  {
    id: 'study',
    site: 'Study archive',
    title: 'Progressive disclosure',
    quote: 'Additional detail can be revealed when it becomes relevant to the task.',
  },
];
export default function Example() {
  const [event, setEvent] = useState('Select a citation to inspect its source.');
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <CitedAnswer
        sources={sources}
        segments={[
          {
            text: 'People should be able to inspect the evidence behind an answer. ',
            cite: ['research'],
          },
          { text: 'Reveal additional detail when it becomes relevant.', cite: ['study'] },
        ]}
        pagesRead={4}
        onOpenSource={(source) => setEvent(`Opened ${source.title}`)}
        action={{ label: 'Ask a follow-up', onClick: () => setEvent('Follow-up requested') }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
