import { DateInput, toValidDate } from './intl';
import { finite, integer } from './validation';

export type MaybeNumber = number | null | undefined;
export type MaybeText = string | null | undefined;
export type MaybeDate = DateInput | null | undefined;
export type MaybeNumbers = readonly number[] | null | undefined;
export type MaybeTexts = readonly string[] | null | undefined;
export type MaybeList<T> = readonly T[] | null | undefined;
export type MaybeRecord = Readonly<Record<string, unknown>> | null | undefined;

/** Longest text processed by template helpers; longer input counts as invalid. */
const MAX_TEXT = 20_000;

/** Drop binary floating point noise (0.1 + 0.2) without changing real digits. */
export function clean(value: number): number {
  return Number(value.toPrecision(15));
}
export function round(value: number, precision: number): number {
  const [coefficient, exponent = '0'] = value.toString().split('e');
  const shifted = Math.round(
    Number(coefficient + 'e' + (Number(exponent) + precision))
  );
  const [digits, power = '0'] = shifted.toString().split('e');
  return Number(digits + 'e' + (Number(power) - precision));
}
/** Finite number in, finite number or null out; never NaN, Infinity or -0. */
export function mapNumber(
  value: unknown,
  transform: (value: number) => number | null
): number | null {
  if (!finite(value)) return null;
  const result = transform(value);
  return finite(result) ? result + 0 : null;
}
/** Like mapNumber, with noise removed and optional rounding to 0–12 decimals. */
export function convertWith(
  value: unknown,
  transform: (value: number) => number | null,
  precision?: number
): number | null {
  if (precision !== undefined && !integer(precision, 0, 12)) return null;
  return mapNumber(value, input => {
    const result = transform(input);
    if (!finite(result)) return null;
    const tidy = clean(result);
    return precision === undefined ? tidy : round(tidy, precision);
  });
}
/** Multiply by an exact ratio of two unit sizes. */
export function convert(
  value: unknown,
  from: number,
  to: number,
  precision?: number
): number | null {
  return convertWith(value, input => (input * from) / to, precision);
}
export function mapInteger(
  value: unknown,
  transform: (value: number) => number | null,
  minimum = 0,
  maximum = Number.MAX_SAFE_INTEGER
): number | null {
  return integer(value, minimum, maximum) ? mapNumber(value, transform) : null;
}
export function isText(value: unknown): value is string {
  return typeof value === 'string' && value.length <= MAX_TEXT;
}
export function mapText(
  value: unknown,
  transform: (value: string) => string
): string {
  return isText(value) ? transform(value) : '';
}
export function testText(
  value: unknown,
  test: (value: string) => boolean
): boolean {
  return isText(value) && test(value);
}
export function measureText(
  value: unknown,
  measure: (value: string) => number | null
): number | null {
  return isText(value) ? measure(value) : null;
}
export function listText(
  value: unknown,
  split: (value: string) => string[]
): string[] {
  return isText(value) ? split(value) : [];
}
/** Valid date in, ISO 8601 UTC timestamp out; anything else becomes empty text. */
export function mapDate(
  value: unknown,
  transform: (value: Date) => Date | number | null
): string {
  const date = toValidDate(value);
  const result = date ? toValidDate(transform(date)) : null;
  return result ? result.toISOString() : '';
}
export function measureDate(
  value: unknown,
  measure: (value: Date) => number | null
): number | null {
  const date = toValidDate(value);
  return date ? mapNumber(0, () => measure(date)) : null;
}
export function testDate(
  value: unknown,
  test: (value: Date) => boolean
): boolean {
  const date = toValidDate(value);
  return !!date && test(date);
}
/** Format finite numbers as text; anything else becomes empty text. */
export function formatNumber(
  value: unknown,
  format: (value: number) => string
): string {
  return finite(value) ? format(value) : '';
}
