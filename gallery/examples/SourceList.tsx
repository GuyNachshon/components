import { usePreviewAppearance } from '../appearance';
import { SourceList } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  return <SourceList {...appearance} sources={[
    { id: 'react', title: 'React documentation', href: 'https://react.dev/', meta: 'react.dev · Documentation', description: 'Reference material for composing interfaces from components.' },
    { id: 'notes', title: 'Project notes', meta: 'Internal document', description: 'A source without a public link still supports an inline preview.' },
  ]} />;
}
