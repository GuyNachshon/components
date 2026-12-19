# Agent component design notes

This batch adds six practical interaction components, not an agent runtime. They extend the library's white surfaces, hairline separators, restrained status colors, compact type, and native disclosure controls. The rich appearance adds configurable decorative entrance/press motion, with reduced-motion support. No new runtime dependency is required.

## Research used

- Amershi et al., *Guidelines for Human-AI Interaction*, CHI 2019. [Paper](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf). The paper develops 18 guidelines and evaluates them with 49 design practitioners across 20 AI-infused products. Its guidance on setting expectations, correction, and user control informs the review and correction controls here. That evaluation supports the relevance of guidelines; it does not establish the effectiveness of these new components.
- Horvitz, *Principles of Mixed-Initiative User Interfaces*, CHI 1999. [Paper](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/chi99horvitz.pdf). The paper discusses combining automation with direct manipulation, resolving uncertainty through dialogue, and letting users invoke, terminate, and refine automated work. It motivates explicit handoffs, editable assumptions, and run controls. It concerns earlier assistance systems, so applying these ideas to current agents is a design interpretation.

These are targeted HCI references, not a systematic literature review or a psychology experiment. No human usability study was conducted for this implementation.

## Decisions

| Component | Interaction goal | Implemented boundary |
| --- | --- | --- |
| ApprovalRequest | Make the action and scope visible at the decision point | Consequences remain visible; acknowledgement is optional; callbacks include an immutable request identity. |
| AssumptionReview | Let people correct an agent's interpretation directly | Corrections remain editable after failure; the app supplies confirmed values. |
| AgentRunControls | Keep direct control available in the agent workflow | A sent request is distinct from a confirmed transition; unavailable actions are disabled. |
| AgentTransferRequest | Make a change of responsible party explicit | The destination and transferred context are inspectable before acceptance. |
| AgentHandoff | Original connected workflow board | Ordered agent cards and handoff queues; assignment and context restoration are controlled by the app. |
| AgentActivityLog | Original branching activity timeline | Events, parallel threads, merges, and approval decisions come from caller data. |

## Implementation constraints

The appearance helper centralizes configurable artwork and styling; the agent helper centralizes single-submit/retry behavior. Source installation copies the helper and rejects conflicting edits. Each component accepts `className` and `style`; the existing `--oz-*` variables customize appearance.

Parents must change identity when a proposal changes scope, and enforce authorization, idempotency, cancellation, and request validity on the server. Rendering an approval UI is not an authorization mechanism. A stale server request must be rejected there even if a newer request is already shown here.

Requests that resolve without a corresponding app-state update stay marked as submitted. Run controls wait for authoritative status changes. This deliberately avoids claiming that a resolved network request means an agent has paused or stopped.

Gallery examples use local state only and never invoke an actual model, publish content, or transfer data. English control labels are not yet fully localized. Native controls and disclosure elements support keyboard input; broader assistive-technology and cross-browser verification remains future work.

AgentHandoff supports Shift+Enter on a task card to pick it up, then Enter on a later agent to assign it; Escape cancels. Pointer cancellation never assigns. The earlier confirmation-card API moved to AgentTransferRequest. The original board matches handoffs to unique task titles and connects adjacent agents only.
