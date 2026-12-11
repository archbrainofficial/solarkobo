# Project instructions

SolarKobo is a React 19, JavaScript-only application built with Vite and TanStack Start. It uses file-based routes, server functions, and server-side rendering. Read `README.md` for local setup and Vercel deployment.

## Architecture

- `src/routes/__root.jsx` defines the HTML document and shared providers. There is no `index.html`.
- `src/routes/*.jsx` contains file-based routes. The route tree is generated; never edit or commit `src/routeTree.gen.ts`.
- `src/lib/server-fns.js` contains server functions used by the pages. A server function is a public endpoint; validate all caller-provided data on the server.
- `src/lib/*.server.js` contains server-only code. Secrets and privileged database keys must never be imported by browser code or exposed through `VITE_*` variables.
- The Vercel build uses `nitro/vite`, `tanstackStart()` and the React plugin in `vite.config.js`. Keep TanStack Start and Nitro enabled; do not convert the app to a plain Vite SPA.
- Keep original SolarKobo imagery and styling. Core brand images are stored in `public/images/solarkobo`; other existing media sources are maintained as-is.

## Data and security

- Public enquiry submissions are validated and saved by `createEnquiry` using the server-only Supabase service role key.
- The enquiry database has row-level security and no anonymous policies. Never expose enquiry records or the service role key to the browser.
- Do not accept client-supplied enquiry status, IDs, timestamps, or other privileged fields. Keep spam controls on the server and database.
- This public marketing site has no customer registration, login, MFA, or admin dashboard. Do not add authentication UI unless a secured internal feature is introduced.
- Surface backend failures explicitly without returning private database details or customer data.

## Code and verification

- Use JavaScript and JSX only; do not add TypeScript files or type annotations.
- Keep changes focused and follow existing formatting and component patterns.
- Run `npm run lint` and `npm run build` after code changes. Do not edit generated output.
