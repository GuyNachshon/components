import { ProgressPill } from '@guynachshon/components/ProgressPill';
export default function ProgressPillExample() {
  return (
    <ProgressPill
      title="Q3 revenue report"
      name="Analyst"
      agent="analyst"
      steps={['Read 24 sources', 'Pull the numbers', 'Draft the report']}
      step={1}
    />
  );
}
