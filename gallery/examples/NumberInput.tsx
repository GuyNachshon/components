"use client";
import { NumberInput } from '@guynachshon/components/NumberInput';

export default function Example() {
  return (<NumberInput label="Team size" defaultValue={5} min={1} max={100} />);
}
