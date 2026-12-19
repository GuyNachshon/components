# RerankList

A retrieval view listing candidate chunks per query by similarity, then reordering them by relevance and marking the chunks chosen for the prompt.

- Group: AI & models
- Import: `import { RerankList } from "@guynachshon/components/RerankList";`
- Copy the source: `npx github:GuyNachshon/components add RerankList`
- Source: `src/RerankList.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| queries * | `RerankQuery[]` |  |  |
| model * | `{id:string;name:string;subtitle?:string}` |  |  |
| topK | `number` |  |  |
| reranked | `boolean` |  |  |
| scoredCount | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { RerankList } from '@guynachshon/components/RerankList';
const queries = [
  {
    id: 'review',
    query: 'How do I request a project review?',
    chunks: [
      {
        id: 'overview',
        title: 'Project overview',
        snippet: 'A guide to projects and teams.',
        similarity: 0.92,
        relevance: 0.3,
      },
      {
        id: 'review',
        title: 'Requesting review',
        snippet: 'Open your project and choose Request review.',
        similarity: 0.84,
        relevance: 0.97,
      },
      {
        id: 'share',
        title: 'Sharing projects',
        snippet: 'Invite a teammate to view your project.',
        similarity: 0.79,
        relevance: 0.7,
      },
    ],
  },
];
export default function Example() {
  const [ranked, setRanked] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <RerankList
        queries={queries}
        model={{ id: 'reranker', name: 'Reranker', subtitle: 'Document relevance' }}
        topK={2}
        reranked={ranked}
      />
      <button style={{ marginTop: 16 }} onClick={() => setRanked((v) => !v)}>
        {ranked ? 'Show retrieval order' : 'Apply reranking results'}
      </button>
    </div>
  );
}
```
