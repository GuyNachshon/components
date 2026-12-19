import { MessageText, MessageActions } from '@guynachshon/components/MessageText';
export default function Example() {
  return (
    <div style={{ maxWidth: 440, fontSize: 14, lineHeight: 1.6 }}>
      <MessageText version={1}>
        <p>
          Here is your <strong>weekly summary</strong>.
        </p>
        <ul>
          <li>Three projects shipped</li>
          <li>Two reviews completed</li>
        </ul>
        <p>The remaining tasks are ready for your review.</p>
      </MessageText>
      <MessageActions
        actions={['copy']}
        text="Weekly summary: three projects shipped, two reviews completed."
      />
    </div>
  );
}
