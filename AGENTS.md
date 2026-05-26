# chat-demo

## Stack

Vite + React 18 + TypeScript frontend, Convex backend.

## Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check then build (`tsc && vite build`) |
| `npm run preview` | Preview production build |
| `npx convex dev` | Start Convex dev server (regenerates `convex/_generated/`) |

No lint, test, or format scripts are configured.

## Convex structure

- **File-based routing**: `convex/rooms.ts` exports are accessible as `api.rooms.*`.
- **Generated code** lives in `convex/_generated/` — do not edit by hand.
- **Convex functions** in this project use `queryGeneric`/`mutationGeneric` from `convex/server` (not `query`/`mutation` from `_generated/server`). The generated `api` references still work.
- **Schema** in `convex/schema.ts` defines 4 tables: `users`, `rooms`, `messages`, `likes`.
- **Tables**: `users` (username, password — plaintext), `rooms` (name, createdBy), `messages` (roomId, userId, username, content), `likes` (messageId, userId).

## Auth

Custom password-based auth stored directly in Convex DB (plaintext passwords). **Not** using Convex auth providers or `ctx.auth`. Sessions are tracked via `sessionStorage` on the client.

## Frontend

- **Entry**: `src/main.tsx` → `ConvexProvider` wraps `App`.
- **API imports** from `src/` use `../convex/_generated/api` (relative path).
- **No routing library** — `App.tsx` uses state-based conditional rendering (LoginPage ↔ RoomsPage ↔ ChatPage).
- **UI language**: Chinese (zh-CN).

## Agent guidelines

- Always read `convex/_generated/ai/guidelines.md` first before editing Convex code.
- Install Convex agent skills: `npx convex ai-files install`.
- The `AGENTS.md` at repo root is the primary instruction file; `CLAUDE.md` is a legacy copy.
