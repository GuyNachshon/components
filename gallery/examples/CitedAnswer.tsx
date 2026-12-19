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
