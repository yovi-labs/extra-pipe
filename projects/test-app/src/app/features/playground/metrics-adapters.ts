import {
  averageBy,
  cumulativeSum,
  extentBy,
  histogram,
  maxBy,
  minBy,
  movingAverage,
  percentageChange,
  percentileBy,
  sumBy,
  summarizeBy,
  weightedAverageBy,
} from 'extra-pipe';
import type { MetricsOptions } from 'extra-pipe';
import type { Guard, JsonRecord, PipeAdapter } from './json-contracts';
import { adapt, arrayOf, nullable, number, optional, record, text } from './json-contracts';
/** The playground does not expose `skipInvalid`; the slot is always undefined. */
const metricsOptions: Guard<MetricsOptions> = (value): value is MetricsOptions =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  (!('skipInvalid' in value) || typeof value.skipInvalid === 'boolean');
export const METRICS_ADAPTERS = {
  sumBy: adapt(
    sumBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], undefined],
  ),
  averageBy: adapt(
    averageBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], undefined],
  ),
  minBy: adapt(
    minBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], undefined],
  ),
  maxBy: adapt(
    maxBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], undefined],
  ),
  summarizeBy: adapt(
    summarizeBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], undefined],
  ),
  percentileBy: adapt(
    percentileBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(number), optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], parameters[1], undefined],
  ),
  weightedAverageBy: adapt(
    weightedAverageBy<JsonRecord>,
    [nullable(arrayOf(record)), text, text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], parameters[1], undefined],
  ),
  extentBy: adapt(
    extentBy<JsonRecord>,
    [nullable(arrayOf(record)), text, optional(metricsOptions)],
    (value, parameters, _locale) => [value, parameters[0], undefined],
  ),
  cumulativeSum: adapt(
    cumulativeSum,
    [nullable(arrayOf(number))],
    (value, _parameters, _locale) => [value],
  ),
  movingAverage: adapt(
    movingAverage,
    [nullable(arrayOf(number)), optional(number)],
    (value, parameters, _locale) => [value, parameters[0]],
  ),
  histogram: adapt(
    histogram,
    [nullable(arrayOf(number)), optional(number)],
    (value, parameters, _locale) => [value, parameters[0]],
  ),
  percentageChange: adapt(
    percentageChange,
    [nullable(number), number],
    (value, parameters, _locale) => [value, parameters[0]],
  ),
} satisfies Readonly<Record<string, PipeAdapter>>;
