"use client";
import { TestimonialWall } from '@guynachshon/components/TestimonialWall';

export default function Example() {
  return (<TestimonialWall columns={1} items={[{name: 'Alex', quote: 'A thoughtful set of tools for everyday work.', role: 'Designer', rating: 5}, {name: 'Sam', quote: 'The details make the difference.', role: 'Engineer', rating: 5}]} />);
}
