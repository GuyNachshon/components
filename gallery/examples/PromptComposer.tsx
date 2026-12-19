import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { PromptComposer } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [value, setValue] = useState('');
  const [sent, setSent] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <PromptComposer
        motion={appearance.motion}
        value={value}
        onValueChange={setValue}
        toolbar={<small>Enter to send · Shift+Enter for a new line</small>}
        onSend={(message) => {
          setSent(message);
          setValue('');
        }}
      />
      {sent && <p role="status">Submitted locally: {sent}</p>}
    </div>
  );
}
