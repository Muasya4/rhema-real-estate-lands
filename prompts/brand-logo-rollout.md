# Brand Logo Rollout

## Goal

Use the supplied gold-on-black property logo in every existing Rhema brand lockup and replace the browser and home-screen icons with matching versions.

## Skills and documentation read

- `build-editorial-ui`: use existing design tokens, preserve the editorial layout, and verify at 375px, 768px, and 1440px.
- Next.js 16 local docs: `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/app-icons.md` and `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`.

## Files and resources inspected

- `AGENTS.md`, `docs/specs/phase11-seo-jsonld.md`, and `docs/progress.md`.
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/favicon.ico`, public header/footer components, admin sign-in and recovery pages, and the design-system brand lockups.
- Searched `src/` for existing brand marks. `context/ui-registry.md` is not present.
- Supplied image: opaque black background with a gold property mark, 301 x 238 pixels.
- Current `src/app/favicon.ico`: 16 x 16 pixels.

## Decisions and sources

1. Use the supplied image as-is for the visible brand mark, preserving its black background and gold artwork. Source: the user's attached logo.
2. Keep the existing “Rhema” and “Real Estates” text adjacent to the image. The asset contains the property symbol but no business name, so retaining the text keeps the site identity clear and accessible.
3. Add a shared `BrandMark` component using `next/image`, with empty alt text because the surrounding brand links already have accessible names.
4. Replace all existing logo/wordmark lockups in the public header and footer, admin sign-in/recovery screens, and design-system examples. These are all existing brand placements identified by source search.
5. Copy the original image to a stable `public` asset. Derive a square favicon and Apple touch icon by fitting the image without stretching into the same black background; preserve the original asset unchanged.
6. Use Next.js app icon file conventions for `src/app/favicon.ico`, `src/app/icon.png`, and `src/app/apple-icon.png`. Source: the installed Next.js 16 app-icons guide.
7. No copy, page layout, database, or analytics changes are planned.

## Files to touch after approval

- Add `public/rhema-logo.png` from the supplied image.
- Add `src/components/brand/brand-mark.tsx`.
- Update `src/components/site/site-header.tsx`, `src/components/site/site-footer.tsx`, and `src/app/globals.css`.
- Update `src/app/admin/login/page.tsx`, `src/app/admin/forgot-password/page.tsx`, `src/app/admin/reset-password/page.tsx`, and `src/app/admin/page.tsx`.
- Update `src/components/ui/navigation.tsx`, `src/app/design-system-v2/page.tsx`, and `src/app/design-system-v2/design-system-v2.module.css`.
- Replace `src/app/favicon.ico`; add `src/app/icon.png` and `src/app/apple-icon.png`.
- Update `docs/progress.md` and the `## Known issues` section in `AGENTS.md`.

## Acceptance criteria

- Every existing Rhema logo lockup uses the supplied image.
- Existing name text remains readable beside the image.
- Browser favicon, app icon, and Apple touch icon use the same source artwork without distortion.
- The logo does not overflow or crowd navigation at 375px, 768px, or 1440px.
- No new hard-coded UI colors or copy are added.
- TypeScript, lint, production build, and browser icon/brand checks pass.

## Manual test steps

1. Inspect the header and footer at 375px, 768px, and 1440px; confirm the logo and name remain aligned and legible.
2. Inspect admin sign-in, password recovery, reset-password, and admin home brand lockups.
3. Inspect `/design-system` and `/design-system-v2` to ensure their brand examples use the same logo.
4. Inspect the rendered head links and browser tab icon; request favicon, app icon, and Apple icon assets and confirm they render.
5. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.

## Approval and implementation status

- Plan approved.
- Implemented locally. Unit tests, TypeScript, lint, production build, responsive browser review, brand placement checks, and icon asset requests passed.
