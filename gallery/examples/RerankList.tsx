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
