'use client';
import { TextField } from '@guynachshon/components/TextField';
import { FormField } from '@guynachshon/components/FormField';

export default function Example() {
  return (
    <FormField label="Project name" hint="Keep it short.">
      {({ labelId, ...props }) => (
        <TextField {...props} aria-labelledby={labelId} placeholder="Field notes" />
      )}
    </FormField>
  );
}
