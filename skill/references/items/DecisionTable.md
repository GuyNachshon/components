# DecisionTable

A rules table with input and output columns and a hit policy that evaluates a request, highlights matching rules, and shows the resulting decision.

- Group: Oversight
- Import: `import { DecisionTable } from "@guynachshon/components/DecisionTable";`
- Copy the source: `npx github:GuyNachshon/components add DecisionTable`
- Source: `src/DecisionTable.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  |  |
| inputs * | `DecisionColumn[]` |  |  |
| outputs * | `DecisionColumn[]` |  |  |
| rules * | `DecisionRule[]` |  |  |
| hitPolicy | `'U'\|'F'\|'P'\|'A'\|'C'` |  |  |
| request | `{id:string;name?:string;photo?:string;values:Record<string,string\|number\|boolean\|null>}` |  |  |
| agent | `{id:string;name:string;photo?:string;logo?:ReactNode}` |  |  |
| version | `string` |  |  |
| history | `{id:string;name?:string;photo?:string;values:Record<string,string\|number\|boolean\|null>}[]` |  |  |
| onPick | `(requestId:string)=>void` |  |  |
| onDecide | `(ruleIds:string[])=>void` |  |  |
| pace | `number` |  |  |
| rows | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { DecisionTable } from '@guynachshon/components/DecisionTable';
export default function Example() {
  const [amount, setAmount] = useState(25),
    [match, setMatch] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <DecisionTable
        name="Review routing"
        inputs={[{ id: 'amount', label: 'Amount', type: 'number' }]}
        outputs={[{ id: 'route', label: 'Route' }]}
        rules={[
          { id: 'small', when: { amount: '<= 50' }, then: { route: 'Automatic' } },
          { id: 'large', when: { amount: '> 50' }, then: { route: 'Review' } },
        ]}
        request={{ id: 'request', name: 'Order', values: { amount } }}
        onDecide={(ids) => setMatch(ids.join(','))}
      />
      <button onClick={() => setAmount((n) => (n === 25 ? 100 : 25))}>Change request</button>
      <output>{match}</output>
    </div>
  );
}
```
