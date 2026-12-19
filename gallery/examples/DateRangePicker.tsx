import { useState } from 'react';
import { DateRangePicker, type DateRange } from '@guynachshon/components/DateRangePicker';
export default function Example() {
  const [value, setValue] = useState<DateRange>({
    start: new Date(2026, 11, 1),
    end: new Date(2026, 11, 14),
  });
  const [result, setResult] = useState('Choose a reporting period');
  return (
    <div style={{ width: '100%', maxWidth: 780, minHeight: 540 }}>
      <DateRangePicker
        value={value}
        today={new Date(2026, 11, 19)}
        defaultOpen
        defaultCompare="off"
        onChange={(range, comparison, mode) => {
          setValue(range);
          setResult(`${range.start.getDate()}–${range.end.getDate()} December · ${mode}`);
        }}
      />
      <output aria-live="polite" style={{ display: 'block', marginTop: 500 }}>
        {result}
      </output>
    </div>
  );
}
