import { useState } from 'react';
import { RootCauseTree, type RootCauseNode } from '@guynachshon/components/RootCauseTree';
const failure: RootCauseNode = {
  id: 'build',
  title: 'Build failed',
  detail: 'One failing check',
  files: ['build.log'],
  gate: 'or',
  children: [
    {
      id: 'config',
      title: 'Missing configuration',
      status: 'confirmed',
      at: 32000,
      files: ['config.ts'],
      verdict: 'The build requires an output directory.',
      evidence: {
        kind: 'Log',
        source: 'build.log',
        content: 'Expected outputDir to be a non-empty string.',
      },
    },
    {
      id: 'dependency',
      title: 'Dependency unavailable',
      status: 'ruled-out',
      at: 21000,
      verdict: 'All dependencies were found.',
      files: ['package.json'],
    },
  ],
};
export default function Example() {
  const [action, setAction] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <RootCauseTree
        failure={failure}
        onAction={(node, action) => setAction(`${action} requested for ${node.title}`)}
      />
      <output aria-live="polite">{action}</output>
    </div>
  );
}
