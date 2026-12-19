import { ModelPull } from '@guynachshon/components/ModelPull';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ModelPull
        model={{ name: 'Example model', detail: '7B parameters' }}
        layers={[
          { id: 'weights', label: 'weights', kind: 'weights', size: 4.1e9, done: 2.8e9 },
          { id: 'config', label: 'config', size: 2e4, done: 2e4, status: 'done' },
          { id: 'tokenizer', label: 'tokenizer', kind: 'tokenizer', size: 1.7e7, done: 0 },
        ]}
        phase="pulling"
        speed={42e6}
        eta={75}
      />
    </div>
  );
}
