# ExtractionReview

A review screen for fields extracted from documents, where the user checks each value against its source and saves corrections as cases.

- Group: Oversight
- Import: `import { ExtractionReview } from "@guynachshon/components/ExtractionReview";`
- Copy the source: `npx github:GuyNachshon/components add ExtractionReview`
- Source: `src/ExtractionReview.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| docs * | `ExtractionDocument[]` |  |  |
| model * | `{id:string;name:string;logo?:ReactNode}` |  |  |
| cases | `ExtractionCase[]` |  |  |
| casesDescription | `string` |  |  |
| initialDoc | `string` |  |  |
| initialField | `string` |  |  |
| reasons | `{label:string;lesson:(field:string,source:string)=>string}[]` |  |  |
| onSaveCase | `(item:ExtractionCase,document:ExtractionDocument)=>void\|Promise<void>` |  |  |
| onCheck | `(document:ExtractionDocument,field:ExtractionField)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
