# IntegrationSettings

A settings form for one integration with an enable toggle, generated key, time zone choice, and site field, saved only after the callback succeeds.

- Group: Apps
- Import: `import { IntegrationSettings } from "@guynachshon/components/IntegrationSettings";`
- Copy the source: `npx github:GuyNachshon/components add IntegrationSettings`
- Source: `src/IntegrationSettings.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  |  |
| logo | `ReactNode` |  |  |
| count | `number` |  |  |
| meta | `string` |  |  |
| defaultValues | `Partial<IntegrationSettingsValues>` |  |  |
| values | `Partial<IntegrationSettingsValues>` |  |  |
| siteHint | `string` |  |  |
| timeZones * | `readonly string[]` |  |  |
| onGenerateKey | `()=>Promise<string>` |  |  |
| onSave | `(values:IntegrationSettingsValues)=>void\|Promise<void>` |  |  |
| onToggle | `(enabled:boolean)=>void\|Promise<void>` |  |  |
| onError | `(error:unknown)=>void` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
