# Changelog

## 2.2.0 — 2026-12-22

- Add 1,000 pure standalone pipes and typed functions (catalogue grows from 113 to 1,113) in thirteen new domains: units (512), strings (78), calendar (55), statistics (53), math (52), checks (50), web (43), formats (37), finance (35), lists (33), colors (21), science (19) and records (12). See `docs/API-1000.md`.
- New pipes return an empty result for missing or invalid input and parameters. They do not log development warnings. Text input is limited to 20,000 characters.
- Generate pipe classes, specs, website examples, playground adapters and the API reference from documented functions with `npm run generate:pipes`; `npm run check:generated` detects out-of-date files.
- Add seven website categories and skip rendering work for off-screen catalogue cards.

## 2.1.1 — 2026-12-09

- Update the package README for 2.1 (113 pipes, the 12 new pipes, current links). No runtime or API changes.

## 2.1.0 — 2026-12-09

- Add a Ko-fi funding link (npm "Fund this package", GitHub Sponsor button, website and README) so users can support development.
- Redesign the documentation website with a new dark visual identity and a new Extra Pipe logo and brand kit. No pipe runtime or API changes from the redesign.
- Add 12 pure standalone pipes and typed functions (catalogue grows from 101 to 113): `findBy`, `someBy`, `everyBy`, `camelCase`, `kebabCase`, `stripHtml`, `age`, `isToday`, `addDays`, `isEmpty`, `zeroPad`, `signedNumber`. Each has tests, a documented website example and a playground adapter; all compile in clean Angular 20, 21 and 22 consumers.
- `age` and `isToday` take a caller-controlled reference time like `relativeTime`. `stripHtml` is a display helper, not a sanitizer.
- Collection and metric pipes now accept class instances as rows (own data fields only; getters stay inert). `mergeBy` still requires plain objects.
- Metric pipes and functions take an optional trailing `{ skipInvalid: true }` to ignore non-finite rows instead of returning `null`. Default behavior is unchanged.
- Development builds log a one-time `[extra-pipe]` warning explaining why a pipe returned an empty result; `null`/`undefined` input stays silent and production builds are unaffected.
- Move `groupBy` and `PipeGroup` into the shared collections function/type modules (public exports unchanged).

## 2.0.2 — 2026-10-26

- Move the documentation and playground links and npm homepage to https://extra-pipe.netlify.app/.
- No pipe runtime or API changes.

## 2.0.1 — 2026-10-21

- Add the live documentation website and playground to npm homepage metadata and the package README: https://extra-pipe.netlify.app/.
- Update the package README to reflect the published 2.0 release.

## 2.0.0 — release candidate

- Expand Sprint 2 to 101 distinct canonical standalone pipes: 67 new text,
  collection, object, dashboard, numeric/localization and UTC calendar APIs,
  with typed reusable functions. Package compatibility aliases are removed.
- All 101 entries have live examples, contracts and copyable standalone imports.
  Structured results and Maps have explicit display adapters; nested playground
  input is bounded. Five recipes compose practical transformations.
- Verify source/public/packed declaration alignment and compile all 101 selectors
  in clean Angular 20.0/20/21/22 consumers; check unused catalogue removal
  in a single-pipe Angular 22 build.

- Eleven additive pure standalone pipes and typed functions: `listFormat`,
  `formatUnit`, `displayName`, `dateRange`, `numberRange`, `byteSize`,
  `truncateMiddle`, `slugify`, `groupBy`, `orderBy`, and `uniqueBy`.
- Unicode grapheme fallback for runtimes without native Intl.Segmenter.
- Angular 22 static documentation website: searchable catalog, copyable standalone
  examples, typed live playground and composable recipes. Angular 20 remains the
  isolated library compiler and compatibility fixture.
- Accessible magenta/violet identity and original connected pipeline logo;
  install-first dark homepage, responsive wide/mobile layouts, shared buttons,
  reduced-motion-aware CSS feedback and input-linked clipboard status.
- Responsive reflow, keyboard focus, per-route metadata,
  documentation redirects, preview noindex, real 404 and sitemap generation.
- Angular 20–22 packed-consumer CI, coverage floors, three-run mobile Lighthouse
  gate, package/license checks and static security-policy tests.
- Free Vercel build configuration and deployment runbook; actual hosting awaits
  the owner's connected account and confirmed free-plan eligibility.

- Breaking: require Angular >=20 <23; remove obsolete names/aliases; all 101 pipes
  are pure. `includes`, `removeByKey` and `removeDuplicatesByKey` require replacement
  references. Key selection reads own data fields without invoking getters.
- Organize static pipes, reusable functions, types and tests by domain. Consolidate
  test snapshots and number-word tables; align documentation and playground inputs
  in one typed registry per domain. Compile the actual 101 standalone snippets.
- Modernize library/lint tooling, remove unused vulnerable development dependencies,
  audit both lockfiles, add architecture gates and website coverage reports.

Prepared on `release/2.0.0` for review into `main`; not yet published to npm.
See [the migration guide](docs/MIGRATION-2.0.md) and
[release verification](docs/RELEASE-2.0.md). Publication is separately authorized.

## 1.1.0 - 2026-09-30

### Added

- Locale-aware, pure standalone pipes: `compactNumber`, `formatDuration`, and `relativeTime`.
- Unicode-safe text pipes: `truncate`, `initials`, and `mask`.
- Compatibility selectors for `localized`, `fileSize`, `roundHalfUp`, and `camelCaseToTitleSeparatedCase`.
- Contract coverage for every existing public pipe, the new display pipes, Unicode behavior, invalid values, and locale overrides.

### Changed

- Corrected standalone-component documentation and expanded the runnable demo application.
- Fixed date-only formatting so `formatInstanceofDate` only includes time when requested.
- Made `includes` correctly match falsy values such as `0`.
- Added defensive empty-string handling to selected existing text, file-size, and base64 pipes.
