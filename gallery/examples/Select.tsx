'use client';
import { Select } from '@guynachshon/components/Select';

export default function Example() {
  return (
    <Select
      label="Project status"
      options={[
        { value: 'active', label: 'Active' },
        { value: 'paused', label: 'Paused' },
        { value: 'complete', label: 'Complete' },
      ]}
    />
  );
}
