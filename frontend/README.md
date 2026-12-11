# PortfolioGenie Frontend

React + Vite + TypeScript frontend scaffold for PortfolioGenie.

## Requirements
- Node.js 20.19+ or 22.12+
- Backend running at `http://localhost:5000`

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

Frontend: http://localhost:5173

## Scripts
- `npm run dev` — start Vite
- `npm run build` — TypeScript check and production build
- `npm run preview` — preview production build
- `npm run lint` — lint source files

## Structure
- `src/pages` — one independent TSX file per Figma screen/page
- `src/components` — reusable UI components
- `src/layouts` — route layouts
- `src/routes` — React Router configuration
- `src/api` — Axios client and API modules
- `src/hooks` — TanStack Query hooks
- `src/types` — shared TypeScript types
- `src/lib` — shared utilities
- `src/assets` — local assets

The page files are intentional implementation entry points. Antigravity should inspect the supplied Figma file and implement the actual designs rather than treating the starter placeholders as final UI.

## Backend integration
The API base URL is configured with `VITE_API_BASE_URL`. The Axios client is configured to send cookies using `withCredentials: true`. Do not put backend secrets or provider API keys in frontend environment variables.
