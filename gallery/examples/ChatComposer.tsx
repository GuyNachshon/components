import { ChatComposer } from '@guynachshon/components/ChatComposer';
export default function ChatComposerExample() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ChatComposer
        placeholder="Start by typing..."
        folders={['Q3 Campaign', 'Research']}
        onSend={(message) => console.log(message)}
      />
    </div>
  );
}
