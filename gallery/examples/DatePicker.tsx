"use client";
import { DatePicker } from '@guynachshon/components/DatePicker';

export default function Example() {
  return (<DatePicker label="Due date" locale="en-US" defaultValue={new Date(2026, 11, 18)} />);
}
