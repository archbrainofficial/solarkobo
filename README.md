# SolarKobo

SolarKobo is a React 19 website built with Vite and TanStack Start. It uses server-side rendering, file-based routes, and Vercel Functions through Nitro. The enquiry form stores submissions in Supabase; the website's core brand images are served from `public/images/solarkobo`.

## Local development

1. Install Node.js 22.22 or newer and install dependencies:

   ```bash
   npm ci
   ```

2. Create `.env.local` from `.env.example` and set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. These variables are used only by the server.
3. Apply [`supabase/migrations/20261211000000_create_enquiries.sql`](./supabase/migrations/20261211000000_create_enquiries.sql) in the Supabase SQL Editor.
4. Start the site:

   ```bash
   npm run dev
   ```

The public pages and estimator work without a database. The enquiry form needs the Supabase project and table configured above.

## Vercel deployment

1. Import the GitHub repository into Vercel. Use the repository root as the project root and `npm run build` as the build command; Nitro configures the TanStack Start server for Vercel.
2. In **Project Settings → Environment Variables**, add:
   - `SUPABASE_URL` — the project URL from Supabase.
   - `SUPABASE_SERVICE_ROLE_KEY` — the server-only service role key from Supabase.
3. Apply the SQL migration to the same Supabase project and redeploy.

Do not add `VITE_` to either variable, and never expose the service role key in client code. An anon key is not needed: the browser does not connect to Supabase, and the database grants no public access to enquiries.

## Validation

```bash
npm run lint
npm run build
```

The server validates every enquiry, limits each client address to five submissions per hour, and inserts records with a server-controlled `new` status and database-generated ID and timestamps. The database migration enables row-level security and grants no anonymous or authenticated access to private enquiry records.
