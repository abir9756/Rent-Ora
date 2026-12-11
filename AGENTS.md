<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Rentora

Next.js 16 App Router starter (repo root, no `src/`) with Better Auth + MongoDB and shadcn/ui. Only `/` and the Better Auth catch-all route exist so far.

## Commands

- Install with `npm install`; `package-lock.json` is the lockfile.
- `npm run dev` — dev server.
- `npm run lint` — ESLint flat config; no file arguments.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run build` — production build.
- `npm run format` — Prettier, but only writes `**/*.{ts,tsx}`. The `.js` auth files are not covered; run `npx prettier --write <file>` on them explicitly.
- No test runner or CI is configured. Don't assume `npm test` exists.

## Auth

- Server config: `lib/auth.js` — `betterAuth` + `@better-auth/mongo-adapter`, hardcoded local MongoDB URI `mongodb://localhost:27017/database`, database `rentora`. Local MongoDB must be running for auth calls.
- Client: `lib/auth-client.js`.
- Route handler: `app/api/auth/[...all]/route.js` via `toNextJsHandler(auth)`.
- `.env` is gitignored and defines `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`. Never commit it.

## Conventions and gotchas

- `@/*` maps to the repo root (`tsconfig.json`), not to `src/`.
- shadcn is configured with the `base-nova` style and `@base-ui/react` primitives, not Radix. Add components with `npx shadcn@latest add <name>`; they go in `components/ui`.
- `cn` comes from the npm package `cn`; `lib/utils.ts` only re-exports it. Don't add `clsx`/`tailwind-merge` or rewrite that re-export.
- Auth modules are `.js`, and `tsc` includes only `ts`/`tsx`/`mts`; `npm run typecheck` does not check them.
- Prettier style: no semicolons, double quotes, LF, Tailwind class sorting via `prettier-plugin-tailwindcss` (`app/globals.css`).
- `CLAUDE.md` imports this file; keep repository guidance here.
