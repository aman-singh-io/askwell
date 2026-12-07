# Askwell

An AI support chat widget for any website. Monorepo managed with pnpm workspaces.

- `apps/web` — Next.js app (landing, dashboard, `/embed`, `/api`)
- `apps/widget` — vanilla TS loader, bundled to `apps/widget/dist/widget.js`
- `packages/shared` — shared contract (types, `APP_NAME`, limits)
- `packages/db` — generated Supabase types
- `supabase/migrations` — SQL migrations

Docs live in `docs/` (`project.md` is the source of truth, `plan.md` the build order).

## Run locally

1. Use Node from `.nvmrc` and pnpm from the `packageManager` field (`corepack enable`).
2. `pnpm install`
3. Copy `.env.example` to `.env` and fill in the values.
4. `pnpm dev`

## Commands

| Command | Does |
|---|---|
| `pnpm dev` | Run the app locally |
| `pnpm typecheck` | Typecheck every workspace |
| `pnpm lint` | Lint the repo |
| `pnpm test` | Run all tests (Vitest) |
| `pnpm build` | Build every workspace |

## Deploy

- Vercel project with root directory `apps/web`.
- Every PR gets a preview deployment.
- Production is built from `main`, but automatic promotion is off. Only the product owner promotes a build.
- Previews are protected. Agents send the header `x-vercel-protection-bypass: $VERCEL_AUTOMATION_BYPASS_SECRET` (plus `x-vercel-set-bypass-cookie: true` on the first browser request).
