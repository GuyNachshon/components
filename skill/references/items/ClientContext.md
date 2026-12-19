# ClientContext

A per-client workspace showing KPIs with sparklines, generated reports, and a notes feed with file attachments, plus sync, add client, and request report actions.

- Group: Apps
- Import: `import { ClientContext } from "@guynachshon/components/ClientContext";`
- Copy the source: `npx github:GuyNachshon/components add ClientContext`
- Source: `src/ClientContext.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| clients | `ClientContextClient[]` |  | Clients to show. Empty renders nothing. |
| me | `ClientContextPerson` |  | Person shown as author of new notes. |
| files | `ClientContextFile[]` |  | Files the user can attach to a new note. |
| syncStatus | `Record<string,string>` |  | Sync state per client id, e.g. `'syncing'` or a label such as `'3m ago'`. Undefined shows "Sync now". |
| onSync | `(clientId:string)=>void` |  | Called when the user presses Sync for a client. The caller updates `syncStatus`. |
| onGenerateReport | `(clientId:string,reportName:string)=>void` |  | Called when the user asks for a report. The caller generates it and updates `clients`. |
| onAddContext | `(clientId:string,text:string,files:ClientContextFile[])=>void` |  | Called when a note or files are added. |
| onCreateClient | `(name:string)=>void` |  | Called when the user creates a client. The caller adds it to `clients`. |
| motion | `boolean` |  | Set to false to turn off decorative animation. Default true. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ClientContext, type ClientContextClient } from '@guynachshon/components/ClientContext';

const clients: ClientContextClient[] = [
  {
    id: 'acme',
    name: 'Acme Co',
    meta: 'EUR · Fiscal year ends Dec 31',
    mark: { letter: 'A', bg: '#0190fe', fg: '#ffffff' },
    kpis: [
      {
        label: 'MRR',
        value: '€12.0k',
        previous: '€11.1k',
        delta: 8.1,
        points: [9, 10, 10, 11, 12],
        color: '#4fb0fe',
      },
    ],
    reports: [{ name: 'Monthly P&L', when: '1d ago', summary: 'Revenue up on the new routes.' }],
    context: [
      {
        id: 'n1',
        kind: 'note',
        author: { name: 'Pat' },
        when: 'today',
        text: 'Renewal talks start in November.',
      },
    ],
  },
];

export default function ClientContextExample() {
  return (
    <ClientContext
      clients={clients}
      me={{ name: 'Pat' }}
      files={[{ name: 'budget.pdf', type: 'pdf' }]}
      syncStatus={{ acme: 'just now' }}
    />
  );
}
```
