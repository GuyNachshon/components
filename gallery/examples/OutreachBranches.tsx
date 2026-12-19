import { OutreachBranches } from '@guynachshon/components/OutreachBranches';
export default function OutreachBranchesExample() {
  return (
    <div style={{ width: '100%', maxWidth: 480 }}>
      <OutreachBranches
        label="Outbound channels"
        tiles={{
          left: <span style={{ fontWeight: 600 }}>Mail</span>,
          center: <span style={{ fontWeight: 600 }}>Core</span>,
          right: <span style={{ fontWeight: 600 }}>Docs</span>,
        }}
      />
    </div>
  );
}
