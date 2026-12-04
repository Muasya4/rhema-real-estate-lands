Goal

Ensure the Next.js/Rhema favicon issue is fully corrected across browser tabs, home-screen icons, and Google search/site presentation.

Skills read

- build-editorial-ui
- Next.js 16 app-icons metadata documentation

Files inspected

- docs/google-search-console-sitemaps.md
- src/app/layout.tsx
- src/app/favicon.ico
- src/app/icon.png
- src/app/apple-icon.png
- public/rhema-logo.png
- prompts/brand-logo-rollout.md
- live homepage metadata and icon endpoints

Findings

- The live homepage now declares favicon, app icon, and Apple touch icon links.
- The live icon endpoints return HTTP 200 with image content types.
- The icon set lacks the larger standard variants commonly used by crawlers and devices.
- Browser and search-result favicon caches may continue showing the previous Next.js mark until refreshed.

Decisions and sources

- Keep the official supplied Rhema gold-on-black logo as the only icon source.
- Add standard 48px favicon/app icon and 192px/512px PWA icon variants.
- Add a web app manifest using the official mark.
- Keep explicit metadata links for favicon, app icon, and Apple touch icon.

Files to touch

- src/app/layout.tsx
- public/manifest.webmanifest
- public/icon-48.png
- public/icon-192.png
- public/icon-512.png
- docs/progress.md
- AGENTS.md known issues

Acceptance criteria

- No Next.js icon asset or default mark is exposed in metadata or public icon files.
- Browser, Apple, PWA, and crawler-compatible icon variants all use the Rhema mark.
- Manifest uses only the official icon artwork.
- TypeScript, lint, tests, and production build pass.
- Live icon endpoints and metadata are verifiable.
