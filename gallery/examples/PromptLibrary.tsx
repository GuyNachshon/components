import { useState } from 'react';
import { PromptLibrary } from '@guynachshon/components/PromptLibrary';
export default function Example() {
  const [text, setText] = useState('');
  return (
    <>
      <PromptLibrary
        templates={[
          {
            id: 'summary',
            title: 'Project summary',
            category: 'Writing',
            body: 'Summarize {project} for {audience}.',
            variables: {
              project: { description: 'Project name' },
              audience: { default: 'the team' },
            },
          },
          {
            id: 'review',
            title: 'Review a draft',
            category: 'Review',
            body: 'Review {draft} for clarity.',
          },
        ]}
        onUse={setText}
        onCopy={async () => {
          throw new Error('Example clipboard is unavailable');
        }}
      />
      <output aria-label="Submitted prompt">{text}</output>
    </>
  );
}
