"use client";
import { FormField } from '@guynachshon/components/FormField';

export default function Example() {
  return (<FormField label="Project name" hint="Keep it short.">{({labelId, ...props}) => <input {...props} aria-labelledby={labelId} placeholder="Field notes" />}</FormField>);
}
