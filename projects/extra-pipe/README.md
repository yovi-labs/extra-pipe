# extra-pipe

A focused collection of standalone Angular 20–22 pipes for display formatting, localization, text, and template-friendly data presentation.

[Documentation and live playground](https://extra-pipe.netlify.app/)

```bash
npm install extra-pipe
```

```ts
import { Component } from '@angular/core';
import { CompactNumberPipe, TruncatePipe } from 'extra-pipe';

@Component({
  standalone: true,
  imports: [CompactNumberPipe, TruncatePipe],
  template: `
    {{ views | compactNumber }}
    {{ description | truncate: 80 }}
  `,
})
export class ProductSummaryComponent {
  views = 12500;
  description = 'Thoughtful interfaces, without repeated formatting code.';
}
```

Pipes are standalone and belong in a component's `imports` array. Extra Pipe 2.0 supports Angular 20 through 22 (`>=20 <23`), using Angular 20 partial compilation. The library includes:

- `compactNumber`, `formatDuration`, and caller-controlled `relativeTime`
- Unicode-safe `truncate`, `initials`, and configurable `mask`
- Canonical 2.0 names: `localizedDate`, `fileSize`, `roundHalf`, and `camelCaseToTitleSeparatedCase`; obsolete aliases are removed.

These display pipes are pure and return an empty string for invalid input. The formatting pipes use Angular's `LOCALE_ID`; text pipes are grapheme-safe without a locale parameter. The complete API reference, compatibility notes, and runnable demo instructions are in the [repository README](https://github.com/yovi-labs/extra-pipe#readme).

## The catalogue

**1,113 canonical standalone pipes**, without compatibility pipe aliases. The newest 1,000 cover unit conversion, text, dates, statistics, math, format checks, web and encoding, number formats, finance, lists, colors, science and records. See the [full list with examples](https://github.com/yovi-labs/extra-pipe/blob/develop/docs/API-1000.md). Version 2.0 added 12 text, 17 collection, eight
object, 12 metric, eight number/localization and ten UTC calendar pipes on top
of the previous 34. Each selector has a pure adapter, typed helper, documented
invalid contract and frozen-input tests. See the repository's shared
[101 contracts](https://github.com/yovi-labs/extra-pipe/blob/develop/docs/PIPE-101-CONTRACTS.md)
and domain references for signatures, defaults and live website examples.

Additional pipes include listFormat, formatUnit, displayName, dateRange, numberRange,
byteSize, truncateMiddle, slugify, groupBy, orderBy and uniqueBy. Their typed functions/options are also
exported. Superseded selectors/classes are removed in 2.0; collections are readonly
inputs and pure pipes require replacement references when data changes.

**New in 2.2:** 1,000 more pipes in thirteen new domains.

**New in 2.1:** `findBy`, `someBy`, `everyBy`, `camelCase`, `kebabCase`, `stripHtml`, `age`, `isToday`, `addDays`, `isEmpty`, `zeroPad` and `signedNumber`.

[Review 2.0 migration notes](https://github.com/yovi-labs/extra-pipe/blob/develop/docs/MIGRATION-2.0.md)
[Read the changelog](https://github.com/yovi-labs/extra-pipe/blob/main/CHANGELOG.md)

## Empty results, diagnostics and data changes

Pipes never throw on unexpected input: they return an empty result (`[]`, `""`, `null` or `false`). A `null`/`undefined` input (for example before an `async` pipe emits) is silent. Any other invalid input logs a one-time `[extra-pipe] ...` warning in development builds only; it is removed from production builds. The 1,000 pipes in the [generated list](https://github.com/yovi-labs/extra-pipe/blob/develop/docs/API-1000.md) return the empty result without a warning.

- Collection and metric pipes read **own data fields** of plain objects and class instances. Getters and inherited members are never invoked, and `mergeBy` accepts plain objects only because it rebuilds rows.
- Metric pipes (`sumBy`, `averageBy`, `minBy`, `maxBy`, `extentBy`, `summarizeBy`, `percentileBy`, `weightedAverageBy`) return `null` when any row has a non-finite value. Pass `{ skipInvalid: true }` as the last argument to ignore such rows instead: `items | sumBy: total : { skipInvalid: true }`.
- All pipes are pure. Mutating an array in place (`items.push(x)`) does not re-run them; replace the reference (`items = [...items, x]`) when the data changes.

## Support

Extra Pipe is free and MIT licensed. If it saves you time, you can support its development on [Ko-fi](https://ko-fi.com/yovilabs). Thank you.

## License

MIT
