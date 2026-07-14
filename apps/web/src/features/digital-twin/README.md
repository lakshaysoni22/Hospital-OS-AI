# Digital Twin Frontend Architecture

The Digital Twin is intentionally split into its own feature architecture because it is the core product surface.

This folder is a placeholder only. It contains no screens, no components, and no business logic.

Future responsibilities:

- `scene/`: rendering adapters for the interactive twin visualization.
- `components/`: render-only UI fragments.
- `queries/`: TanStack Query wrappers over `@hospitalos/sdk`.
- `state/`: local UI state only, such as selected floor or drawer visibility.
- `adapters/`: presentation mappers from backend contracts to view models.
- `types/`: UI-only types that do not duplicate backend business rules.

Rules:

- Risk, status, recommendations, predictions, allocation, and prioritization come from backend contracts.
- React renders state; it does not decide operational meaning.
- Shared domain language must live in `packages/types`, `packages/contracts`, or backend services.

