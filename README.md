# HTML Reports

A secure business intelligence and reporting web app built with Next.js, TypeScript, and Tailwind CSS. It is intended to replace the current Data Studio reporting suite with a customizable internal workspace.

## Current status

- Username/password login with a signed, HTTP-only session cookie
- Protected application shell with responsive sidebar navigation
- Overview dashboard with KPI cards and sample charts
- Report catalog plus sample Sales and Marketing reports
- Data source planning page for the future BigQuery integration
- All report data is currently mocked for UI development

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` and configure the values below. A local `.env.local` is already gitignored.

```bash
AUTH_USERNAME=admin
AUTH_PASSWORD=change-me
AUTH_USER_ID=admin
AUTH_DISPLAY_NAME="Report Admin"
SESSION_SECRET=replace-with-a-long-random-secret
```

Generate a session secret with:

```bash
openssl rand -base64 32
```

For local development only, the default credentials are `admin` / `change-me`. Change them before deploying.

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Run the production server
npm run lint     # Run ESLint
```

## Architecture notes

- `src/proxy.ts` performs optimistic auth redirects for page routes.
- `src/lib/session.ts` creates and verifies signed JWT session cookies with `jose`.
- `src/lib/auth.ts` validates credentials from environment variables.
- `src/lib/dal.ts` verifies the session in server components and route handlers.
- `src/lib/mock-data.ts` contains the sample datasets used by the current reports.

## Next steps

- Replace mock datasets with BigQuery-backed server-side queries.
- Add role-based access control and per-report permissions.
- Add saved filters, date ranges, scheduled exports, and report builder layouts.
- Move credentials to a secrets manager for deployed environments.
