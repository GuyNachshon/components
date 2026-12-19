import {
  InspectAgentCard,
  type InspectAgentCardAgent,
} from '@guynachshon/components/InspectAgentCard';

const main: InspectAgentCardAgent = {
  name: 'Coder',
  model: 'Sonnet 5.5',
  task: 'Build the page and wire up checkout',
  status: 'running',
  cost: '$0.42',
  time: '48s',
};

const above: InspectAgentCardAgent = {
  name: 'Researcher',
  model: 'Sonnet 5.5',
  task: 'Compare the pricing of five competitors',
  status: 'done',
  cost: '$0.18',
  time: '55s',
};

export default function InspectAgentCardExample() {
  return <InspectAgentCard agent={main} above={above} />;
}
