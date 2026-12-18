"use client";
import { useState, useRef } from 'react';
import { Popover } from '@guynachshon/components/Popover';

export default function Example() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  return (<div><button ref={anchor} onClick={() => setOpen(!open)}>Open popover</button><Popover anchor={anchor} open={open} onClose={() => setOpen(false)} title="Quick note">Changes are saved automatically.</Popover></div>);
}
