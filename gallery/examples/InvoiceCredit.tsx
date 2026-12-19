import { InvoiceCredit, type InvoiceCreditLine } from '@guynachshon/components/InvoiceCredit';

const lines: InvoiceCreditLine[] = [
  { id: 'seats', name: 'Seats', qty: 5, rate: 40, tax: 0.2 },
  { id: 'support', name: 'Support plan', qty: 1, rate: 300, tax: 0.2, group: 'Services' },
];

export default function InvoiceCreditExample() {
  return (
    <InvoiceCredit
      seller={{ name: 'Acme Ltd', lines: ['1 Example Road', 'London'] }}
      buyer={{ name: 'Globex', lines: ['2 Sample Street', 'Leeds'] }}
      invoiceNo="INV-1001"
      creditNo="CN-0001"
      invoiceDate="1 Dec 2026"
      dueDate="31 Dec 2026"
      period="Dec 2026"
      lines={lines}
      currency="GBP"
      onIssue={(credited, total) => console.log(credited, total)}
    />
  );
}
