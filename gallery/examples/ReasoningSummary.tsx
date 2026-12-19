import { ReasoningSummary } from '@guynachshon/components/ReasoningSummary';
export default function Example() {
  return (
    <ReasoningSummary
      steps={[
        {
          id: 'read',
          kind: 'read',
          label: 'Read project documentation',
          model: 'assistant',
          ms: 1200,
        },
        {
          id: 'check',
          kind: 'check',
          label: 'Validate source references',
          model: 'assistant',
          ms: 2400,
        },
      ]}
      models={[
        {
          id: 'assistant',
          name: 'Research model',
          role: 'Research',
          provider: 'Example provider',
          tokens: { input: 1200, output: 400 },
          cost: 0.02,
          note: 'Checked two published sources.',
        },
      ]}
      sources={[
        {
          id: 'react',
          name: 'React documentation',
          href: 'https://react.dev',
          detail: 'API reference',
        },
      ]}
    />
  );
}
