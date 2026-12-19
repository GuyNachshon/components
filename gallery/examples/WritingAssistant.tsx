import { useState } from 'react';
import {
  WritingAssistant,
  type WritingAssistantMessage,
} from '@guynachshon/components/WritingAssistant';
export default function Example() {
  const [messages, setMessages] = useState<WritingAssistantMessage[]>([]);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <WritingAssistant
        name="Quill"
        tagline="Your writing companion."
        greeting="What should we write?"
        suggestions={['Polish my email', 'Make it shorter', 'Fix the tone', 'Draft a reply']}
        messages={messages}
        busy={busy}
        onSend={(text) => {
          setMessages((items) => [...items, { id: items.length, role: 'user', text }]);
          setBusy(true);
        }}
        onNewChat={() => {
          setMessages([]);
          setBusy(false);
        }}
      />
      {busy && (
        <button
          onClick={() => {
            setMessages((items) => [
              ...items,
              {
                id: items.length,
                role: 'assistant',
                text: 'Thanks for the update. Friday works for me.',
              },
            ]);
            setBusy(false);
          }}
        >
          Deliver example response
        </button>
      )}
    </>
  );
}
