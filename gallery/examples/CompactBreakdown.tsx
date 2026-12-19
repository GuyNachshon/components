import { useState } from 'react';
import { CompactBreakdown } from '@guynachshon/components/CompactBreakdown';
const data: Record<string, { label: string; value: number }[]> = {
  '7d': [
    { label: 'Direct', value: 4820 },
    { label: 'Organic search', value: 3910 },
    { label: 'Referrals', value: 2240 },
  ],
  '30d': [
    { label: 'Direct', value: 16900 },
    { label: 'Organic search', value: 18400 },
    { label: 'Referrals', value: 7300 },
  ],
};
export default function Example() {
  const [period, setPeriod] = useState('7d');
  return (
    <>
      <CompactBreakdown
        title="Traffic"
        items={data[period]}
        periods={[
          { id: '7d', label: '7d' },
          { id: '30d', label: '30d' },
        ]}
        period={period}
        onPeriodChange={setPeriod}
      />
      <output aria-label="Breakdown period">{period}</output>
    </>
  );
}
