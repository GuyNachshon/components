import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { AssumptionReview, type AgentAssumption } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [assumptions, setAssumptions] = useState<AgentAssumption[]>([
    {
      id: 'audience',
      label: 'Audience',
      value: 'First-time users',
      reason: 'The brief asks for an introductory guide.',
      status: 'unreviewed',
    },
    {
      id: 'scope',
      label: 'Scope',
      value: 'Desktop and mobile web',
      reason: 'No native platform was specified.',
      status: 'unreviewed',
    },
  ]);
  return (
    <AssumptionReview
      motion={appearance.motion}
      assumptions={assumptions}
      onResolve={(id, resolution) =>
        setAssumptions((current) =>
          current.map((item) => (item.id === id ? { ...item, ...resolution } : item)),
        )
      }
    />
  );
}
