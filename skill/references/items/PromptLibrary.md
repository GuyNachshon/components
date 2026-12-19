# PromptLibrary

A list of prompt templates with variable fields to fill in, a live interpolated preview, and copy and use buttons.

- Group: AI & models
- Import: `import { PromptLibrary } from "@guynachshon/components/PromptLibrary";`
- Copy the source: `npx github:GuyNachshon/components add PromptLibrary`
- Source: `src/PromptLibrary.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| templates * | `PromptTemplate[]` |  |  |
| value | `string` |  |  |
| defaultValue | `string` |  |  |
| onSelect | `(id:string)=>void` |  |  |
| onUse * | `(text:string,template:PromptTemplate,values:Record<string,string>)=>void` |  |  |
| onCopy | `(text:string)=>void\|Promise<void>` |  |  |
| onCopyError | `(error:unknown)=>void` |  |  |
| title | `string` |  |  |
| useLabel | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { PromptLibrary } from '@guynachshon/components/PromptLibrary';
export default function Example() {
  const [text, setText] = useState('');
  return (
    <>
      <PromptLibrary
        templates={[
          {
            id: 'summary',
            title: 'Project summary',
            category: 'Writing',
            body: 'Summarize {project} for {audience}.',
            variables: {
              project: { description: 'Project name' },
              audience: { default: 'the team' },
            },
          },
          {
            id: 'review',
            title: 'Review a draft',
            category: 'Review',
            body: 'Review {draft} for clarity.',
          },
        ]}
        onUse={setText}
        onCopy={async () => {
          throw new Error('Example clipboard is unavailable');
        }}
      />
      <output aria-label="Submitted prompt">{text}</output>
    </>
  );
}
```
