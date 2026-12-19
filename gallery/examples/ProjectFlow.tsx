import { ProjectFlow } from '@guynachshon/components/ProjectFlow';

export default function ProjectFlowExample() {
  return (
    <ProjectFlow label="Project flow example" theme="light" style={{ maxWidth: 900 }}>
      <div
        className="pf-abs"
        style={{ left: 240, top: 300, padding: 24, background: '#fff', borderRadius: 16 }}
      >
        <p className="pf-t-title">Plan the launch</p>
        <p className="pf-t-sub">Owner: your team</p>
      </div>
    </ProjectFlow>
  );
}
