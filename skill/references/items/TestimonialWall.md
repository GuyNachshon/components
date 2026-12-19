# TestimonialWall

A landing page wall of quote cards with avatars and star ratings in endlessly scrolling columns that pause on hover.

- Group: Effects
- Import: `import { TestimonialWall } from "@guynachshon/components/TestimonialWall";`
- Copy the source: `npx github:GuyNachshon/components add TestimonialWall`
- Source: `src/TestimonialWall.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `Testimonial[]` |  |  |
| columns | `1 \| 2 \| 3` | `3` | Most columns on a wide container – narrower containers use fewer (2 below 740px, 1 below 480px) |
| speed | `number` | `28` | Pixels per second of the first column; the others run a little slower and faster |
| pauseOnHover | `boolean` | `true` | Ease a column to a stop while the pointer is over it or a card in it has keyboard focus |
| label | `string` | `"What customers say"` | Accessible name of the wall |
| className | `string` |  | Extra class on the wrapper – set the height with --ui-twc-height (600px by default) |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
