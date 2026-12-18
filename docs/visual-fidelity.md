# Visual fidelity review

## Scope

All 86 exported gallery modules were included. The 75 recovered implementations were compared to their embedded editable source in the original `components/` assets. The eleven new modules were reviewed against the richer original illustrations, particularly AgentTeam, LeadSourcing, SideFolder, ModelOrbit, and LayerStack.

The 47 compiled-only assets remain excluded from the library, as recorded in the source inventory. This work does not claim to have reconstructed them.

## Findings and corrections

- All 75 recovered CSS baselines match the original source after normalizing the token prefix. `npm run audit:visual` makes that comparison reproducible. This is not a pixel-perfect visual claim.
- The gallery's green backdrop and broad element selectors interfered with presentation. The preview now uses a neutral backdrop, system/Inter font stack, and scoped gallery typography/code styling. Normal block layout preserves intrinsic component widths; the earlier centered grid caused a size-contained ToolCallCard to collapse.
- ModelOrbit's example supplied HTML spans where its SVG needed paths. It now uses valid SVG marks. Other illustration examples now use varied SVG tools, colored marks, distinct portraits, and fuller datasets instead of repeated letters or shapes. Overlay triggers and the form field now compose the library Button/TextField rather than unstyled browser controls; MessageText receives formatted React content rather than raw Markdown.
- New components previously relied on the same flat card shell. The eleven additions now support rich and minimal treatments. Rich artwork uses layered tiles/paper, connectors, fine icon strokes, subtle color, and depth. It is decorative and never fabricates activity.
- Rich/minimal, accent, motion, and artwork controls are available for the additions. Source-variable inspection and preview overrides are available for recovered modules. Copyable examples for the additions contain the selected props and no gallery-only context import.

## Configuration boundaries

The original modules preserve their visual base and APIs. Their native props, style hooks, CSS variables, and reduced-motion behavior remain the contract. The eleven additions expose the common `ComponentAppearance` options. Using `appearance="minimal"` removes rich illustration layers while keeping actions and state management. `illustration={false}` hides artwork independently; custom nodes replace it. Motion can be disabled and honors OS reduced motion.

No automatic backend progress, confidence, or success is inferred from animations. New movement uses composited transform/opacity properties (including translate/scale); static shadows and gradients supply depth. No per-frame React state was introduced. Device frame-rate measurements were not performed.

## Verification

- CSS provenance report: `docs/visual-audit.json`, one entry per module, including reference paths and supported variables.
- Existing behavioral regression suite plus appearance tests for configuration, SVG validity, original variable overrides, narrow layouts, and reduced motion.
- Full gallery screenshot capture can be repeated with `COMPONENT_SCREENSHOTS=/tmp/components-visual-audit npm run test:browser`. The existing all-example check writes a screenshot for each module.
- Screenshot capture samples a rendered state; it is not an animation-performance or exhaustive visual-state test. No claim of screenshot identity with the original website is made.
