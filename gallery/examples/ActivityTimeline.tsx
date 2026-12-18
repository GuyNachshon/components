import { ActivityTimeline } from '@guynachshon/components';
export default function Example() {
  return <ActivityTimeline events={[
    { id: 'received', title: 'Documents received', status: 'success', time: '09:41', detail: 'Three documents were added to the workspace.' },
    { id: 'index', title: 'Indexing documents', status: 'running', time: '09:42', detail: 'Extracting text and preparing the search index.' },
    { id: 'ready', title: 'Ready to search', status: 'pending' },
  ]} />;
}
