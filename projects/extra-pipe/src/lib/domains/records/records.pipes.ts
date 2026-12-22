// Generated from records.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeRecord } from '../../internal/transform';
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
} from './records.functions';
/** Own field names of a record. */
@Pipe({ name: 'recordKeys', standalone: true, pure: true })
export class RecordKeysPipe implements PipeTransform {
  transform(value: MaybeRecord): string[] {
    return recordKeys(value);
  }
}
/** Own field values of a record. */
@Pipe({ name: 'recordValues', standalone: true, pure: true })
export class RecordValuesPipe implements PipeTransform {
  transform(value: MaybeRecord): unknown[] {
    return recordValues(value);
  }
}
/** Record with its fields in alphabetical order. */
@Pipe({ name: 'sortKeys', standalone: true, pure: true })
export class SortKeysPipe implements PipeTransform {
  transform(value: MaybeRecord): Record<string, unknown> | null {
    return sortKeys(value);
  }
}
/** Record without null and undefined fields. */
@Pipe({ name: 'withoutNullish', standalone: true, pure: true })
export class WithoutNullishPipe implements PipeTransform {
  transform(value: MaybeRecord): Record<string, unknown> | null {
    return withoutNullish(value);
  }
}
/** Encode a flat record as a URL query, skipping empty fields and repeating lists. */
@Pipe({ name: 'toQueryString', standalone: true, pure: true })
export class ToQueryStringPipe implements PipeTransform {
  transform(value: MaybeRecord): string {
    return toQueryString(value);
  }
}
/** Names of fields that differ between two records. */
@Pipe({ name: 'changedKeys', standalone: true, pure: true })
export class ChangedKeysPipe implements PipeTransform {
  transform(
    value: MaybeRecord,
    other: Readonly<Record<string, unknown>>
  ): string[] {
    return changedKeys(value, other);
  }
}
/** Whether two values hold the same plain data. */
@Pipe({ name: 'isDeepEqual', standalone: true, pure: true })
export class IsDeepEqualPipe implements PipeTransform {
  transform(value: unknown, other: unknown): boolean {
    return isDeepEqual(value, other);
  }
}
/** Kind of a value for debugging panels. */
@Pipe({ name: 'kindOf', standalone: true, pure: true })
export class KindOfPipe implements PipeTransform {
  transform(value: unknown): string {
    return kindOf(value);
  }
}
/** Label for a true or false value; missing values get their own label. */
@Pipe({ name: 'booleanLabel', standalone: true, pure: true })
export class BooleanLabelPipe implements PipeTransform {
  transform(
    value: boolean | null | undefined,
    yes = 'Yes',
    no = 'No',
    missing = '—'
  ): string {
    return booleanLabel(value, yes, no, missing);
  }
}
/** Name of the field with the largest number. */
@Pipe({ name: 'largestKey', standalone: true, pure: true })
export class LargestKeyPipe implements PipeTransform {
  transform(value: MaybeRecord): string {
    return largestKey(value);
  }
}
/** Replace null, undefined and NaN with a default, keeping 0, false and empty text. */
@Pipe({ name: 'fallbackValue', standalone: true, pure: true })
export class FallbackValuePipe implements PipeTransform {
  transform(value: unknown, fallback: unknown): unknown {
    return fallbackValue(value, fallback);
  }
}
/** Label for a code, looked up in a record. */
@Pipe({ name: 'lookupLabel', standalone: true, pure: true })
export class LookupLabelPipe implements PipeTransform {
  transform(
    value: string | number | null | undefined,
    labels: Readonly<Record<string, string>>,
    fallback = ''
  ): string {
    return lookupLabel(value, labels, fallback);
  }
}
