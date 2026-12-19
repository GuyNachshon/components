import { ApricotGradient } from '@guynachshon/components/ApricotGradient';
export default function ApricotGradientExample() {
  return (
    <div style={{ width: '100%', height: 240 }}>
      <ApricotGradient
        colors={['#fff8f1', '#ffe2c4', '#ffb47c', '#ec6a3a', '#ffd46a']}
        style={{ height: '100%', borderRadius: 16 }}
      >
        <div style={{ padding: 24 }}>
          <strong>Your headline</strong>
          <p>Caller content sits above the gradient.</p>
        </div>
      </ApricotGradient>
    </div>
  );
}
