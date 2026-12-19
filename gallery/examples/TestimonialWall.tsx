import { TestimonialWall } from '@guynachshon/components/TestimonialWall';
export default function Example() {
  return (
    <TestimonialWall
      columns={3}
      items={[
        {
          name: 'Alex',
          quote: 'Small details that make everyday work feel considered.',
          role: 'Designer',
          rating: 5,
        },
        {
          name: 'Sam',
          quote: 'The components fit together without getting in the way of our own product.',
          role: 'Engineer',
          rating: 5,
        },
        {
          name: 'Jordan',
          quote: 'A clear starting point, with room to make it ours.',
          role: 'Product lead',
          rating: 4,
        },
        {
          name: 'Riley',
          quote: 'I appreciate being able to change the content and keep the interactions intact.',
          role: 'Developer',
          rating: 5,
        },
        {
          name: 'Taylor',
          quote: 'The motion makes the interface feel responsive without competing with the task.',
          role: 'Design engineer',
          rating: 5,
        },
        {
          name: 'Morgan',
          quote: 'From a useful first draft to something we can maintain.',
          role: 'Founder',
          rating: 4,
        },
      ]}
    />
  );
}
