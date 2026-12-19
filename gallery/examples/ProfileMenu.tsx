'use client';
import { useState } from 'react';
import { ProfileMenu } from '@guynachshon/components/ProfileMenu';
export default function Example() {
  const [page, setPage] = useState('Home');
  return (
    <>
      <ProfileMenu
        name="Alex Morgan"
        email="alex@example.com"
        items={['Settings', 'Help'].map((label) => ({
          id: label,
          label,
          onSelect: () => setPage(label),
        }))}
      />
      <p role="status">Demo page: {page}</p>
    </>
  );
}
