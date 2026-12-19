import { useState } from 'react';
import { WorldMap } from '@guynachshon/components/WorldMap';

export default function Example() {
  const [continent, setContinent] = useState('asia');
  return (
    <WorldMap
      continent={continent}
      onContinentChange={setContinent}
      showSwitcher
      label={(value) => `Highlighted region: ${value}`}
    />
  );
}
