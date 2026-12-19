import { GlowKeyboard } from '@guynachshon/components/GlowKeyboard';

export default function GlowKeyboardExample() {
  return (
    <GlowKeyboard placeholder="Ask about your project" onSubmit={(value) => console.log(value)} />
  );
}
