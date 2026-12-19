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
