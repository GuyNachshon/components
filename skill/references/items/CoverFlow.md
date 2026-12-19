# CoverFlow

A 3D row of covers where the front one faces you and others angle away with reflections; drag, scroll, use arrows, or click.

- Group: Effects
- Import: `import { CoverFlow } from "@guynachshon/components/CoverFlow";`
- Copy the source: `npx github:GuyNachshon/components add CoverFlow`
- Source: `src/CoverFlow.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `CoverFlowItem[]` |  |  |
| index | `number` |  | Controlled front cover |
| defaultIndex | `number` |  | Starting cover when uncontrolled – defaults to the middle one |
| onIndexChange | `(index: number) => void` |  |  |
| onSelect | `(item: CoverFlowItem, index: number) => void` |  | Clicking (or pressing Enter on) the cover in front |
| itemWidth | `number` | `280` | Cover size in px – scales down on narrow containers |
| itemHeight | `number` | `280` |  |
| angle | `number` | `50` | How far the side covers turn away, in degrees |
| reflection | `boolean` | `true` | Mirror the covers on the floor |
| caption | `boolean` | `true` | Title and subtitle of the front cover |
| renderCaption | `(item: CoverFlowItem, index: number) => ReactNode` |  | Replaces the default caption (title and subtitle) |
| controls | `boolean` | `true` | Previous / next buttons next to the caption |
| ticks | `boolean` | `true` | A row of small position ticks under the caption |
| sound | `boolean` | `false` | A soft click each time a new cover reaches the front |
| aria-label | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { CoverFlow } from '@guynachshon/components/CoverFlow';
export default function Example() {
  const books = [
    { title: 'Field notes', subtitle: 'OBSERVATIONS / 001', color: '#6d83ac' },
    { title: 'Collected works', subtitle: 'STUDIES / 002', color: '#cc9b75' },
    { title: 'New perspectives', subtitle: 'EXPLORATIONS / 003', color: '#839b8e' },
  ];
  return (
    <CoverFlow
      items={books.map((book, i) => ({
        id: i,
        title: book.title,
        cover: (
          <div
            style={{
              height: '100%',
              boxSizing: 'border-box',
              position: 'relative',
              overflow: 'hidden',
              padding: 22,
              background: book.color,
              color: '#fff',
              boxShadow: 'inset 7px 0 10px #00000014',
            }}
          >
            <span style={{ fontSize: 8, letterSpacing: 2 }}>{book.subtitle}</span>
            <strong
              style={{
                display: 'block',
                fontSize: 25,
                lineHeight: 1.1,
                fontWeight: 400,
                marginTop: 22,
              }}
            >
              {book.title}
            </strong>
            <svg
              viewBox="0 0 100 100"
              style={{ position: 'absolute', width: 150, bottom: -35, right: -25, opacity: 0.35 }}
            >
              <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="15" />
              <circle cx="50" cy="50" r="20" fill="white" />
            </svg>
          </div>
        ),
      }))}
      itemWidth={160}
      itemHeight={210}
    />
  );
}
```
