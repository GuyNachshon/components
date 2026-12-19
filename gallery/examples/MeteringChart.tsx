import { MeteringChart } from '@guynachshon/components/MeteringChart';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <MeteringChart
        title="Workspace usage"
        period="Last 6 hours"
        data={[
          { label: '09:00', value: 120 },
          { label: '10:00', value: 180 },
          { label: '11:00', value: 90 },
          { label: '12:00', value: 240 },
          { label: '13:00', value: 160 },
          {
            label: '14:00',
            value: 210,
            breakdown: [
              { label: 'Research', value: 140 },
              { label: 'Writing', value: 70 },
            ],
          },
        ]}
        totals={[{ label: 'Requests', value: 1000 }]}
        live
      />
    </div>
  );
}
