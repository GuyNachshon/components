import { useState } from 'react';
import { RunWindow } from '@guynachshon/components/RunWindow';
export default function Example() {
  const [window, setWindow] = useState<[number, number]>([540, 660]);
  const [opened, setOpened] = useState(false);
  return (
    <>
      <RunWindow
        range={[480, 840]}
        start={window[0]}
        end={window[1]}
        now={570}
        onChange={(start, end) => setWindow([start, end])}
        agent={{ id: 'research', name: 'Research assistant' }}
        label="Review sources"
        onAction={() => setOpened(true)}
      />
      <output aria-label="Run window values">
        {JSON.stringify(window)} {opened ? 'Opened' : ''}
      </output>
    </>
  );
}
