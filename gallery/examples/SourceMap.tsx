import { useState } from 'react';
import { SourceMap, type SourceMapDocument } from '@guynachshon/components/SourceMap';
const docs: SourceMapDocument[] = [
  {
    id: 'brief',
    title: 'Project brief',
    text: 'The project owner is Maya. The launch is Friday.',
    fields: [
      { id: 'owner', label: 'owner', type: 'string', value: 'Maya', quote: 'Maya' },
      { id: 'launch', label: 'launch', type: 'string', value: 'Friday', quote: 'Friday' },
    ],
  },
  {
    id: 'update',
    title: 'Project update',
    text: 'The project owner is Ari.',
    fields: [{ id: 'owner', label: 'owner', type: 'string', value: 'Ari', quote: 'Ari' }],
  },
];
export default function Example() {
  const [selected, setSelected] = useState<string | null>(null);
  const [record, setRecord] = useState('');
  return (
    <>
      <SourceMap
        docs={docs}
        model={{ id: 'extractor', name: 'Project assistant' }}
        selected={selected}
        onSelect={(field, doc) => {
          setSelected(field.id);
          setRecord(`${doc.id}:${field.id}`);
        }}
      />
      <output aria-label="Selected source field">{record}</output>
    </>
  );
}
