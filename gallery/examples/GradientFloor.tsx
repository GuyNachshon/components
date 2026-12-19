'use client';
import { GradientFloor } from '@guynachshon/components/GradientFloor';

export default function Example() {
  return (
    <GradientFloor style={{ height: 240, borderRadius: 16 }}>
      <p style={{ margin: 0, padding: 24 }}>Caller content sits above the floor.</p>
    </GradientFloor>
  );
}
