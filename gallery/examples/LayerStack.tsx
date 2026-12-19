'use client';
import { LayerStack } from '@guynachshon/components/LayerStack';
export default function Example() {
  return (
    <LayerStack
      items={[
        { title: 'Data', hint: 'Your source of truth', icon: 'database' },
        { title: 'Connections', hint: 'Tools working together', icon: 'plug' },
        { title: 'Actions', hint: 'From idea to execution', icon: 'bolt' },
      ]}
    />
  );
}
