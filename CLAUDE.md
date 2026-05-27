# Hub Template

A clean monorepo shell built on the edt-hub tech stack. Designed as a starting point — features are added iteratively, with nothing included until it is needed.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + React Router
- **Backend**: Express 4 + TypeScript (tsx for dev)
- **Styling**: Tailwind CSS 3
- **Font**: Manrope (via Google Fonts)
- **Monorepo**: npm workspaces with concurrently

## Architecture
- **Shell pattern**: Header + Sidebar + MainPanel. Shell code lives in `components/`.
- **Sidebar nav**: Add entries to the `navItems` array in `Sidebar.tsx` and a matching `<Route>` in `App.tsx`.
- **Server**: Express on port 3005 — add routes under `server/src/routes/` and mount in `server/src/index.ts`.

## Design System
PAR Technology branding — identical to edt-hub:
- Purple: `#6864d1` (primary)
- Orange: `#ff5719` (accent)
- Navy: `#303451` (dark backgrounds, headings)
- Text: `#212438`
- Light Purple: `#e1e0f7` (subtle backgrounds)
- Light Blue: `#8c9fff` (gradients)

All colours are available as Tailwind utilities: `par-purple`, `par-orange`, `par-navy`, `par-text`, `par-light-purple`, `par-light-blue`.

## Rules

### README Sync
When updating CLAUDE.md sections that are reflected in README.md (tech stack, architecture, commands), update README.md to match. README.md is the public-facing summary; CLAUDE.md is the full internal reference.

## Commands
- `npm run dev` — Start both server + client
- `npm run dev -w server` — Server only (port 3005)
- `npm run dev -w client` — Client only (port 5177)
- `npm run build` — Production build
- `npm run typecheck` — Type-check both workspaces
