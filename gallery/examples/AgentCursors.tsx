import { useState } from 'react';
import {
  AgentCursors,
  type CursorBlock,
  type CursorSuggestion,
  type CursorComment,
  type CursorTableBlock,
} from '@guynachshon/components';
const initialBlocks: CursorBlock[] = [
  { id: 'heading', kind: 'title', text: 'Release brief' },
  { id: 'intro', text: 'The workspace keeps project updates in one place.' },
  {
    id: 'hero',
    kind: 'image',
    loading: true,
    width: 0.36,
    float: 'left',
    alt: 'Release illustration being generated',
  },
  {
    id: 'context',
    text: 'A shared document gives the team a clear view of the work. Review proposed edits, reply to comments, and follow an agent as it moves through the draft.',
  },
  { id: 'rollout', kind: 'heading', text: 'Rollout' },
  {
    id: 'config',
    kind: 'code',
    text: 'const rollout = {\n  channel: "preview",\n  reviewRequired: true,\n};',
  },
];
const initialSuggestions: CursorSuggestion[] = [
  {
    id: 'rename',
    agent: 'writer',
    block: 'heading',
    at: 8,
    remove: 5,
    insert: 'plan',
    note: 'The draft includes owners and a rollout now.',
  },
  {
    id: 'clarify',
    agent: 'reviewer',
    block: 'intro',
    at: 20,
    remove: 7,
    insert: 'team',
    note: 'Make the scope clearer.',
  },
];
const initialComments: CursorComment[] = [
  {
    id: 'comment',
    agent: 'reviewer',
    block: 'config',
    at: 8,
    text: 'Who should approve the preview?',
    time: 'Just added',
  },
];
const initialTable: CursorTableBlock = {
  id: 'tasks',
  kind: 'table',
  addRow: true,
  rows: [
    [
      { id: 'th-task', text: 'Task' },
      { id: 'th-owner', text: 'Owner' },
      { id: 'th-state', text: 'Status' },
    ],
    [
      { id: 'task-1', text: 'Review release copy' },
      { id: 'owner-1', text: 'Writer' },
      { id: 'state-1', text: 'Doing', tone: 'blue' },
    ],
  ],
};
export default function Example() {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [comments, setComments] = useState(initialComments);
  const [table, setTable] = useState(initialTable);
  const [tab, setTab] = useState('doc');
  const [following, setFollowing] = useState<string | null>(null);
  const [reply, setReply] = useState('');
  function accept(suggestion: CursorSuggestion) {
    setBlocks((items) =>
      items.map((block) =>
        block.id === suggestion.block && 'text' in block
          ? {
              ...block,
              text:
                (block.text ?? '').slice(0, suggestion.at) +
                (suggestion.insert ?? '') +
                (block.text ?? '').slice(suggestion.at + (suggestion.remove ?? 0)),
            }
          : block,
      ),
    );
    setSuggestions((items) =>
      items
        .filter((item) => item.id !== suggestion.id)
        .map((item) =>
          item.block === suggestion.block && item.at >= suggestion.at + (suggestion.remove ?? 0)
            ? { ...item, at: item.at + (suggestion.insert?.length ?? 0) - (suggestion.remove ?? 0) }
            : item,
        ),
    );
  }
  return (
    <div style={{ width: '100%', maxWidth: 700, display: 'grid', gap: 16 }}>
      <AgentCursors
        title="Product / Release"
        tabs={[
          { id: 'doc', label: 'Doc' },
          { id: 'table', label: 'Table' },
        ]}
        tab={tab}
        onTabChange={setTab}
        agents={[
          { id: 'writer', name: 'Writer', color: '#7055d5', cost: 0.12 },
          { id: 'reviewer', name: 'Reviewer', color: '#d24d83', cost: 0.08 },
          { id: 'designer', name: 'Designer', color: '#2588c7', cost: 0.04 },
        ]}
        blocks={tab === 'doc' ? blocks : [table]}
        suggestions={tab === 'doc' ? suggestions : []}
        comments={tab === 'doc' ? comments : []}
        cursors={
          tab === 'doc'
            ? {
                writer: { block: 'heading', at: 8, doing: 'Reviewing the title' },
                reviewer: { block: 'intro', at: 20, select: 4, doing: 'Checking the scope' },
                designer: {
                  block: 'hero',
                  point: 'corner',
                  select: 1,
                  doing: 'Reviewing the illustration',
                },
              }
            : { writer: { block: 'task-1', at: 7, doing: 'Reviewing tasks' } }
        }
        following={following}
        onFollowingChange={setFollowing}
        onAccept={accept}
        onReject={(item) =>
          setSuggestions((items) => items.filter((value) => value.id !== item.id))
        }
        onAcceptAll={() => suggestions.forEach(accept)}
        onResolveComment={(item) =>
          setComments((items) => items.filter((value) => value.id !== item.id))
        }
        onReply={(_, text) => setReply(`Reply saved: ${text}`)}
        onAddRow={() =>
          setTable((value) => ({
            ...value,
            rows: [
              ...value.rows,
              [
                { id: `task-${value.rows.length}`, text: 'New task' },
                { id: `owner-${value.rows.length}`, text: 'Unassigned' },
                { id: `state-${value.rows.length}`, text: 'To do', tone: 'gray' },
              ],
            ],
          }))
        }
      />
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          type="button"
          onClick={() => {
            setBlocks(initialBlocks);
            setSuggestions(initialSuggestions);
            setComments(initialComments);
            setTable(initialTable);
            setReply('');
            setFollowing(null);
            setTab('doc');
          }}
        >
          Reset document
        </button>
        <output aria-live="polite">{reply}</output>
      </div>
    </div>
  );
}
