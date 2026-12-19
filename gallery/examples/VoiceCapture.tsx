import { VoiceCapture } from '@guynachshon/components/VoiceCapture';

const levels = [0.2, 0.5, 0.3, 0.9, 0.4, 0.7, 0.2, 0.6, 0.8, 0.3, 0.5, 0.2];

export default function VoiceCaptureExample() {
  return <VoiceCapture elapsed={42} levels={levels} />;
}
