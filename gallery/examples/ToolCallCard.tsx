'use client';
import { ToolCallCard } from '@guynachshon/components/ToolCallCard';

export default function Example() {
  return (
    <ToolCallCard
      name="search_projects"
      status="success"
      summary="Found 3 matching projects"
      args={{ query: 'design' }}
      result={{ count: 3 }}
      duration={240}
    />
  );
}
