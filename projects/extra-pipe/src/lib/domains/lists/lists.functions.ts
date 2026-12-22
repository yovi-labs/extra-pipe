import { resolveLocale } from '../../internal/intl';
import {
  isText,
  MaybeList,
  MaybeNumber,
  MaybeNumbers,
  MaybeTexts,
} from '../../internal/transform';
import {
  finite,
  integer,
  numbers,
  ownValue,
  rows,
  sameValueZero,
  validKey,
} from '../../internal/validation';

type Order = 'asc' | 'desc';
function list<T>(value: MaybeList<T>): readonly T[] {
  return Array.isArray(value) ? value : [];
}
function numericRowsBy<T>(
  value: MaybeList<T>,
  key: keyof T
): { item: T; amount: number }[] {
  if (!rows(value) || !validKey(key)) return [];
  return (value as readonly T[]).flatMap(item => {
    const amount = ownValue(item, key);
    return finite(amount) ? [{ item, amount }] : [];
  });
}
/** Deterministic generator (mulberry32) so a pure pipe returns the same order every time. */
function randomizer(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** One item by position, counting from 0; negative counts from the end. @example itemAt(["a", "b", "c"], -1) // "c" @example itemAt(["a"], 5) // null @example itemAt(["a", "b"]) // "a" */
export function itemAt<T>(value: MaybeList<T>, index = 0): T | null {
  if (!finite(index)) return null;
  const items = list(value);
  return items[index < 0 ? items.length + index : index] ?? null;
}
/** First items of a list. @example takeFirst([1, 2, 3], 2) // [1, 2] @example takeFirst([1], -1) // [] @example takeFirst([1, 2]) // [1] */
export function takeFirst<T>(value: MaybeList<T>, count = 1): T[] {
  return integer(count) ? list(value).slice(0, count) : [];
}
/** Last items of a list. @example takeLast([1, 2, 3], 2) // [2, 3] @example takeLast([1], 0) // [] @example takeLast([1, 2]) // [2] */
export function takeLast<T>(value: MaybeList<T>, count = 1): T[] {
  return integer(count, 1) ? list(value).slice(-count) : [];
}
/** List without its first items. @example skipFirst([1, 2, 3], 1) // [2, 3] @example skipFirst([1], -1) // [] @example skipFirst([1, 2]) // [2] */
export function skipFirst<T>(value: MaybeList<T>, count = 1): T[] {
  return integer(count) ? list(value).slice(count) : [];
}
/** List in reverse order, leaving the original untouched. @example reverseItems([1, 2, 3]) // [3, 2, 1] */
export function reverseItems<T>(value: MaybeList<T>): T[] {
  return [...list(value)].reverse();
}
/** Move items from the front to the back. @example rotateItems([1, 2, 3, 4], 1) // [2, 3, 4, 1] @example rotateItems([1, 2, 3], -1) // [3, 1, 2] @example rotateItems([1, 2, 3]) // [2, 3, 1] */
export function rotateItems<T>(value: MaybeList<T>, count = 1): T[] {
  if (!finite(count)) return [];
  const items = list(value),
    shift =
      integer(count, -1e6, 1e6) && items.length
        ? ((count % items.length) + items.length) % items.length
        : 0;
  return [...items.slice(shift), ...items.slice(0, shift)];
}
/** Remove repeated simple values, keeping the first. @example uniqueValues([1, 2, 1, 3]) // [1, 2, 3] */
export function uniqueValues<T>(value: MaybeList<T>): T[] {
  return [...new Set(list(value))];
}
/** Values that appear more than once. @example duplicateValues(["a", "b", "a"]) // ["a"] */
export function duplicateValues<T>(value: MaybeList<T>): T[] {
  const seen = new Set<T>(),
    repeated = new Set<T>();
  list(value).forEach(item => (seen.has(item) ? repeated : seen).add(item));
  return [...repeated];
}
/** List without one value. @example withoutValue([1, 2, 1], 1) // [2] */
export function withoutValue<T>(value: MaybeList<T>, excluded: unknown): T[] {
  return list(value).filter(item => !sameValueZero(item, excluded));
}
/** Values present in both lists. @example sharedValues([1, 2, 3], [2, 3, 4]) // [2, 3] */
export function sharedValues<T>(
  value: MaybeList<T>,
  other: readonly unknown[]
): T[] {
  const lookup = new Set(list(other));
  return uniqueValues(value).filter(item => lookup.has(item));
}
/** Values missing from the other list. @example missingValues([1, 2, 3], [2]) // [1, 3] */
export function missingValues<T>(
  value: MaybeList<T>,
  other: readonly unknown[]
): T[] {
  const lookup = new Set(list(other));
  return uniqueValues(value).filter(item => !lookup.has(item));
}
/** Insert an item at a position. @example insertItem([1, 3], 1, 2) // [1, 2, 3] */
export function insertItem<T>(
  value: MaybeList<T>,
  index: number,
  item: T
): T[] {
  if (!finite(index)) return [];
  const items = [...list(value)];
  if (Array.isArray(value) && integer(index)) items.splice(index, 0, item);
  return items;
}
/** Move one item to another position. @example moveItem(["a", "b", "c"], 0, 2) // ["b", "c", "a"] @example moveItem(["a", "b"], 5, 0) // ["a", "b"] */
export function moveItem<T>(
  value: MaybeList<T>,
  from: number,
  to: number
): T[] {
  if (!finite(from) || !finite(to)) return [];
  const items = [...list(value)];
  if (integer(from, 0, items.length - 1) && integer(to))
    items.splice(to, 0, ...items.splice(from, 1));
  return items;
}
/** Every nth item, starting with the first. @example everyNthItem([1, 2, 3, 4, 5], 2) // [1, 3, 5] @example everyNthItem([1], 0) // [] @example everyNthItem([1, 2, 3]) // [1, 3] */
export function everyNthItem<T>(value: MaybeList<T>, step = 2): T[] {
  return integer(step, 1) ? list(value).filter((_, i) => i % step === 0) : [];
}
/** Put a separator item between neighbours. @example intersperse([1, 2, 3], 0) // [1, 0, 2, 0, 3] */
export function intersperse<T, S>(
  value: MaybeList<T>,
  separator: S
): (T | S)[] {
  return list(value).flatMap((item, i) => (i ? [separator, item] : [item]));
}
/** Take items alternately from two lists. @example interleave([1, 2, 3], ["a", "b"]) // [1, "a", 2, "b", 3] */
export function interleave<T, S>(
  value: MaybeList<T>,
  other: readonly S[]
): (T | S)[] {
  if (!Array.isArray(value)) return [];
  const left = list(value),
    right = list(other);
  return Array.from({ length: Math.max(left.length, right.length) }).flatMap(
    (_, i) => [...left.slice(i, i + 1), ...right.slice(i, i + 1)]
  );
}
/** Split a list into a number of columns of nearly equal length. @example splitIntoColumns([1, 2, 3, 4, 5], 2) // [[1, 2, 3], [4, 5]] @example splitIntoColumns([1], 0) // [] @example splitIntoColumns([1, 2]) // [[1], [2]] */
export function splitIntoColumns<T>(value: MaybeList<T>, columns = 2): T[][] {
  const items = list(value);
  if (!Array.isArray(value) || !integer(columns, 1, 1000)) return [];
  const size = Math.floor(items.length / columns),
    extra = items.length % columns;
  return Array.from({ length: columns }, (_, i) => {
    const start = i * size + Math.min(i, extra);
    return items.slice(start, start + size + (i < extra ? 1 : 0));
  });
}
/** Swap rows and columns of a table. @example transposeRows([[1, 2], [3, 4]]) // [[1, 3], [2, 4]] @example transposeRows([]) // [] */
export function transposeRows<T>(
  value: MaybeList<readonly T[]>
): (T | null)[][] {
  const table = list(value).filter(row => Array.isArray(row));
  const width = table.reduce((most, row) => Math.max(most, row.length), 0);
  return Array.from({ length: width }, (_, column) =>
    table.map(row => row[column] ?? null)
  );
}
/** Sort numbers by size. @example sortNumbers([10, 9, 1]) // [1, 9, 10] @example sortNumbers([10, 9, 1], "desc") // [10, 9, 1] */
export function sortNumbers(
  value: MaybeNumbers,
  direction: 'asc' | 'desc' = 'asc'
): number[] {
  const sign: Record<Order, number> = { asc: 1, desc: -1 };
  return numbers(value)
    ? [...value].sort((a, b) => (a - b) * sign[direction])
    : [];
}
/** Sort texts the way people expect, with numbers in order. @example sortTexts(["file10", "File2", "a"]) // ["a", "File2", "file10"] */
export function sortTexts(value: MaybeTexts, locale = 'en-US'): string[] {
  const texts = list(value).filter(item => typeof item === 'string');
  return texts.sort(
    new Intl.Collator(resolveLocale(locale, 'en-US'), {
      numeric: true,
      sensitivity: 'base',
    }).compare
  );
}
/** Repeatable shuffle; the same seed always gives the same order. @example shuffleItems([1, 2, 3, 4, 5], 7) // [4, 2, 3, 5, 1] @example shuffleItems([]) // [] */
export function shuffleItems<T>(value: MaybeList<T>, seed = 1): T[] {
  if (!finite(seed)) return [];
  const items = [...list(value)],
    random = randomizer(seed);
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
/** Join values, skipping empty ones. @example joinPresent(["Rabat", null, "", "Morocco"], ", ") // "Rabat, Morocco" */
export function joinPresent(
  value: MaybeList<string | number | null | undefined>,
  separator = ', '
): string {
  if (!isText(separator)) return '';
  return list(value)
    .filter(item => item !== null && item !== undefined && item !== '')
    .join(separator);
}
/** Join the first values and count the rest. @example joinWithMore(["Ana", "Sam", "Lee", "Kim"], 2) // "Ana, Sam +2" @example joinWithMore(["Ana"], 2) // "Ana" @example joinWithMore(["Ana"], -1) // "" @example joinWithMore(["Ana", "Sam"]) // "Ana, Sam" */
export function joinWithMore(
  value: MaybeList<string | number>,
  visible = 3,
  separator = ', '
): string {
  if (!isText(separator)) return '';
  const items = list(value);
  if (!integer(visible)) return '';
  const rest = items.length - visible;
  return [items.slice(0, visible).join(separator), rest > 0 ? '+' + rest : '']
    .filter(Boolean)
    .join(' ');
}
/** Number of items in a list, text, Map or Set. @example countItems([1, 2, 3]) // 3 @example countItems("abc") // 3 @example countItems(5) // null @example countItems(new Set(["a"])) // 1 */
export function countItems(value: unknown): number | null {
  if (typeof value === 'string' || Array.isArray(value)) return value.length;
  return value instanceof Map || value instanceof Set ? value.size : null;
}
/** Most frequent value; the first one wins a tie. @example mostCommonValue(["a", "b", "b"]) // "b" @example mostCommonValue([]) // null */
export function mostCommonValue<T>(value: MaybeList<T>): T | null {
  const counts = new Map<T, number>();
  list(value).forEach(item => counts.set(item, (counts.get(item) ?? 0) + 1));
  let best: T | null = null,
    top = 0;
  counts.forEach((count, item) => {
    if (count > top) [best, top] = [item, count];
  });
  return best;
}
/** Whether two lists hold the same values, in any order. @example hasSameItems([1, 2], [2, 1]) // true @example hasSameItems([1, 1], [1, 2]) // false @example hasSameItems([1], [1, 2]) // false */
export function hasSameItems<T>(
  value: MaybeList<T>,
  other: readonly unknown[]
): boolean {
  if (
    !Array.isArray(value) ||
    !Array.isArray(other) ||
    value.length !== other.length
  )
    return false;
  const counts = new Map<unknown, number>();
  value.forEach(item => counts.set(item, (counts.get(item) ?? 0) + 1));
  return other.every(item => {
    const left = counts.get(item) ?? 0;
    counts.set(item, left - 1);
    return left > 0;
  });
}
/** Write sorted whole numbers as compact ranges, such as page numbers. @example compactRanges([1, 2, 3, 5, 8, 9]) // "1–3, 5, 8–9" @example compactRanges([]) // "" */
export function compactRanges(value: MaybeNumbers): string {
  if (!numbers(value)) return '';
  const runs: [number, number][] = [];
  for (const item of [...new Set(value)].sort((a, b) => a - b)) {
    const last = runs[runs.length - 1];
    if (last && item === last[1] + 1) last[1] = item;
    else runs.push([item, item]);
  }
  return runs
    .map(([start, end]) => (start === end ? String(start) : `${start}–${end}`))
    .join(', ');
}
/** Whole numbers from 1 up to a count, for repeating template blocks. @example countUpTo(4) // [1, 2, 3, 4] @example countUpTo(-1) // [] */
export function countUpTo(value: MaybeNumber): number[] {
  return integer(value, 0, 10000)
    ? Array.from({ length: value }, (_, i) => i + 1)
    : [];
}
/** Page numbers around the current page, with 0 marking a gap. @example pageWindow(5, 10) // [1, 0, 4, 5, 6, 0, 10] @example pageWindow(1, 3) // [1, 2, 3] @example pageWindow(4, 3) // [] */
export function pageWindow(
  value: MaybeNumber,
  totalPages: number,
  around = 1
): number[] {
  if (
    !integer(totalPages, 1, 1e6) ||
    !integer(value, 1, totalPages) ||
    !integer(around, 0, 100)
  )
    return [];
  const pages = new Set([1, totalPages]);
  for (let page = value - around; page <= value + around; page++)
    if (page > 0 && page <= totalPages) pages.add(page);
  return [...pages]
    .sort((a, b) => a - b)
    .flatMap((page, i, all) => {
      const gap = i ? page - all[i - 1] : 1;
      return gap === 1 ? [page] : [gap === 2 ? page - 1 : 0, page];
    });
}
/** Records whose field contains text, ignoring case. @example searchBy([{ name: "Ana" }, { name: "Sam" }], "name", "an") // [{ name: "Ana" }] @example searchBy([{ id: 12 }, { id: 7 }], "id", "2") // [{ id: 12 }] */
export function searchBy<T, K extends keyof T>(
  value: MaybeList<T>,
  key: K,
  query: string
): T[] {
  if (!isText(query)) return [];
  if (!rows(value) || !validKey(key)) return [];
  const search = query.trim().toLowerCase();
  return (value as readonly T[]).filter(item => {
    const field = ownValue(item, key);
    return (
      (typeof field === 'string' || typeof field === 'number') &&
      String(field).toLowerCase().includes(search)
    );
  });
}
/** Records whose numeric field lies in an inclusive range. @example betweenBy([{ price: 5 }, { price: 15 }], "price", 10, 20) // [{ price: 15 }] */
export function betweenBy<T, K extends keyof T>(
  value: MaybeList<T>,
  key: K,
  minimum: number,
  maximum: number
): T[] {
  if (!finite(minimum) || !finite(maximum)) return [];
  return numericRowsBy(value, key)
    .filter(({ amount }) => amount >= minimum && amount <= maximum)
    .map(({ item }) => item);
}
/** Records with a present, non-empty field. @example presentBy([{ email: "a@b.co" }, { email: "" }], "email") // [{ email: "a@b.co" }] @example presentBy([{ id: null }, { id: 0 }], "id") // [{ id: 0 }] */
export function presentBy<T, K extends keyof T>(
  value: MaybeList<T>,
  key: K
): T[] {
  if (!rows(value) || !validKey(key)) return [];
  return (value as readonly T[]).filter(item => {
    const field = ownValue(item, key);
    return field !== null && field !== undefined && field !== '';
  });
}
/** Records with the highest numeric field, largest first. @example topBy([{ score: 1 }, { score: 9 }, { score: 5 }], "score", 2) // [{ score: 9 }, { score: 5 }] @example topBy([{ score: 1 }], "score", -1) // [] @example topBy([{ score: 1 }, { score: 2 }], "score") // [{ score: 2 }, { score: 1 }] */
export function topBy<T, K extends keyof T>(
  value: MaybeList<T>,
  key: K,
  count = 3
): T[] {
  return integer(count)
    ? numericRowsBy(value, key)
        .sort((a, b) => b.amount - a.amount)
        .slice(0, count)
        .map(({ item }) => item)
    : [];
}
