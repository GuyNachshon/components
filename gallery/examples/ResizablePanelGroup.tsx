'use client';
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from '@guynachshon/components/ResizablePanelGroup';

export default function Example() {
  return (
    <ResizablePanelGroup style={{ height: 200 }}>
      <ResizablePanel id="left">
        <p>Drag the divider</p>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel id="right">
        <p>Or focus it and use arrow keys</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
