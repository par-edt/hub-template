# Hub Template

A clean monorepo shell built on the edt-hub tech stack. Starting point for iterative development — nothing included until it is needed.

## Tech Stack
- React 18 + TypeScript + Vite + React Router
- Express 4 + TypeScript
- Tailwind CSS 3 (PAR branding)
- Manrope font
- npm workspaces + concurrently

## Architecture
Header + Sidebar + MainPanel shell. Add nav items to `Sidebar.tsx`, routes to `App.tsx`, and backend routes under `server/src/routes/`.

## Commands
```bash
npm run dev          # Start server + client
npm run typecheck    # Type-check both workspaces
npm run build        # Production build
```

**Ports:** server `3005` · client `5177`
