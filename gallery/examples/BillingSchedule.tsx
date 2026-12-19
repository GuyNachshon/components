import { useState } from 'react';
import {
  BillingSchedule,
  type BillingScheduleValue,
} from '@guynachshon/components/BillingSchedule';
export default function Example() {
  const [value, setValue] = useState<BillingScheduleValue>({
    phase: 'Build-out phase',
    start: '2026-01-01',
    duration: 'milestone',
    lines: [
      {
        id: 'setup',
        kind: 'product',
        name: 'Set-up fee',
        repeat: 'once',
        price: 4999,
        timing: 'advance',
      },
    ],
  });
  return (
    <>
      <BillingSchedule
        value={value}
        onChange={setValue}
        catalog={[{ name: 'Platform licence', repeat: 'monthly', price: 1200 }]}
        discountPercent={10}
        minimumAmount={10000}
      />
      <output aria-label="Billing schedule state">{JSON.stringify(value)}</output>
    </>
  );
}
