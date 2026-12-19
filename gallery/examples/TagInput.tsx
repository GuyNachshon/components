'use client';
import { TagInput } from '@guynachshon/components/TagInput';

export default function Example() {
  return (
    <TagInput label="Topics" defaultValue={['Design', 'Engineering']} placeholder="Add a topic" />
  );
}
