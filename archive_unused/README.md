# Archive — Unused / Dev-Only Files

Files moved here during the codebase optimization pass (2026-05-13).
Nothing here is imported by the application. Safe to delete permanently once confirmed.

| File | Reason |
|------|--------|
| `fetch_git.mjs` | One-off dev debug script. Runs a git command and prints output. Not imported anywhere, not part of the build. |
| `metadata.json` | Google AI Studio project metadata. Not referenced by any source file or build config. |
| `CLIENT_JOURNEY.md` | Product planning document. Zero references in source code. |
| `REFACTORING_STRATEGY.md` | Internal dev notes. Zero references in source code. |
| `USER_JOURNEY_ANALYTICS.md` | Analytics planning doc. Zero references in source code. |
| `components.tsx` (from `src/features/threadline/`) | Barrel re-export file. Grep confirms zero import sites across the entire codebase. The individual sub-components it re-exports are imported directly by their consumers. |
