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
