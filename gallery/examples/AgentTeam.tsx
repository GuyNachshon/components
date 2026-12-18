"use client";
import { AgentTeam } from '@guynachshon/components/AgentTeam';

export default function Example() {
  const portrait = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2080%2080%22%3E%3Crect%20width%3D%2280%22%20height%3D%2280%22%20fill%3D%22%23d2dfd5%22%2F%3E%3Ccircle%20cx%3D%2240%22%20cy%3D%2230%22%20r%3D%2215%22%20fill%3D%22%234c6b5b%22%2F%3E%3Cpath%20d%3D%22M10%2080a30%2030%200%200%201%2060%200%22%20fill%3D%22%234c6b5b%22%2F%3E%3C%2Fsvg%3E';
  return (<AgentTeam prompt="Prepare the weekly project summary" members={[{role: 'Researcher', avatar: portrait}, {role: 'Writer', avatar: portrait}, {role: 'Reviewer', avatar: portrait}]} />);
}
