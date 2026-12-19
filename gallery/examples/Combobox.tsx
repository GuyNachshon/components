import { useState } from 'react';
import { Combobox } from '@guynachshon/components/Combobox';
export default function Example() {
  const [value, setValue] = useState<string[]>(['design']);
  return (
    <>
      <Combobox
        label="Teams"
        options={[
          { value: 'design', label: 'Design', color: '#a651f0' },
          { value: 'engineering', label: 'Engineering', color: '#0190fe' },
          { value: 'research', label: 'Research', color: '#13b3a0' },
        ]}
        value={value}
        onChange={setValue}
        creatable
        onCreate={(label) => ({ value: label.toLowerCase(), label })}
      />
      <output aria-label="Selected teams">{value.join(',')}</output>
    </>
  );
}
