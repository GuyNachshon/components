import { VoiceOrb } from '@guynachshon/components/VoiceOrb';
import type { VoiceOrbState } from '@guynachshon/components/VoiceOrb';
const state: VoiceOrbState = 'listening';
const level = 0.6;
export default function VoiceOrbExample() {
  return (
    <VoiceOrb state={state} level={level} size={180} label={{ listening: 'Listening to you' }} />
  );
}
