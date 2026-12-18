# Component library plan

## Agreed scope

- Deliver an installable package shared across consuming apps, with versioned updates.
- Preserve the components' existing appearance and animations in the first version.
- Standardize packaging and usage without redesigning the collection into a unified visual system.
- Support both Next.js and standard React apps.
- Target React 19 only for the first version.
- Include all recoverable components in the first release. Inventory the full collection and explicitly document components blocked by missing source or dependencies.
- Preserve default styling and support `className` and `style` overrides. Expose CSS variables for common customization where practical; Tailwind is optional for consuming apps.
- Defer a library-wide theme system.
- Include a searchable local component gallery with live examples and usage snippets for every included component.
- Distribute versioned releases through a private package registry.
- Use GitHub Packages as the private registry.
- Use `guynachshon/components` as the GitHub repository identity and `@guynachshon/components` as the package name.

## Implementation defaults

- Recover readable TypeScript/React source while retaining the original downloaded assets.
- Keep React external to the package and declare it as a peer dependency.
- Preserve client boundaries for interactive components. Verify server rendering and hydration in Next.js; document components that require browser-only rendering.
- Configure private publishing without committing credentials. Publishing an actual release is a separate action from preparing the package.

## Validation

- Account for every source candidate as included, duplicate, or blocked, with reasons for exclusions.
- Type-check and build the library and gallery.
- Pack the library and verify installation, imports, types, and styling in standard React and Next.js consumer fixtures.
- Check gallery coverage for every included component; exercise representative controls, keyboard interactions, and animations in a browser.
- Add focused checks for source recovery and packaging logic, and regression tests for behavior changed during recovery.

## Discovery items

- Verify source completeness, dependencies, and duplicate component names.
- Verify repository access and private registry configuration before release.
- Inspect available source licensing and attribution requirements before redistribution.

## Additional requested scope

- Audit all included modules for app-specific hardcoding and misleading simulated operations.
- Remove upstream branding from maintained code and retain required copyright/permission notices separately.
- Add an npx command that copies selected editable components into consuming apps, alongside the shared-package option.
