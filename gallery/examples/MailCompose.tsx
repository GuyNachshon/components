import { useState } from 'react';
import { MailCompose } from '@guynachshon/components/MailCompose';
const recipient = { id: 'alex', name: 'Alex Rivera', email: 'alex@example.com' };
export default function Example() {
  const [event, setEvent] = useState('Edit the draft before sending.');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <MailCompose
        subject="Project update"
        to={[recipient]}
        contacts={[recipient, { id: 'sam', name: 'Sam Lee', email: 'sam@example.com' }]}
        lines={[['Hi Alex,'], ['The draft is ready for your review.'], ['Thanks!']]}
        agent={{ id: 'assistant', name: 'Assistant' }}
        onRecipientsChange={(people) => setEvent(`${people.length} recipients`)}
        onSend={(mail) =>
          setEvent(
            `Sent ${mail.subject} to ${mail.to.length} recipients with ${mail.files.length} attachments`,
          )
        }
        onDiscard={() => setEvent('Draft discarded')}
        onPrompt={(prompt) => setEvent(`Draft request: ${prompt}`)}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
