# Google Search Console Sitemap Handoff

## Goal

Create a concise Markdown handoff listing the sitemap URL to submit in Google Search Console, its coverage, and the robots.txt reference. Make clear that Google Search Console needs the XML URL, not this Markdown file.

## Skills read

- None. This is a documentation-only task and does not touch application code or customer-facing site copy.

## Files inspected

- `AGENTS.md`
- `docs/specs/phase11-seo-jsonld.md`
- `docs/progress.md`
- `docs/product.md`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `tests/seo/sitemap.test.cjs`
- `package.json`

## Decisions and sources

- Use `https://www.rhemarealestates.com/sitemap.xml` as the submission URL. `docs/progress.md` records that this canonical production origin is configured and the live sitemap URL was checked.
- List `https://www.rhemarealestates.com/robots.txt` as a reference, not a second sitemap to submit. `src/app/robots.ts` links to the XML sitemap.
- Describe the XML sitemap as one generated sitemap containing the public static routes and currently published property and journal detail routes. Source: `src/app/sitemap.ts`.
- Do not enumerate individual property or journal URLs because those entries are generated from currently published database records.
- Note that the Markdown document is for reference only; Google Search Console should receive the XML sitemap URL.

## Files to touch

- `docs/google-search-console-sitemaps.md`
- `docs/progress.md`

## Acceptance criteria

- The handoff identifies the one verified production sitemap URL and its public coverage.
- It identifies robots.txt as a reference and excludes admin/internal routes.
- It clearly instructs the user to submit the XML URL in Google Search Console, not upload the Markdown file.
- `docs/progress.md` records the handoff document.

## Manual test steps

1. Open `https://www.rhemarealestates.com/sitemap.xml` and confirm it returns XML.
2. Open `https://www.rhemarealestates.com/robots.txt` and confirm it references the sitemap URL.
3. In Google Search Console, submit the XML sitemap URL under the correct verified domain property.
