<!--
  Sync Impact Report
  ==================
  Version change: N/A → 1.0.0
  Modified principles: N/A (initial creation)
  Added sections:
    - Core Principles (4 principles)
    - Technology Standards
    - Quality Gates & Review Process
    - Governance
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ compatible (Constitution Check section is generic)
    - .specify/templates/spec-template.md ✅ compatible (Requirements structure aligns)
    - .specify/templates/tasks-template.md ✅ compatible (Task phases accommodate principles)
  Follow-up TODOs: None
-->

# QA Live Healthcare Constitution

## Core Principles

### I. Code Quality

All code MUST be type-safe, well-structured, and maintainable.

- TypeScript strict mode MUST be enabled; no `any` types without explicit
  justification documented in-code via `// @ts-expect-reason: ...`
- Vue SFCs MUST use `<script setup>` composition API style consistently
- Shared logic MUST be extracted into composables or utility modules;
  components MUST NOT contain business logic beyond UI orchestration
- All components MUST follow a consistent naming convention:
  PascalCase for files and component registrations, kebab-case in templates
- Dead code, unused imports, and commented-out code blocks MUST NOT be
  committed to the main branch
- Linting and formatting rules MUST pass before any merge; violations
  block integration

**Rationale**: Healthcare applications demand reliability. Type safety and
consistent structure reduce runtime errors and make the codebase
predictable for team collaboration and future maintenance.

### II. Testing Standards

All features MUST be verified through automated testing before delivery.

- Every new feature or bug fix MUST include corresponding tests;
  untested code MUST NOT be merged
- Test layers and their minimum coverage expectations:
  - **Unit tests**: Composables, utilities, and pure functions — 80%+
    branch coverage
  - **Component tests**: Vue components with user-interaction scenarios —
    all prop variants and emitted events covered
  - **Integration tests**: Cross-component flows (e.g., form submission →
    API call → state update) — critical user journeys covered
- Tests MUST be independent and idempotent; no test MAY depend on the
  execution order or side effects of another test
- Mocking MUST be limited to external dependencies (API calls, third-party
  libraries); internal modules MUST NOT be mocked in integration tests
- Test files MUST be co-located with source files using the convention
  `ComponentName.spec.ts` or `moduleName.test.ts`

**Rationale**: Healthcare data integrity and user safety require confidence
that every change preserves existing behavior. Automated tests are the
primary safety net against regressions.

### III. User Experience Consistency

The application MUST present a unified, accessible, and predictable
experience across all views and interactions.

- Ant Design Vue MUST be the sole UI component library; no alternative
  component libraries MAY be introduced without constitution amendment
- All pages MUST conform to the same layout grid, spacing scale (4px
  base), and typographic hierarchy defined in the project's design tokens
- Interactive feedback MUST follow a consistent pattern: loading states
  for async operations, success/error toasts for mutations, confirmation
  dialogs for destructive actions
- Accessibility (a11y) is non-negotiable: all interactive elements MUST
  be keyboard-navigable, ARIA labels MUST be present for screen readers,
  and color contrast MUST meet WCAG 2.1 AA (minimum 4.5:1 ratio)
- Internationalization (i18n) MUST be supported from the start; all
  user-facing strings MUST be externalized into locale files, no
  hard-coded text in components or templates
- Responsive design MUST be verified at breakpoints: 375px (mobile),
  768px (tablet), 1024px (desktop), 1440px (wide)

**Rationale**: Healthcare users operate under stress. Consistent, accessible,
and localized interfaces reduce cognitive load and minimize the risk of
user error in critical workflows.

### IV. Performance Requirements

The application MUST remain fast and responsive under real-world
conditions.

- Initial page load (LCP) MUST be under 2.5 seconds on a 4G connection
- Time to Interactive (TTI) MUST be under 3.5 seconds on a 4G connection
- Route navigation MUST complete within 200ms; lazy-loading is MANDATORY
  for non-critical route components
- Bundle size MUST stay under 300KB gzipped for the initial chunk;
  code-splitting MUST be applied per route
- API response handling MUST implement debounce (300ms) for search inputs
  and abort controllers for cancellable requests
- Images and static assets MUST be optimized (WebP preferred, lazy-loaded
  below the fold)
- Runtime performance: no synchronous blocking operations exceeding 50ms
  on the main thread; heavy computations MUST be offloaded to Web Workers
  where applicable
- Performance budgets MUST be enforced in CI; regressions block merge

**Rationale**: Healthcare professionals work in time-sensitive environments.
Slow or unresponsive interfaces can delay critical decisions and erode
trust in the system.

## Technology Standards

- **Framework**: Vue 3 with Composition API (`<script setup>`)
- **Language**: TypeScript (strict mode enabled)
- **Build Tool**: Vite 5+
- **UI Library**: Ant Design Vue 4.x — no other component libraries
  without amendment
- **Routing**: Vue Router 4.x with lazy-loaded routes
- **State Management**: Pinia (or Vue reactive store as established in
  project)
- **Date Handling**: Day.js only; no moment.js
- **Styling**: Scoped styles in SFCs; global tokens in `src/style.css`
- **Testing**: Vitest + Vue Test Utils + happy-dom
- **Linting**: ESLint + Prettier with shared config

## Quality Gates & Review Process

### Pre-Merge Gates

Every pull request MUST pass all gates before merging:

1. **Type Check**: `vue-tsc --noEmit` passes with zero errors
2. **Lint**: ESLint reports zero errors (warnings allowed only with
   documented justification)
3. **Tests**: All tests pass; no skipped tests without a linked issue
4. **Build**: `vite build` succeeds without errors
5. **Bundle Size**: Initial chunk within budget (≤300KB gzipped)
6. **Constitution Compliance**: Reviewer confirms changes align with
  all four core principles

### Code Review Requirements

- At least one approving review required before merge
- Reviewer MUST verify: type safety, test coverage, UX consistency,
  and performance implications
- Changes affecting shared components, routing, or state management
  REQUIRE two approving reviews

### Amendment Procedure

1. Propose amendment as a pull request to `constitution.md`
2. Document: rationale, impact on existing code, migration plan
3. Team review and approval (unanimous for principle changes,
   majority for section changes)
4. Update version per semantic versioning rules
5. Propagate changes to all affected templates and documentation

## Governance

This constitution is the authoritative source for development standards
in the QA Live Healthcare project. In cases of conflict between this
document and other practices or preferences, this constitution takes
precedence.

- All PRs and code reviews MUST verify compliance with these principles
- Complexity beyond what is justified by the principles MUST be
  documented and reviewed
- Use `CODEBUDDY.md` for runtime development guidance and context
- Amendments follow the procedure defined in Quality Gates & Review
  Process > Amendment Procedure

**Version**: 1.0.0 | **Ratified**: 2026-05-20 | **Last Amended**: 2026-05-20
