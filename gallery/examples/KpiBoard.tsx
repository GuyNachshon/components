import { KpiBoard, type KpiBoardRangeData } from '@guynachshon/components/KpiBoard';

const last7: KpiBoardRangeData = {
  stats: [
    {
      id: 'signups',
      label: 'New signups',
      kind: 'count',
      labels: ['Mon', 'Tue', 'Wed'],
      values: [12, 18, 15],
      previous: 40,
    },
    {
      id: 'churn',
      label: 'Churned',
      kind: 'count',
      labels: ['Mon', 'Tue', 'Wed'],
      values: [2, 1, 3],
      previous: 6,
      lowerIsBetter: true,
    },
  ],
  overview: {
    title: 'Bookings',
    labels: ['Mon', 'Tue', 'Wed'],
    current: [120, 150, 140],
    previous: [100, 130, 110],
  },
  focus: {
    title: 'Seats',
    metric: 'Seats added',
    unit: 'seats',
    labels: ['Mon', 'Tue', 'Wed'],
    values: [5, 7, 4],
    previous: 14,
  },
};

export default function Example() {
  return (
    <KpiBoard
      title="Weekly KPIs"
      ranges={[{ id: '7d', label: 'Last 7 days' }]}
      data={{ '7d': last7 }}
    />
  );
}
