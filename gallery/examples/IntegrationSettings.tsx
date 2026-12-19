import { useState } from 'react';
import { IntegrationSettings } from '@guynachshon/components/IntegrationSettings';
export default function Example() {
  const [message, setMessage] = useState('Settings are saved in this preview only.');
  return (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <IntegrationSettings
        name="Project workspace"
        meta="Local preview configuration"
        timeZones={['UTC', 'Europe/Berlin', 'Asia/Jerusalem', 'America/New_York']}
        defaultValues={{ siteUrl: 'example.com', timeZone: 'UTC' }}
        onSave={(values) => setMessage(`Saved ${values.siteUrl} · ${values.timeZone}`)}
        onToggle={(enabled) => setMessage(enabled ? 'Sync enabled' : 'Sync paused')}
        onError={(error) => setMessage(String(error))}
      />
      <output aria-live="polite">{message}</output>
    </div>
  );
}
