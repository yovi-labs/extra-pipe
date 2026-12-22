# Extra Pipe

[![npm version](https://img.shields.io/npm/v/extra-pipe.svg)](https://www.npmjs.com/package/extra-pipe)
[![Angular 20–22](https://img.shields.io/badge/Angular-20%E2%80%9322-DD0031)](https://extra-pipe.netlify.app/)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[Documentation & playground](https://extra-pipe.netlify.app/) · [npm package](https://www.npmjs.com/package/extra-pipe) · [Releases](https://github.com/yovi-labs/extra-pipe/releases) · [Migration guide](docs/MIGRATION-2.0.md)**

A focused collection of standalone Angular 20–22 pipes for presentation, localization, text, and template-friendly data display. Every pipe is exported from `extra-pipe` and can be imported directly into a standalone component.

## Extra Pipe 2.1: 100+ standalone Angular pipes

**113 canonical pipes**, available on [npm as `extra-pipe@2.1.1`](https://www.npmjs.com/package/extra-pipe/v/2.1.1), with no package compatibility aliases. Explore the [live documentation and playground](https://extra-pipe.netlify.app/) for examples, recipes and API contracts. MIT licensed.

| Added in 2.0                  | Count | Contracts and examples                           |
| ----------------------------- | ----: | ------------------------------------------------ |
| Text and content              |    12 | [Text](docs/pipes/text-toolbox.md)               |
| Immutable collections         |    17 | [Collections](docs/pipes/collections-toolbox.md) |
| Own-property object utilities |     8 | [Objects](docs/pipes/objects-toolbox.md)         |
| Dashboard metrics             |    12 | [Metrics](docs/pipes/metrics-toolbox.md)         |
| Numbers and localization      |     8 | [Numbers](docs/pipes/numbers-toolbox.md)         |
| Explicit UTC calendars        |    10 | [Dates](docs/pipes/dates-toolbox.md)             |

### Next release: 1,000 more pipes

The development branch grows the catalogue from 113 to **1,113 pipes**. These are not on npm yet. About half are single-purpose unit converters; the rest are spread across twelve domains.

| Domain                | Pipes | Examples                                                           |
| --------------------- | ----: | ------------------------------------------------------------------ |
| Units                 |   512 | `milesToKilometers`, `celsiusToFahrenheit`, `mebibytesToMegabytes` |
| Text                  |    78 | `headlineCase`, `extractLinks`, `maskEmail`                        |
| Dates                 |    55 | `addMonths`, `monthGrid`, `countdownTo`                            |
| Statistics            |    53 | `medianOf`, `trendLine`, `wholePercentages`                        |
| Math                  |    52 | `roundHalfEven`, `rescale`, `primeFactors`                         |
| Format checks         |    50 | `isIban`, `isIsbn`, `isIpv6`                                       |
| Web and encoding      |    43 | `withoutTracking`, `csvRow`, `stripMarkdown`                       |
| Number formats        |    37 | `romanNumeral`, `secondsToClock`, `sparkline`                      |
| Finance               |    35 | `loanPayment`, `splitAmount`, `addTax`                             |
| Lists                 |    33 | `topBy`, `pageWindow`, `compactRanges`                             |
| Colors                |    21 | `contrastRatio`, `mixColors`, `readableTextColor`                  |
| Science and geography |    19 | `distanceTo`, `compassPoint`, `windChill`                          |
| Records               |    12 | `lookupLabel`, `changedKeys`, `toQueryString`                      |

Every pipe is pure, standalone and tree-shakable, with a typed function of the same name. Missing or invalid input gives an empty result instead of an error. The full list with examples is in the [API reference](docs/API-1000.md).

Format checks and clinical, financial and weather figures are display helpers, not validation, advice or a security boundary.

### New in 2.1

Twelve new pure standalone pipes, each with a typed function, tests and a live example:

| Domain      | Pipes                                                                   |
| ----------- | ----------------------------------------------------------------------- |
| Collections | `findBy`, `someBy`, `everyBy`                                           |
| Text        | `camelCase`, `kebabCase`, `stripHtml` (display helper, not a sanitizer) |
| Dates       | `age`, `isToday`, `addDays` (caller-controlled reference time)          |
| Objects     | `isEmpty`                                                               |
| Numbers     | `zeroPad`, `signedNumber`                                               |

Collection and metric pipes also accept class instances as rows, metric pipes take an optional `{ skipInvalid: true }`, and development builds log a one-time `[extra-pipe]` warning when a pipe returns an empty result. See the [changelog](CHANGELOG.md) for details.

Each 2.0 addition exports a pure standalone adapter and a reusable typed function
with the same name as its selector. Read the [shared contracts](docs/PIPE-101-CONTRACTS.md)
for invalid values, Unicode, locale defaults, equality, bounds, rounding and UTC
behavior. Expensive reports should be precomputed outside templates.
The [expanded API reference](docs/API-101.md) includes exact signatures and caveats for all 67 additions.
Run `npm run check:inventory` after building to verify the exported and documented
catalogue against the packed declarations; aliases and functions never inflate
the count.

## Install

```bash
npm install extra-pipe
```

Extra Pipe 2.0 supports Angular 20 through 22 (`>=20.0.0 <23.0.0`). The library uses Angular 20 partial compilation; the runnable documentation/playground in `projects/test-app` uses an isolated Angular 22 toolchain and a packed local library. Angular 17–19 are no longer supported.

## Use a pipe in a standalone component

```ts
import { Component } from '@angular/core';
import { CompactNumberPipe, TruncatePipe } from 'extra-pipe';

@Component({
  standalone: true,
  selector: 'app-product-summary',
  imports: [CompactNumberPipe, TruncatePipe],
  template: `
    <p>{{ product.views | compactNumber }}</p>
    <p>{{ product.description | truncate: 80 }}</p>
  `,
})
export class ProductSummaryComponent {
  product = { views: 12500, description: '...' };
}
```

Standalone pipes belong in a component's `imports` array, not an NgModule's `declarations` array.

## Expanded pipe catalogue

The first expansion added eleven APIs; the subsequent domain expansion brings the
published catalogue to 113 canonical pipes.

- Localization: listFormat (readable lists), formatUnit (Intl units), displayName
  (localized language/region names), dateRange and numberRange.
- Display/text: byteSize (SI or IEC), truncateMiddle (grapheme budget) and slugify
  (Unicode-preserving text, optional Latin accent folding).
- Collections: groupBy (ordered groups), orderBy (stable display sorting),
  uniqueBy (explicit first/last retention without mutation).

Each pipe has an exported typed function/options, invalid-input tests and a
standalone example. Text-only and non-localized collection pipes do not take a
locale parameter. The full signatures and limitations are in
[the initial expansion contract](docs/API-1.2.md) and [the 101 API reference](docs/API-101.md).
The new runtime Unicode fallback is MIT licensed; Angular peers are >=20 <23.
Explore the [live examples](https://extra-pipe.netlify.app/) or read the
[GitHub release notes](https://github.com/yovi-labs/extra-pipe/releases/tag/v2.1.0).

## New display and i18n pipes

All pipes in this section are pure and return an empty string for nullish or invalid input. The three formatting pipes use injected `LOCALE_ID` with an optional locale override; text-only pipes have no locale parameter.

| Selector         | Template call                                         | Contract                                                                                                                                                         |
| ---------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `compactNumber`  | `{{ views \| compactNumber: 'compact': 1: 'fr-FR' }}` | Finite `number` or `bigint`; compact or standard notation; 0–20 fraction digits.                                                                                 |
| `formatDuration` | `{{ 90 \| formatDuration: 'seconds': 'short' }}`      | Non-negative number in `milliseconds`, `seconds`, `minutes`, or `hours`; displays localized hours, minutes, and seconds.                                         |
| `relativeTime`   | `{{ publishedAt \| relativeTime: now }}`              | Valid `Date`, ISO string, or epoch milliseconds. Bind a new `now` value from the component when the output should refresh; the pipe never schedules work itself. |
| `truncate`       | `{{ title \| truncate: 24: '…' }}`                    | String only. Counts user-perceived characters, so emoji and combined accents are never split.                                                                    |
| `initials`       | `{{ fullName \| initials: 2: '—' }}`                  | Whitespace-separated name; first grapheme from up to the requested word count.                                                                                   |
| `mask`           | `{{ cardNumber \| mask: 0: 4: '•' }}`                 | String only; leaves the requested prefix and suffix visible and masks the middle.                                                                                |

## Existing pipes

The table uses the corrected 2.0 selectors. Superseded selectors and aliases are
removed; see the migration guide before upgrading from 1.x.

| Selector                        | Input and behavior                                                                     | Null/invalid result                     |
| ------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------- |
| `camelToSnake`                  | String; inserts underscores before uppercase letters.                                  | Empty string                            |
| `camelCaseToTitleSeparatedCase` | Legacy misspelled selector; splits before uppercase letters.                           | Empty string                            |
| `capitalize`                    | String; uppercase first character.                                                     | Empty string                            |
| `fileSize`                      | Byte count; renders megabytes with two decimals, e.g. `1048576 → 1.00MB`.              | Empty string                            |
| `formatDateTime`                | `Date`; optional numeric month and time flags.                                         | `String(value)`                         |
| `hide`                          | String; masks all characters unless `hide` is false.                                   | Empty string                            |
| `base64ImageUrl`                | Raw base64 content plus MIME type: `{{ base64 \| base64ImageUrl: 'image/png' }}`.      | Empty string                            |
| `includes`                      | Array and any search value, including `0`, `false`, or `null`.                         | `false` for non-arrays                  |
| `localizedDate`                 | Valid `Date`, date string, or epoch milliseconds plus optional locale.                 | Empty string                            |
| `numberToWords`                 | Number and supported `'en'` or `'fr'` language.                                        | Unsupported languages are not supported |
| `removeByKey`                   | Array, object key, and values to exclude; returns a new filtered array.                | Pass a valid array                      |
| `removeDuplicatesByKey`         | Array and object key; returns a new array, retaining the last item for duplicate keys. | Pass a valid array                      |
| `replaceComma`                  | Number or numeric string; replaces one decimal comma and coerces to number.            | `NaN`                                   |
| `roundHalf`                     | Number and optional `'up'` or `'down'`; rounds to two decimals.                        | Pass a valid number                     |
| `snakeToCamel`                  | String; removes underscores and uppercases following ASCII letters.                    | Empty string                            |
| `underscoreToTitle`             | String; replaces underscores with spaces.                                              | Empty string                            |
| `upperCaseFrom`                 | String and zero-based index; uppercases the character at that index.                   | Empty string                            |

All pipes are pure. Replace collection references when changing data;
do not expect in-place mutations to refresh pure pipes.

## Breaking 2.0 migration

Old aliases and superseded names are removed, not deprecated. Read the
[complete migration guide](docs/MIGRATION-2.0.md) before upgrading from 1.x.

## Demo and quality checks

Build the library, then prepare and run the Angular 22 website (Node 24.15+ for the website):

```bash
npm ci
npm run build:lib
npm run prepare:website
npm start
```

The website has its own manifest and lockfile. Run `npm run build:website` and
`npm run test:website` after preparation. Static output is in
`projects/test-app/dist/extra-pipe-website/browser`. The published library is
available through `npm install extra-pipe`; the [hosted website](https://extra-pipe.netlify.app/)
provides the documentation and playground.

The Angular 22 website is the only demo surface. Angular 20–22 consumer fixtures
verify the packed library separately. Verify the library before a release:

```bash
npm run lint:lib
npm run test:ci
npm run build:lib
cd dist/extra-pipe && npm pack --dry-run
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for domain architecture, typed playground
adapters, adding a pipe, testing actual copyable snippets and the ticket/PR workflow.
All pipes are pure, standalone, typed and documented. See the
[security boundaries](docs/SECURITY-2.0.md), [performance evidence](docs/PERFORMANCE-2.0.md)
and [review checklist](docs/REVIEW-2.0.md). The [2.0.0 release checklist](docs/RELEASE-2.0.md)
records versioning and verification. Publication and deployment remain separate steps.

## Support

Extra Pipe is free and MIT licensed. If it saves you time, you can support its development on [Ko-fi](https://ko-fi.com/yovilabs). Thank you.

## License

[MIT](LICENSE)
