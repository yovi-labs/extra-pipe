import { warnInvalid } from './diagnostics';
export const DAY_MS = 86400000;
export function finite(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}
export function integer(
  value: unknown,
  min = 0,
  max = Number.MAX_SAFE_INTEGER
): value is number {
  return (
    finite(value) && Number.isSafeInteger(value) && value >= min && value <= max
  );
}
export function validKey(key: unknown): key is PropertyKey {
  return (
    typeof key === 'string' ||
    typeof key === 'number' ||
    typeof key === 'symbol'
  );
}
export function plainRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object') return false;
  const prototype: unknown = Object.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
}
/** Only own data properties: inherited fields and accessors are never invoked. */
export function ownValue(value: unknown, key: PropertyKey): unknown {
  if (value === null || typeof value !== 'object') return undefined;
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  return descriptor && 'value' in descriptor ? descriptor.value : undefined;
}
export function plainEntries(
  value: Record<string, unknown>
): [string, unknown][] {
  return Object.keys(value).map(key => [key, ownValue(value, key)]);
}
/** Strict variant for functions that rebuild rows as plain objects (class instances would lose their prototype). */
export function records(
  value: unknown,
  owner?: string
): value is readonly Record<string, unknown>[] {
  const valid = Array.isArray(value) && value.every(plainRecord);
  if (!valid)
    report(
      owner,
      value,
      Array.isArray(value)
        ? `item at index ${value.findIndex(item => !plainRecord(item))} is not a plain object; this function rebuilds rows and needs plain objects.`
        : 'expected an array of plain objects.'
    );
  return valid;
}
export function numbers(value: unknown): value is readonly number[] {
  return Array.isArray(value) && value.every(finite);
}
function typeName(value: unknown): string {
  if (typeof value === 'number') return String(value);
  return value === null
    ? 'null'
    : typeof value === 'object'
      ? Object.prototype.toString.call(value).slice(8, -1).toLowerCase()
      : typeof value;
}
/** Null/undefined input is a normal "still loading" state and never warns. */
export function report(
  owner: string | undefined,
  value: unknown,
  reason: string
): void {
  if (owner && value !== null && value !== undefined)
    warnInvalid(owner, reason);
}
/** Row objects: plain objects or class instances; arrays, dates, maps etc. are not rows. */
function isRow(value: unknown): value is Record<string, unknown> {
  return (
    value !== null &&
    typeof value === 'object' &&
    Object.prototype.toString.call(value) === '[object Object]'
  );
}
/**
 * Lenient list check for read-only pipes: items may be class instances. Only own data
 * fields are ever read (see ownValue), so getters and inherited members stay inert.
 */
export function rows(
  value: unknown,
  owner?: string
): value is readonly Record<string, unknown>[] {
  if (!Array.isArray(value)) {
    report(owner, value, `expected an array, received ${typeName(value)}.`);
    return false;
  }
  const bad = value.findIndex(item => !isRow(item));
  if (bad >= 0)
    report(
      owner,
      value,
      `item at index ${bad} is ${typeName(value[bad])}; expected an object.`
    );
  return bad < 0;
}
export function numericRows<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  owner?: string,
  skipInvalid = false
): { items: T[]; fields: number[] } | null {
  if (!rows(value, owner)) return null;
  if (!validKey(key)) {
    report(owner, value, 'the key must be a string, number or symbol.');
    return null;
  }
  const items: T[] = [],
    fields: number[] = [];
  for (let i = 0; i < value.length; i++) {
    const field = ownValue(value[i], key);
    if (finite(field)) {
      items.push(value[i] as T);
      fields.push(field);
    } else if (!skipInvalid) {
      report(
        owner,
        value,
        `field "${String(key)}" at index ${i} is ${typeName(field)}, not a finite number; returning null (pass { skipInvalid: true } to ignore such rows).`
      );
      return null;
    }
  }
  return { items, fields };
}
export function fieldNumbers<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  owner?: string
): number[] | null {
  return numericRows(value, key, owner)?.fields ?? null;
}
export function finiteResult(value: number): number | null {
  return finite(value) ? value : null;
}
export function sameValueZero(a: unknown, b: unknown): boolean {
  return (
    a === b ||
    (typeof a === 'number' &&
      typeof b === 'number' &&
      Number.isNaN(a) &&
      Number.isNaN(b))
  );
}
