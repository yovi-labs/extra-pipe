import { MaybeRecord } from '../../internal/transform';
import {
  finite,
  ownValue,
  plainEntries,
  plainRecord,
  sameValueZero,
} from '../../internal/validation';

const MAX_DEPTH = 12;
/** Build plain data without ever assigning through a "__proto__" setter. */
function build(
  entries: readonly (readonly [string, unknown])[]
): Record<string, unknown> {
  return Object.fromEntries(entries);
}
function equal(a: unknown, b: unknown, depth: number): boolean {
  if (sameValueZero(a, b)) return true;
  if (depth > MAX_DEPTH) return false;
  if (a instanceof Date && b instanceof Date)
    return a.getTime() === b.getTime();
  if (Array.isArray(a) && Array.isArray(b))
    return (
      a.length === b.length &&
      a.every((item, i) => equal(item, b[i], depth + 1))
    );
  if (!plainRecord(a) || !plainRecord(b)) return false;
  const left = plainEntries(a),
    right = new Map(plainEntries(b));
  return (
    left.length === right.size &&
    left.every(
      ([key, item]) => right.has(key) && equal(item, right.get(key), depth + 1)
    )
  );
}

/** Own field names of a record. @example recordKeys({ a: 1, b: 2 }) // ["a", "b"] */
export function recordKeys(value: MaybeRecord): string[] {
  return plainRecord(value) ? Object.keys(value) : [];
}
/** Own field values of a record. @example recordValues({ a: 1, b: 2 }) // [1, 2] */
export function recordValues(value: MaybeRecord): unknown[] {
  return plainRecord(value) ? plainEntries(value).map(([, item]) => item) : [];
}
/** Record with its fields in alphabetical order. @example sortKeys({ b: 1, a: 2 }) // { a: 2, b: 1 } */
export function sortKeys(value: MaybeRecord): Record<string, unknown> | null {
  return plainRecord(value)
    ? build(plainEntries(value).sort(([a], [b]) => (a < b ? -1 : 1)))
    : null;
}
/** Record without null and undefined fields. @example withoutNullish({ a: 1, b: null }) // { a: 1 } */
export function withoutNullish(
  value: MaybeRecord
): Record<string, unknown> | null {
  return plainRecord(value)
    ? build(
        plainEntries(value).filter(
          ([, item]) => item !== null && item !== undefined
        )
      )
    : null;
}
/** Encode a flat record as a URL query, skipping empty fields and repeating lists. @example toQueryString({ q: "a b", tag: ["x", "y"], page: null }) // "q=a+b&tag=x&tag=y" */
export function toQueryString(value: MaybeRecord): string {
  if (!plainRecord(value)) return '';
  const query = new URLSearchParams();
  for (const [key, item] of plainEntries(value))
    for (const part of Array.isArray(item) ? item : [item])
      if (['string', 'number', 'boolean'].includes(typeof part))
        query.append(key, String(part));
  return query.toString();
}
/** Names of fields that differ between two records. @example changedKeys({ a: 1, b: 2 }, { a: 1, b: 3, c: 4 }) // ["b", "c"] */
export function changedKeys(
  value: MaybeRecord,
  other: Readonly<Record<string, unknown>>
): string[] {
  if (!plainRecord(value) || !plainRecord(other)) return [];
  const left = new Map(plainEntries(value)),
    right = new Map(plainEntries(other));
  return [...new Set([...left.keys(), ...right.keys()])].filter(
    key =>
      left.has(key) !== right.has(key) ||
      !equal(left.get(key), right.get(key), 0)
  );
}
/** Whether two values hold the same plain data. @example isDeepEqual({ a: [1, 2] }, { a: [1, 2] }) // true @example isDeepEqual({ a: 1 }, { a: 2 }) // false @example isDeepEqual({ a: 1 }, 1) // false @nullable */
export function isDeepEqual(value: unknown, other: unknown): boolean {
  return equal(value, other, 0);
}
/** Kind of a value for debugging panels. @example kindOf([1]) // "array" @example kindOf(null) // "null" @example kindOf("a") // "string" @nullable */
export function kindOf(value: unknown): string {
  return value === null
    ? 'null'
    : typeof value === 'object'
      ? Object.prototype.toString.call(value).slice(8, -1).toLowerCase()
      : typeof value;
}
/** Label for a true or false value; missing values get their own label. @example booleanLabel(true) // "Yes" @example booleanLabel(false, "On", "Off") // "Off" @example booleanLabel(null) // "—" @nullable */
export function booleanLabel(
  value: boolean | null | undefined,
  yes = 'Yes',
  no = 'No',
  missing = '—'
): string {
  if (typeof value !== 'boolean') return missing;
  return value ? yes : no;
}
/** Name of the field with the largest number. @example largestKey({ a: 3, b: 8, c: "x" }) // "b" @example largestKey({}) // "" */
export function largestKey(value: MaybeRecord): string {
  if (!plainRecord(value)) return '';
  let best = '',
    top = -Infinity;
  for (const [key, item] of plainEntries(value))
    if (finite(item) && item > top) [best, top] = [key, item];
  return best;
}
/** Replace null, undefined and NaN with a default, keeping 0, false and empty text. @example fallbackValue(null, 0) // 0 @example fallbackValue(5, 0) // 5 @nullable */
export function fallbackValue(value: unknown, fallback: unknown): unknown {
  return value === null || value === undefined || Number.isNaN(value)
    ? fallback
    : value;
}
/** Label for a code, looked up in a record. @example lookupLabel("paid", { paid: "Paid", due: "Payment due" }) // "Paid" @example lookupLabel("lost", { paid: "Paid" }, "Unknown") // "Unknown" @nullable */
export function lookupLabel(
  value: string | number | null | undefined,
  labels: Readonly<Record<string, string>>,
  fallback = ''
): string {
  if (typeof value !== 'string' && typeof value !== 'number') return fallback;
  const label = ownValue(labels, value);
  return typeof label === 'string' ? label : fallback;
}
