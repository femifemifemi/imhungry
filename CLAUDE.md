# Hunger App: context for coding agents

Spec (source of truth): https://claude.ai/artifact/MFvjWdxURxz2VZ4yK5gvcg
Anything not in the spec's "In v1" scope is out. Ask before adding features.

## Stack
Next.js (App Router) + TypeScript + plain CSS. Vitest for tests. Postgres arrives in Milestone 2.

## Conventions
- Business rules live in `lib/` as pure functions with tests. Components stay thin.
- Types mirror the spec's data model (`lib/types.ts`). Change the spec first, then the types.
- The cuisines list lives only in `lib/cuisines.ts`.
- Every status change is one transition in the spec's state machine. The server must
  check role AND current status, and return 403 / 409 as the spec says.
- Her API responses never include queued/rejected options or the surprise pick.

## Commands
- `npm run dev`: local dev server
- `npm test`: unit tests
- `npm run build`: production build (run before calling a milestone done)
