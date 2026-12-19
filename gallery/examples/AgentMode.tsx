import { AgentMode } from '@guynachshon/components/AgentMode';

export default function Example() {
  return (
    <div style={{ height: 420 }}>
      <AgentMode
        placeholder="Ask the team"
        agentPlaceholder="Hand this to a teammate"
        label="Reviewer"
        agent="reviewer"
      />
    </div>
  );
}
