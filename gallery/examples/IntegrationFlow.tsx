import { IntegrationFlow } from '@guynachshon/components/IntegrationFlow';
import type { IntegrationFlowItem } from '@guynachshon/components/IntegrationFlow';
const items: IntegrationFlowItem[] = [
  { name: 'Alpha', title: 'Source', icon: <span aria-hidden="true">A</span> },
  { name: 'Beta', title: 'Source', icon: <span aria-hidden="true">B</span>, mono: true },
  { name: 'Gamma', title: 'Source', icon: <span aria-hidden="true">G</span> },
];
export default function IntegrationFlowExample() {
  return (
    <div style={{ width: '100%' }}>
      <IntegrationFlow items={items} hubTitle="Hub" hubSubtitle="Central processing" />
    </div>
  );
}
