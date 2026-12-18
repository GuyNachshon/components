"use client";
import { useState } from 'react';
import { Pagination } from '@guynachshon/components/Pagination';

export default function Example() {
  const [page, setPage] = useState(1);
  return (<Pagination page={page} onPageChange={setPage} total={120} pageSize={10} />);
}
