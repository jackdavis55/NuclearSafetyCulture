# Nuclear Safety Culture

A public synthetic assessment workspace with an anonymous practice survey, aggregate culture dashboard, findings and evidence register, invitation and reminder previews, methodology, and example actions. The fixture contains 384 fictional responses to the original 36-item questionnaire. The application uses Next.js App Router, TypeScript, Tailwind, shadcn-style Card and Button primitives, Lucide, Recharts, Zod, and an optional Supabase adapter.

## Run locally

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Fixture mode is the default and needs no credentials. The full demo campaign displays 384 completed responses, 76.8% coverage and 62.7% favourable answers from 13,350 applicable ratings. Filters, charts, tables and findings use the same server-side aggregate. Small cohort and item results are withheld on the server. Practice answers stay in React state and clear at completion or when leaving. The demo invitation route previews a shareable link, QR code and wording for the fictional campaign.

## Connect a dedicated demo Supabase project

Use a new Supabase project for synthetic data only. Keep a future private staff-response database in a separate project and deployment.

1. Apply both files in [supabase/migrations](supabase/migrations) in filename order, using the Supabase SQL editor or Supabase CLI linked to the dedicated demo project. The migrations create a private schema and service-role-only RPCs. They leave the database empty.
2. In the SQL editor of that same dedicated demo project, bind it to its exact project reference. Replace the placeholder with the 20-character reference from the demo project's URL.

   ```sql
   insert into nsc_demo.project_binding(project_ref)
   values ('your_demo_project_reference');
   ```

3. Copy [.env.example](.env.example) to `.env.local`. Set `DATA_BACKEND=supabase`, `DEMO_SUPABASE_PROJECT_REF`, `SUPABASE_URL=https://<demo-project-ref>.supabase.co`, and the project's server-only `SUPABASE_SECRET_KEY`. Keep `APP_MODE=demo`. Store the secret in local environment configuration or Vercel's environment settings.
4. Run `npm run seed:demo`. Verify it reports 384 responses. Restart the app and confirm the dashboard matches the fixture values. The backend selector is shown in the sidebar on desktop. If the database is unavailable or credentials are wrong, the app fails closed instead of silently substituting fixture results.
5. To remove the synthetic campaign and its responses, run `npm run purge:demo -- --confirm=<demo-project-ref>`. The catalogue remains available. Verify the dashboard shows an empty state, then reseed if desired.

Both seed and purge are transactional, scoped to the fictional campaign and require the environment URL, exact project reference, and database binding to match. Practice submission never invokes either RPC and is never stored. The public dashboard API returns aggregates and the service-role RPC used by the server returns synthetic rows only.

## Deploy the public demo to Vercel

Import the repository into Vercel and select the repository root using the Next.js preset. Set `APP_BASE_URL` to the final HTTPS origin so invitation links and QR codes use that origin. Use fixture mode for a standalone deployment, or add the dedicated demo Supabase settings above for database-backed results. Choose environment values separately for production and preview. Verify the production URL in a signed-out browser and confirm survey, invitation, filtering and small-cohort behaviour before sharing it. [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Private live deployment

This repository implements the public demo phase. Authenticated campaign administration, real invitation distribution, live collection, reviewed publication scopes and persisted action review are pending the private deployment phase. The demo migration and routes are dedicated to synthetic responses. Before live activation, agree the survey and publication policy with the commissioning organisation, conduct the specialist and workforce reviews in the specification, and implement the separately authenticated deployment and approved disclosure safeguards. [Starter specification](nuclear-safety-culture-codex-starter/nuclear-safety-culture-specification.md)

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Verified locally on 16 December 2026. Lint, TypeScript and the production build passed. All 8 unit and database tests and all 4 Chromium tests passed, including the automated WCAG A and AA checks for the dashboard and survey.

The unit suite verifies catalogue integrity, scoring and privacy thresholds. The embedded PostgreSQL tests exercise migration execution, role permissions, project binding, transactional rollback, fixture/database parity, purge and reseed. Browser tests use the production build and cover responsive layouts at 360, 768 and 1440 pixels, shared cohort filters, findings, the complete practice flow, and invitation and API validation. A hosted Vercel deployment and remote Supabase verification require the provisioned demo project.
