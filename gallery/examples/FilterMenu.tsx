'use client';
import { FilterMenu } from '@guynachshon/components/FilterMenu';

export default function Example() {
  return (
    <FilterMenu
      groups={[
        {
          id: 'status',
          label: 'Status',
          options: [
            { id: 'active', label: 'Active' },
            { id: 'paused', label: 'Paused' },
          ],
        },
      ]}
    />
  );
}
