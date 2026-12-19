# InvoiceCredit

An invoice and matching credit note with seller, buyer, grouped lines, tax and totals, where the user picks lines to credit and issues it.

- Group: Apps
- Import: `import { InvoiceCredit } from "@guynachshon/components/InvoiceCredit";`
- Copy the source: `npx github:GuyNachshon/components add InvoiceCredit`
- Source: `src/InvoiceCredit.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| seller | `InvoiceCreditParty` | `NO_PARTY` | Issuing party, shown as "From". |
| buyer | `InvoiceCreditParty` | `NO_PARTY` | Receiving party, shown as "To". |
| invoiceNo | `string` |  | Invoice number shown in the invoice and as the related invoice on the credit note. |
| creditNo | `string` |  | Credit note number. |
| invoiceDate | `string` |  |  |
| dueDate | `string` |  |  |
| period | `string` |  | Billing period label. |
| lines * | `InvoiceCreditLine[]` |  | Invoice line items. The credit note lets the user pick lines and partial amounts. |
| currency | `string` |  | Currency code (ISO 4217, e.g. "EUR") or a symbol such as "$". |
| onIssue | `(credited: Record<string, number>, total: number) => void` |  | Called when the user issues the credit note, with the credited amount per line id and the total. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable: `--${string}`]: string \| number}` |  |  |
| motion | `boolean` |  | Decorative animation and transitions. Set to false to turn them off. Defaults to true. |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
