'use client';
import {
  MetricsDashboard,
  type MetricsDashboardDay,
} from '@guynachshon/components/MetricsDashboard';

const days: MetricsDashboardDay[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 0, i + 1);
  const orders = 40 + i;
  return { date, orders, revenue: orders * 60, refunded: Math.round(orders * 0.02) };
});

export default function Example() {
  return (
    <MetricsDashboard
      title="Sales"
      site="Example store"
      data={days}
      products={[
        { name: 'Tote', share: 0.6 },
        { name: 'Beanie', share: 0.4 },
      ]}
    />
  );
}
