import { ModelMenu } from '@guynachshon/components/ModelMenu';
import type { ModelMenuModel } from '@guynachshon/components/ModelMenu';

// Caller-supplied models only. The library ships no model list or logos.
const models: ModelMenuModel[] = [
  { name: 'Model A' },
  { name: 'Model B' },
  { name: 'Model C' },
  { name: 'Model D' },
];

export default function Example() {
  return <ModelMenu models={models} title="Choose a model" selected={1} />;
}
