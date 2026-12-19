import { UsageMeter } from '@guynachshon/components/UsageMeter';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <UsageMeter
        title="Workspace credits"
        plan="Team plan"
        total={1000}
        used={[
          { label: 'Research', value: 312, color: '#0190fe' },
          { label: 'Writing', value: 188, color: '#a651f0' },
          { label: 'Review', value: 64, color: '#f0a202' },
        ]}
        limits={[
          { label: 'Seats', used: 7, total: 10, unit: 'seats' },
          { label: 'Exports', used: 42, total: 50, unit: 'exports' },
        ]}
        periods={[
          { id: 'month', label: 'Month' },
          { id: 'quarter', label: 'Quarter' },
        ]}
        daily={[
          { label: 'Mon', value: 48 },
          { label: 'Tue', value: 72 },
          { label: 'Wed', value: 31 },
          { label: 'Thu', value: null },
          { label: 'Fri', value: 64 },
        ]}
        resetAt="2027-01-01"
      />
    </div>
  );
}
