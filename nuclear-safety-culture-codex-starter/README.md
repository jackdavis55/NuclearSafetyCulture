# Nuclear Safety Culture — Codex starter package

## Open the prototype

Extract the ZIP into a new VS Code workspace. Open the HTML prototype in a desktop browser. It runs offline with 384 synthetic responses; it does not send emails, store survey answers or access a database. The PNG is a data-driven design reference, not a screenshot of a deployed application.

## Develop the application

Use the specification and question bank as the development brief. Open Codex in VS Code and paste the following initial prompt:

> Build a responsive application named **Nuclear Safety Culture** in accordance with nuclear-safety-culture-specification.md. Read the specification and question bank in full first. Use Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Lucide React, Recharts, Zod, Supabase and Vercel. Match the supplied prototype and dashboard reference; use the synthetic JSON for genuine computed charts and demographic filters rather than hard-coded metrics. Implement the landing page, survey wizard, campaign/invitation workflow, dashboard, findings/AFIs and methodology. Implement migrations, guarded seed and purge scripts, privacy-aware aggregation and tests. Public demo access must not require login and must never persist staff practice responses or expose real data. Keep a private live deployment isolated, with appropriate authorization and disclosure safeguards. Use the original 36-question bank and the documented scoring rules, which are illustrative, not validated regulatory thresholds. Deliver a working implementation, README, environment template and deployment instructions. Run lint, typecheck, unit and browser tests and a production build; document any blockers. Do not collect real staff data or claim regulator endorsement.

The specification includes authoritative source hyperlinks, the framework crosswalk, implementation details, illustrative score rules, database design and deployment runbook. For a live instrument, pilot and validate the survey and review privacy protections with specialists.

## Reproduce

- Run `python generate_sample.py` to regenerate the JSON fixture deterministically.
- Run `node test-demo.cjs` to check the prototype's pure scoring and filter logic.
- The editable HTML template embeds the fixture in the distributed prototype. If editing it, replace the `/*__DATA__*/` marker with the JSON content before opening.
- `render_visual.py` generates the static reference using Pillow and Inter font files; modify its font paths to suit your machine.

The standalone HTML uses inline SVG icons; the production app specification calls for Lucide React and shadcn/ui. Browser end-to-end testing and actual Next.js/Vercel/Supabase deployment remain implementation tasks.
