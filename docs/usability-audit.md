# Usability audit

Reviewed all 75 recovered modules against their props, defaults, event handlers, rendering behavior, and the component-library plan.

## Changes

- Replaced upstream theme identifiers with `--oz-*`; removed the upstream product mark and branding comments/labels from shipped code.
- Moved fictional email contacts, billing data, app prompts, default vendor datasets, and sample chat text out of library defaults. Relevant data is supplied through typed props and illustrated in gallery examples.
- Added configurable logo content to decorative scenes and custom tool logos to AgentTeam. Explicit empty datasets no longer silently restore sample data.
- EmailDraft, DecisionInbox, TipsPanel, SmartRecommendation, ReactionBar, and AlertDialog await real callbacks before committing success, expose errors, and support retry. Missing handlers disable actions.
- MessageActions reports clipboard failures and requires handlers for external actions. Speech state comes from the app; fake speech timers were removed. Pending regeneration prevents repeated requests.
- CommentThread preserves drafts on failure, accepts server updates, and supplies stable message IDs for persistence/deduplication. ProgressTracker synchronizes meaningful incoming completion changes rather than array identity.
- Added missing style hooks and Next.js-preserving package output. Source types are explicitly re-exported as types for isolated transpilers.
- Added an npx CLI that copies source plus its license, validates names/destinations, and refuses overwrites.

## Scope and remaining limits

This review does not certify every interaction or every browser. Automated checks cover server rendering of all examples, browser mounting of all 75 modules, representative inputs/keyboard behavior, mobile layout, and targeted failure/update regressions. The decorative scenes are illustrations with configurable content; they do not perform data synchronization, send messages, or create meetings. Geometry, animation timing, ordinary English control labels, and geographic shape data remain defaults. A full localization system and exhaustive accessibility audit were not part of this change.

The 11 compiled-only candidates listed in inventory.md have no editable source in the supplied downloads and are not shipped. Production integration callbacks and backend persistence remain the consuming app's responsibility.
