import { LagoonGradient } from '@guynachshon/components/LagoonGradient';
export default function LagoonGradientExample() {
  return (
    <div style={{ width: '100%', height: 240 }}>
      <LagoonGradient style={{ height: '100%', borderRadius: 16 }}>
        <div style={{ padding: 24 }}>
          <strong>Your headline</strong>
          <p>Caller content sits above the gradient.</p>
        </div>
      </LagoonGradient>
    </div>
  );
}
