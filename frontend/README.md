# FarmLedger frontend

React + TypeScript + Vite + Tailwind CSS single-page app for the Farmers
Credit Profile platform.

## Development

```bash
npm install
npm run dev
```

The dev server proxies `/api/*` requests to `http://localhost:8000` (see
`vite.config.ts`), so run the FastAPI backend in `../backend` alongside it.

## Build

```bash
npm run build
```

Outputs a static site to `dist/`, deployable to any static host (Vercel,
Netlify, GitHub Pages, S3, etc.). Set `VITE_API_URL` at build time if the
API is hosted at a different origin than `/api`.
