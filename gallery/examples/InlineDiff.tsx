import { useRef, useState } from 'react';
import { InlineDiff, type InlineDiffHandle } from '@guynachshon/components/InlineDiff';
const original = 'The release is ready. Please review the draft.';
const suggested = 'The release is available. Please approve the draft.';
export default function Example() {
  const [text, setText] = useState(original),
    [done, setDone] = useState(false),
    ref = useRef<InlineDiffHandle>(null);
  return (
    <div style={{ width: '100%' }}>
      <InlineDiff
        ref={ref}
        label="Suggested wording"
        original={original}
        suggested={suggested}
        onChange={(value) => {
          setText(value);
          setDone(false);
        }}
        onDone={() => setDone(true)}
      />
      <p>
        <output aria-label="Reviewed text">{text}</output>
      </p>
      <p>{done ? 'Review complete' : 'Review suggestions'}</p>
      <button
        type="button"
        onClick={() => {
          ref.current?.reset();
          setDone(false);
        }}
      >
        Reset review
      </button>
    </div>
  );
}
