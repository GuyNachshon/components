# SourceMap

A viewer for fields extracted from documents that shows the source quote behind each value, flags fixed fields, and lets you browse between documents.

- Group: AI & models
- Import: `import { SourceMap } from "@guynachshon/components/SourceMap";`
- Copy the source: `npx github:GuyNachshon/components add SourceMap`
- Source: `src/SourceMap.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| docs * | `SourceMapDocument[]` |  |  |
| model * | `{id:string;name:string;subtitle?:string}` |  |  |
| selected | `string\|null` |  |  |
| onSelect | `(field:SourceMapField,document:SourceMapDocument)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
