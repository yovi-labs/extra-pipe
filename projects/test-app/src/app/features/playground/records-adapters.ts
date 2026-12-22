// Generated from records.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import {
  recordKeys,
  recordValues,
  sortKeys,
  withoutNullish,
  toQueryString,
  changedKeys,
  isDeepEqual,
  kindOf,
  booleanLabel,
  largestKey,
  fallbackValue,
  lookupLabel,
} from 'extra-pipe';
import type { PipeAdapter } from './json-contracts';
import {
  adapt,
  boolean,
  key,
  nullable,
  optional,
  record,
  recordOf,
  text,
  unknownValue,
} from './json-contracts';

export const RECORDS_ADAPTERS = {
  recordKeys: adapt(recordKeys, [nullable(record)], (value) => [value]),
  recordValues: adapt(recordValues, [nullable(record)], (value) => [value]),
  sortKeys: adapt(sortKeys, [nullable(record)], (value) => [value]),
  withoutNullish: adapt(withoutNullish, [nullable(record)], (value) => [value]),
  toQueryString: adapt(toQueryString, [nullable(record)], (value) => [value]),
  changedKeys: adapt(changedKeys, [nullable(record), record], (value, parameters) => [
    value,
    parameters[0],
  ]),
  isDeepEqual: adapt(isDeepEqual, [unknownValue, unknownValue], (value, parameters) => [
    value,
    parameters[0],
  ]),
  kindOf: adapt(kindOf, [unknownValue], (value) => [value]),
  booleanLabel: adapt(
    booleanLabel,
    [nullable(boolean), optional(text), optional(text), optional(text)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  largestKey: adapt(largestKey, [nullable(record)], (value) => [value]),
  fallbackValue: adapt(fallbackValue, [unknownValue, unknownValue], (value, parameters) => [
    value,
    parameters[0],
  ]),
  lookupLabel: adapt(
    lookupLabel,
    [nullable(key), recordOf(text), optional(text)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
} satisfies Readonly<Record<string, PipeAdapter>>;
