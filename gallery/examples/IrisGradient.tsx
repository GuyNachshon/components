import { IrisGradient } from '@guynachshon/components/IrisGradient';

export default function IrisGradientExample() {
  return (
    <IrisGradient
      style={{ height: 240, borderRadius: 16 }}
      colors={['#f8f7ff', '#ddd7ff', '#ac9df6', '#6a50df', '#f3b6e3']}
    >
      <p style={{ padding: 24, margin: 0, fontSize: 20 }}>Quarterly review is ready</p>
    </IrisGradient>
  );
}
