'use client';
import { SegmentedControl } from '@guynachshon/components/SegmentedControl';

export default function Example() {
  return (
    <SegmentedControl
      aria-label="View"
      options={[
        { value: 'list', label: 'List' },
        { value: 'board', label: 'Board' },
      ]}
    />
  );
}
