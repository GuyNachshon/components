import { TiltCard } from '@guynachshon/components/TiltCard';

export default function Example() {
  return (
    <TiltCard>
      <div
        style={{
          padding: 24,
          borderRadius: 20,
          background: 'linear-gradient(135deg,#2f6bff,#7c4dff)',
          color: '#fff',
          width: 320,
        }}
      >
        <strong>Team plan</strong>
        <p style={{ margin: '8px 0 0' }}>Up to 25 seats, shared billing and audit logs.</p>
      </div>
    </TiltCard>
  );
}
