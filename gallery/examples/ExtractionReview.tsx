import { useState } from 'react';
import {
  ExtractionReview,
  type ExtractionCase,
  type ExtractionDocument,
} from '@guynachshon/components/ExtractionReview';
const docs: ExtractionDocument[] = [
  {
    id: 'note',
    title: 'Project request',
    source: { name: 'Project notes' },
    text: 'Please deliver the first draft by Friday. The project is named Atlas.',
    fields: [
      { id: 'project', label: 'project', type: 'string', value: 'Atlas', quote: 'Atlas' },
      { id: 'due', label: 'due_day', type: 'string', value: 'Thursday', quote: 'Friday' },
    ],
  },
];
export default function Example() {
  const [cases, setCases] = useState<ExtractionCase[]>([]);
  const [event, setEvent] = useState('Inspect a field against its source.');
  return (
    <div style={{ width: '100%', maxWidth: 1200 }}>
      <ExtractionReview
        docs={docs}
        model={{ id: 'extractor', name: 'Extraction assistant' }}
        cases={cases}
        initialField="due"
        onCheck={(_, field) => setEvent(`Checked ${field.label}`)}
        onSaveCase={(item) => {
          setCases((c) => [item, ...c]);
          setEvent(`Saved correction for ${item.field}`);
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
