import { useState } from 'react';
import { ContextRelay } from '@guynachshon/components/ContextRelay';
export default function Example() {
  const [transferred, setTransferred] = useState(false);
  return (
    <>
      <ContextRelay
        instances={[
          {
            id: 'first',
            name: 'Researcher 1',
            status: transferred ? 'retired' : 'working',
            used: 87000,
            limit: 100000,
            activity: 'Preparing a project brief',
          },
          {
            id: 'second',
            name: 'Researcher 2',
            status: transferred ? 'working' : 'idle',
            used: transferred ? 12000 : 0,
            limit: 100000,
            activity: transferred ? 'Continuing the brief' : 'Ready for context',
          },
        ]}
        tasks={[
          {
            id: 'read',
            owner: 'first',
            title: 'Read project notes',
            status: 'done',
            source: 'Project docs',
            tokens: 8000,
          },
          {
            id: 'draft',
            owner: transferred ? 'second' : 'first',
            title: 'Draft the brief',
            status: transferred ? 'working' : 'queued',
            source: 'Project workspace',
            tokens: 4000,
          },
        ]}
        handoffs={
          transferred
            ? [
                {
                  from: 'first',
                  to: 'second',
                  summary: 'Source review is complete. Continue with the draft.',
                  tokens: 12000,
                },
              ]
            : []
        }
      />
      <button onClick={() => setTransferred((value) => !value)}>
        {transferred ? 'Reset handoff' : 'Apply handoff'}
      </button>
      <p role="status">{transferred ? 'Draft owner: second' : 'Draft owner: first'}</p>
    </>
  );
}
