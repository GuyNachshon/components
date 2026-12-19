'use client';
import { useState } from 'react';
import { EmailDraft } from '@guynachshon/components/EmailDraft';
const contacts = [{ name: 'Alex', email: 'alex@example.com' }];
const tones = [
  { id: 'brief', label: 'Brief', body: () => 'The project is ready for your review.' },
];
export default function Example() {
  const [sent, setSent] = useState('');
  return (
    <>
      <EmailDraft
        reference="Project update"
        contacts={contacts}
        tones={tones}
        onSend={async ({ to }) => {
          setSent(`Demo: prepared email for ${to.email}. No email was sent.`);
        }}
      />
      <p role="status">{sent}</p>
    </>
  );
}
