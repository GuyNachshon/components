import { useState } from 'react';
import {
  IntegrationPicker,
  type IntegrationPickerItem,
} from '@guynachshon/components/IntegrationPicker';
export default function Example() {
  const [items, setItems] = useState<IntegrationPickerItem[]>([
    {
      id: 'docs',
      name: 'Documents',
      category: 'Knowledge',
      domain: 'docs.example.com',
      description: 'Bring shared project documents into your workspace.',
      features: ['Search project notes', 'Read selected documents'],
      connected: true,
    },
    {
      id: 'calendar',
      name: 'Calendar',
      category: 'Scheduling',
      domain: 'calendar.example.com',
      description: 'Coordinate time with your team.',
    },
  ]);
  const [explored, setExplored] = useState('');
  return (
    <>
      <IntegrationPicker
        integrations={items}
        appName="Workspace"
        appIcon={<span>W</span>}
        onToggle={(id, connected) =>
          setItems((items) => items.map((item) => (item.id === id ? { ...item, connected } : item)))
        }
        onExplore={setExplored}
      />
      <output aria-label="Explored integration">{explored}</output>
    </>
  );
}
