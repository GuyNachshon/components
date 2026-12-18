import { usePreviewAppearance } from '../appearance';
import { AgentResult } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  return <AgentResult {...appearance} title="Research summary is ready" outcome="partial" summary="The selected documents have been summarized. One conflicting claim needs your review." checks={[{ id: 'sources', label: 'Sources attached', status: 'passed', evidence: 'Each section includes a reference to its original document.' }, { id: 'conflict', label: 'Dates agree across sources', status: 'failed', evidence: 'Two documents give different launch dates: May 12 and May 19.' }, { id: 'external', label: 'External verification', status: 'unverified', evidence: 'No external sources were consulted.' }]} limitations={['The launch date remains unresolved.']} artifacts={<a href="data:text/plain,Example%20research%20summary" download="summary.txt">Download example summary ↗</a>} />;
}
