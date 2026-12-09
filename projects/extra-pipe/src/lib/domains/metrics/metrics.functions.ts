import {
  finite,
  finiteResult,
  integer,
  numbers,
  numericRows,
  ownValue,
  report,
  rows,
  validKey,
} from '../../internal/validation';
import { HistogramBin, MetricsOptions, NumericSummary } from './metrics.types';

export function sumBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  options?: MetricsOptions
): number | null {
  const data = numericRows(value, key, 'sumBy', options?.skipInvalid);
  return data ? finiteResult(data.fields.reduce((sum, n) => sum + n, 0)) : null;
}
export function averageBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  options?: MetricsOptions
): number | null {
  const data = numericRows(value, key, 'averageBy', options?.skipInvalid);
  return data?.fields.length
    ? finiteResult(
        data.fields.reduce((sum, n) => sum + n, 0) / data.fields.length
      )
    : null;
}
function extreme<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  direction: 1 | -1,
  owner: string,
  options?: MetricsOptions
): T | null {
  const data = numericRows(value, key, owner, options?.skipInvalid);
  if (!data?.fields.length) return null;
  const { items, fields } = data;
  let index = 0;
  for (let i = 1; i < fields.length; i++)
    if (direction * fields[i] > direction * fields[index]) index = i;
  return items[index];
}
export function minBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  options?: MetricsOptions
): T | null {
  return extreme(value, key, -1, 'minBy', options);
}
export function maxBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  options?: MetricsOptions
): T | null {
  return extreme(value, key, 1, 'maxBy', options);
}
export function summarizeBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  options?: MetricsOptions
): NumericSummary | null {
  const fields = numericRows(
    value,
    key,
    'summarizeBy',
    options?.skipInvalid
  )?.fields;
  if (!fields?.length) return null;
  let sum = 0,
    min = fields[0],
    max = min;
  for (const n of fields) {
    sum += n;
    min = Math.min(min, n);
    max = Math.max(max, n);
  }
  return finite(sum)
    ? { count: fields.length, sum, mean: sum / fields.length, min, max }
    : null;
}
export function percentileBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  percentile = 50,
  options?: MetricsOptions
): number | null {
  const fields = numericRows(
    value,
    key,
    'percentileBy',
    options?.skipInvalid
  )?.fields;
  if (
    !fields?.length ||
    !finite(percentile) ||
    percentile < 0 ||
    percentile > 100
  )
    return null;
  fields.sort((a, b) => a - b);
  const position = ((fields.length - 1) * percentile) / 100,
    lower = Math.floor(position),
    weight = position - lower;
  if (weight === 0) return fields[lower];
  return finiteResult(
    fields[lower] * (1 - weight) + fields[lower + 1] * weight
  );
}
export function weightedAverageBy<T>(
  value: readonly T[] | null | undefined,
  valueKey: keyof T,
  weightKey: keyof T,
  options?: MetricsOptions
): number | null {
  const owner = 'weightedAverageBy';
  if (!rows(value, owner) || !validKey(valueKey) || !validKey(weightKey))
    return null;
  let weight = 0,
    total = 0,
    used = 0;
  for (let i = 0; i < value.length; i++) {
    const field = ownValue(value[i], valueKey),
      w = ownValue(value[i], weightKey);
    if (!finite(field) || !finite(w)) {
      if (options?.skipInvalid) continue;
      report(
        owner,
        value,
        `value/weight at index ${i} is not a finite number; returning null (pass { skipInvalid: true } to ignore such rows).`
      );
      return null;
    }
    if (w < 0) return null;
    weight += w;
    total += field * w;
    used++;
  }
  return used && finite(weight) && weight > 0 && finite(total)
    ? finiteResult(total / weight)
    : null;
}
export function extentBy<T>(
  value: readonly T[] | null | undefined,
  key: keyof T,
  options?: MetricsOptions
): [number, number] | null {
  const fields = numericRows(
    value,
    key,
    'extentBy',
    options?.skipInvalid
  )?.fields;
  if (!fields?.length) return null;
  let min = fields[0],
    max = min;
  for (const n of fields) {
    min = Math.min(min, n);
    max = Math.max(max, n);
  }
  return [min, max];
}
export function cumulativeSum(
  value: readonly number[] | null | undefined
): number[] {
  if (!numbers(value)) return [];
  let sum = 0;
  const result: number[] = [];
  for (const n of value) {
    sum += n;
    if (!finite(sum)) return [];
    result.push(sum);
  }
  return result;
}
export function movingAverage(
  value: readonly number[] | null | undefined,
  windowSize = 3
): number[] {
  if (
    !numbers(value) ||
    !integer(windowSize, 1, 5000) ||
    windowSize > value.length
  )
    return [];
  const result: number[] = [];
  let sum = 0;
  for (let i = 0; i < value.length; i++) {
    if (i >= windowSize) sum -= value[i - windowSize];
    sum += value[i];
    if (!finite(sum)) return [];
    if (i >= windowSize - 1) result.push(sum / windowSize);
  }
  return result;
}
export function histogram(
  value: readonly number[] | null | undefined,
  bins = 5
): HistogramBin[] {
  if (!numbers(value) || !value.length || !integer(bins, 1, 256)) return [];
  let min = value[0],
    max = min;
  for (const n of value) {
    min = Math.min(min, n);
    max = Math.max(max, n);
  }
  if (min === max) return [{ lower: min, upper: max, count: value.length }];
  const width = (max - min) / bins;
  if (!finite(width) || width <= 0) return [];
  const result = Array.from({ length: bins }, (_, i) => ({
    lower: min + i * width,
    upper: i === bins - 1 ? max : min + (i + 1) * width,
    count: 0,
  }));
  for (const n of value) {
    const index = Math.min(bins - 1, Math.floor((n - min) / width));
    result[index].count++;
  }
  return result;
}
/** Change relative to the magnitude of a nonzero baseline; negative means decrease. */
export function percentageChange(
  value: number | null | undefined,
  baseline: number
): number | null {
  return finite(value) && finite(baseline) && baseline !== 0
    ? finiteResult(((value - baseline) / Math.abs(baseline)) * 100)
    : null;
}
