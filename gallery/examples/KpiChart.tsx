import { KpiChart } from '@guynachshon/components/KpiChart';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <KpiChart
        title="Completed reviews"
        value="128"
        delta={18}
        labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        tooltipLabels={['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']}
        series={[
          { label: 'Research', color: '#0190fe', values: [12, 18, 16, 24, 28] },
          { label: 'Writing', color: '#a651f0', values: [8, 10, 14, 16, 18] },
        ]}
        footer="Completed work recorded by the workspace"
      />
    </div>
  );
}
