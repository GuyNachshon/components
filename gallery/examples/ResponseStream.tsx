import { useState } from 'react';
import { ResponseStream, type ResponseStreamProps } from '@guynachshon/components/ResponseStream';
export default function Example() {
  const [status, setStatus] = useState<ResponseStreamProps['status']>('streaming');
  const [copied, setCopied] = useState('');
  return (
    <>
      <ResponseStream
        text="Review the project brief, then prepare the draft for your approval."
        status={status}
        onStop={() => setStatus('stopped')}
        onContinue={() => setStatus('streaming')}
        onDismiss={() => setStatus('done')}
        onCopy={(text) => setCopied(text)}
        onRegenerate={() => setStatus('streaming')}
      />
      <button onClick={() => setStatus('done')}>Complete example response</button>
      <output aria-label="Copied example text">{copied}</output>
    </>
  );
}
