'use client';
import { ToggleGroup } from '@guynachshon/components/ToggleGroup';

export default function Example() {
  return (
    <ToggleGroup
      aria-label="Text style"
      items={[
        { value: 'bold', label: 'Bold' },
        { value: 'italic', label: 'Italic' },
      ]}
    />
  );
}
