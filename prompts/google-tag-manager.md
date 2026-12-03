# Google Tag Manager

## Goal

Install the Google Tag Manager container shown in the supplied image on Rhema's public website without loading it on admin routes.

## Skills and documentation read

- No matching installed skill applies to this integration.
- Next.js 16 local docs: `node_modules/next/dist/docs/01-app/02-guides/analytics.md` and `node_modules/next/dist/docs/01-app/02-guides/scripts.md`.

## Files and resources inspected

- `AGENTS.md`, `docs/specs/phase11-seo-jsonld.md`, and the Phase 11 and Known issues sections of `docs/progress.md`.
- `src/app/layout.tsx` and `src/app/(public)/layout.tsx`.
- `package.json` and the existing prompt format in `prompts/phase11-seo-jsonld.md`.
- Searched `src/` for existing Google Analytics, Google Tag Manager, and tracking integrations. None were found.
- Supplied image: GTM container ID `GTM-5895W2XF`.

## Decisions and sources

1. Treat the supplied ID as a Google Tag Manager container ID, not a GA4 measurement ID. Source: the image labels the container as `GTM-5895W2XF`.
2. Load the GTM integration in the public route-group layout, not the root layout, so admin pages are not tracked. Source: `src/app/(public)/layout.tsx` contains the shared public shell; `src/app/layout.tsx` wraps all routes.
3. Configure the container ID through `NEXT_PUBLIC_GTM_ID`, documented in `.env.example`, and use the exact supplied value as the deployment configuration. It is an identifier, not a secret. This keeps local builds and deployments explicit.
4. Use Next.js `Script` with the documented default `afterInteractive` strategy and include the GTM `noscript` iframe fallback in the public layout. Source: the version-matched Next.js scripts guide and Google's supplied manual-install instructions.
5. Do not add a direct GA4 tag or invent a GA4 measurement ID. The GTM container must have a GA4 tag configured and published in Google Tag Manager for GA4 data to appear. If the owner intended direct GA4 installation, ask for the GA4 Measurement ID before implementation.
6. No database changes, new packages, public-facing copy, or visual changes are planned.

## Files to touch after approval

- `.env.example`: document `NEXT_PUBLIC_GTM_ID`.
- `src/app/(public)/layout.tsx`: render the GTM script and noscript fallback only when the configured ID is present.
- Existing relevant tests or test runner: add a focused check for container setup and public-only placement if supported by the current test harness.
- `docs/progress.md` and the `## Known issues` section in `AGENTS.md`: record implementation, validation, and any remaining Google-side setup.

## Acceptance criteria

- The public site loads the GTM container with ID `GTM-5895W2XF` when configured.
- The GTM script and fallback iframe are absent when no container ID is configured.
- Admin routes do not load the GTM script or iframe.
- No GA4 measurement ID is fabricated; analytics reporting is described as pending until a GA4 tag is configured and published in GTM.
- TypeScript, lint, tests, and production build pass.
- A browser check confirms GTM markup on a public route and no GTM markup on an admin route.

## Manual test steps

1. Set `NEXT_PUBLIC_GTM_ID=GTM-5895W2XF` locally and restart the app.
2. Open a public page and confirm the rendered page loads `www.googletagmanager.com/gtm.js?id=GTM-5895W2XF` and includes the noscript fallback.
3. Open an admin route and confirm it does not load the GTM script or iframe.
4. Use Google's Tag Assistant or GTM's installation test to confirm the container is detected.
5. Confirm the GTM workspace has a GA4 tag and a published container version; locally, a GA4 page-view request was observed and returned HTTP 204 for the homepage and client-side navigation to Regions.
6. Configure the same public ID in the production deployment environment before release.

## Approval and implementation status

- Plan approved.
- Implemented locally. Unit tests, TypeScript, targeted lint, production build, and browser validation passed. Production GTM configuration and collection checks remain pending.
