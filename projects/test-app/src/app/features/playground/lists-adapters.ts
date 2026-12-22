// Generated from lists.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import {
  itemAt,
  takeFirst,
  takeLast,
  skipFirst,
  reverseItems,
  rotateItems,
  uniqueValues,
  duplicateValues,
  withoutValue,
  sharedValues,
  missingValues,
  insertItem,
  moveItem,
  everyNthItem,
  intersperse,
  interleave,
  splitIntoColumns,
  transposeRows,
  sortNumbers,
  sortTexts,
  shuffleItems,
  joinPresent,
  joinWithMore,
  countItems,
  mostCommonValue,
  hasSameItems,
  compactRanges,
  countUpTo,
  pageWindow,
  searchBy,
  betweenBy,
  presentBy,
  topBy,
} from 'extra-pipe';
import type { JsonRecord, PipeAdapter } from './json-contracts';
import {
  adapt,
  arrayOf,
  key,
  nullable,
  number,
  oneOf,
  optional,
  record,
  text,
  unknownValue,
} from './json-contracts';

export const LISTS_ADAPTERS = {
  itemAt: adapt(
    (value: readonly unknown[] | null | undefined, index: number | undefined) =>
      itemAt(value, index),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  takeFirst: adapt(
    (value: readonly unknown[] | null | undefined, count: number | undefined) =>
      takeFirst(value, count),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  takeLast: adapt(
    (value: readonly unknown[] | null | undefined, count: number | undefined) =>
      takeLast(value, count),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  skipFirst: adapt(
    (value: readonly unknown[] | null | undefined, count: number | undefined) =>
      skipFirst(value, count),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  reverseItems: adapt(
    (value: readonly unknown[] | null | undefined) => reverseItems(value),
    [nullable(arrayOf(unknownValue))],
    (value) => [value],
  ),
  rotateItems: adapt(
    (value: readonly unknown[] | null | undefined, count: number | undefined) =>
      rotateItems(value, count),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  uniqueValues: adapt(
    (value: readonly unknown[] | null | undefined) => uniqueValues(value),
    [nullable(arrayOf(unknownValue))],
    (value) => [value],
  ),
  duplicateValues: adapt(
    (value: readonly unknown[] | null | undefined) => duplicateValues(value),
    [nullable(arrayOf(unknownValue))],
    (value) => [value],
  ),
  withoutValue: adapt(
    (value: readonly unknown[] | null | undefined, excluded: unknown) =>
      withoutValue(value, excluded),
    [nullable(arrayOf(unknownValue)), unknownValue],
    (value, parameters) => [value, parameters[0]],
  ),
  sharedValues: adapt(
    (value: readonly unknown[] | null | undefined, other: readonly unknown[]) =>
      sharedValues(value, other),
    [nullable(arrayOf(unknownValue)), arrayOf(unknownValue)],
    (value, parameters) => [value, parameters[0]],
  ),
  missingValues: adapt(
    (value: readonly unknown[] | null | undefined, other: readonly unknown[]) =>
      missingValues(value, other),
    [nullable(arrayOf(unknownValue)), arrayOf(unknownValue)],
    (value, parameters) => [value, parameters[0]],
  ),
  insertItem: adapt(
    (value: readonly unknown[] | null | undefined, index: number, item: unknown) =>
      insertItem(value, index, item),
    [nullable(arrayOf(unknownValue)), number, unknownValue],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  moveItem: adapt(
    (value: readonly unknown[] | null | undefined, from: number, to: number) =>
      moveItem(value, from, to),
    [nullable(arrayOf(unknownValue)), number, number],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  everyNthItem: adapt(
    (value: readonly unknown[] | null | undefined, step: number | undefined) =>
      everyNthItem(value, step),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  intersperse: adapt(
    (value: readonly unknown[] | null | undefined, separator: unknown) =>
      intersperse(value, separator),
    [nullable(arrayOf(unknownValue)), unknownValue],
    (value, parameters) => [value, parameters[0]],
  ),
  interleave: adapt(
    (value: readonly unknown[] | null | undefined, other: readonly unknown[]) =>
      interleave(value, other),
    [nullable(arrayOf(unknownValue)), arrayOf(unknownValue)],
    (value, parameters) => [value, parameters[0]],
  ),
  splitIntoColumns: adapt(
    (value: readonly unknown[] | null | undefined, columns: number | undefined) =>
      splitIntoColumns(value, columns),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  transposeRows: adapt(
    (value: readonly (readonly unknown[])[] | null | undefined) => transposeRows(value),
    [nullable(arrayOf(arrayOf(unknownValue)))],
    (value) => [value],
  ),
  sortNumbers: adapt(
    sortNumbers,
    [nullable(arrayOf(number)), optional(oneOf('asc', 'desc'))],
    (value, parameters) => [value, parameters[0]],
  ),
  sortTexts: adapt(
    sortTexts,
    [nullable(arrayOf(text)), optional(text)],
    (value, _parameters, locale) => [value, locale],
  ),
  shuffleItems: adapt(
    (value: readonly unknown[] | null | undefined, seed: number | undefined) =>
      shuffleItems(value, seed),
    [nullable(arrayOf(unknownValue)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  joinPresent: adapt(
    joinPresent,
    [nullable(arrayOf(nullable(key))), optional(text)],
    (value, parameters) => [value, parameters[0]],
  ),
  joinWithMore: adapt(
    joinWithMore,
    [nullable(arrayOf(key)), optional(number), optional(text)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  countItems: adapt(countItems, [unknownValue], (value) => [value]),
  mostCommonValue: adapt(
    (value: readonly unknown[] | null | undefined) => mostCommonValue(value),
    [nullable(arrayOf(unknownValue))],
    (value) => [value],
  ),
  hasSameItems: adapt(
    (value: readonly unknown[] | null | undefined, other: readonly unknown[]) =>
      hasSameItems(value, other),
    [nullable(arrayOf(unknownValue)), arrayOf(unknownValue)],
    (value, parameters) => [value, parameters[0]],
  ),
  compactRanges: adapt(compactRanges, [nullable(arrayOf(number))], (value) => [value]),
  countUpTo: adapt(countUpTo, [nullable(number)], (value) => [value]),
  pageWindow: adapt(
    pageWindow,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  searchBy: adapt(
    (value: readonly JsonRecord[] | null | undefined, key: string, query: string) =>
      searchBy(value, key, query),
    [nullable(arrayOf(record)), text, text],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  betweenBy: adapt(
    (
      value: readonly JsonRecord[] | null | undefined,
      key: string,
      minimum: number,
      maximum: number,
    ) => betweenBy(value, key, minimum, maximum),
    [nullable(arrayOf(record)), text, number, number],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  presentBy: adapt(
    (value: readonly JsonRecord[] | null | undefined, key: string) => presentBy(value, key),
    [nullable(arrayOf(record)), text],
    (value, parameters) => [value, parameters[0]],
  ),
  topBy: adapt(
    (value: readonly JsonRecord[] | null | undefined, key: string, count: number | undefined) =>
      topBy(value, key, count),
    [nullable(arrayOf(record)), text, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
} satisfies Readonly<Record<string, PipeAdapter>>;
