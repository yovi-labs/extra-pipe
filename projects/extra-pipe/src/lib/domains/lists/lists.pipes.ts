// Generated from lists.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { resolveLocale } from '../../internal/intl';
import {
  MaybeList,
  MaybeNumber,
  MaybeNumbers,
  MaybeTexts,
} from '../../internal/transform';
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
} from './lists.functions';
/** One item by position, counting from 0; negative counts from the end. */
@Pipe({ name: 'itemAt', standalone: true, pure: true })
export class ItemAtPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, index = 0): T | null {
    return itemAt(value, index);
  }
}
/** First items of a list. */
@Pipe({ name: 'takeFirst', standalone: true, pure: true })
export class TakeFirstPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, count = 1): T[] {
    return takeFirst(value, count);
  }
}
/** Last items of a list. */
@Pipe({ name: 'takeLast', standalone: true, pure: true })
export class TakeLastPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, count = 1): T[] {
    return takeLast(value, count);
  }
}
/** List without its first items. */
@Pipe({ name: 'skipFirst', standalone: true, pure: true })
export class SkipFirstPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, count = 1): T[] {
    return skipFirst(value, count);
  }
}
/** List in reverse order, leaving the original untouched. */
@Pipe({ name: 'reverseItems', standalone: true, pure: true })
export class ReverseItemsPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>): T[] {
    return reverseItems(value);
  }
}
/** Move items from the front to the back. */
@Pipe({ name: 'rotateItems', standalone: true, pure: true })
export class RotateItemsPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, count = 1): T[] {
    return rotateItems(value, count);
  }
}
/** Remove repeated simple values, keeping the first. */
@Pipe({ name: 'uniqueValues', standalone: true, pure: true })
export class UniqueValuesPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>): T[] {
    return uniqueValues(value);
  }
}
/** Values that appear more than once. */
@Pipe({ name: 'duplicateValues', standalone: true, pure: true })
export class DuplicateValuesPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>): T[] {
    return duplicateValues(value);
  }
}
/** List without one value. */
@Pipe({ name: 'withoutValue', standalone: true, pure: true })
export class WithoutValuePipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, excluded: unknown): T[] {
    return withoutValue(value, excluded);
  }
}
/** Values present in both lists. */
@Pipe({ name: 'sharedValues', standalone: true, pure: true })
export class SharedValuesPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, other: readonly unknown[]): T[] {
    return sharedValues(value, other);
  }
}
/** Values missing from the other list. */
@Pipe({ name: 'missingValues', standalone: true, pure: true })
export class MissingValuesPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, other: readonly unknown[]): T[] {
    return missingValues(value, other);
  }
}
/** Insert an item at a position. */
@Pipe({ name: 'insertItem', standalone: true, pure: true })
export class InsertItemPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, index: number, item: T): T[] {
    return insertItem(value, index, item);
  }
}
/** Move one item to another position. */
@Pipe({ name: 'moveItem', standalone: true, pure: true })
export class MoveItemPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, from: number, to: number): T[] {
    return moveItem(value, from, to);
  }
}
/** Every nth item, starting with the first. */
@Pipe({ name: 'everyNthItem', standalone: true, pure: true })
export class EveryNthItemPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, step = 2): T[] {
    return everyNthItem(value, step);
  }
}
/** Put a separator item between neighbours. */
@Pipe({ name: 'intersperse', standalone: true, pure: true })
export class InterspersePipe implements PipeTransform {
  transform<T, S>(value: MaybeList<T>, separator: S): (T | S)[] {
    return intersperse(value, separator);
  }
}
/** Take items alternately from two lists. */
@Pipe({ name: 'interleave', standalone: true, pure: true })
export class InterleavePipe implements PipeTransform {
  transform<T, S>(value: MaybeList<T>, other: readonly S[]): (T | S)[] {
    return interleave(value, other);
  }
}
/** Split a list into a number of columns of nearly equal length. */
@Pipe({ name: 'splitIntoColumns', standalone: true, pure: true })
export class SplitIntoColumnsPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, columns = 2): T[][] {
    return splitIntoColumns(value, columns);
  }
}
/** Swap rows and columns of a table. */
@Pipe({ name: 'transposeRows', standalone: true, pure: true })
export class TransposeRowsPipe implements PipeTransform {
  transform<T>(value: MaybeList<readonly T[]>): (T | null)[][] {
    return transposeRows(value);
  }
}
/** Sort numbers by size. */
@Pipe({ name: 'sortNumbers', standalone: true, pure: true })
export class SortNumbersPipe implements PipeTransform {
  transform(value: MaybeNumbers, direction: 'asc' | 'desc' = 'asc'): number[] {
    return sortNumbers(value, direction);
  }
}
/** Sort texts the way people expect, with numbers in order. */
@Pipe({ name: 'sortTexts', standalone: true, pure: true })
export class SortTextsPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(value: MaybeTexts, locale?: string): string[] {
    return sortTexts(value, resolveLocale(locale, this.defaultLocale));
  }
}
/** Repeatable shuffle; the same seed always gives the same order. */
@Pipe({ name: 'shuffleItems', standalone: true, pure: true })
export class ShuffleItemsPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, seed = 1): T[] {
    return shuffleItems(value, seed);
  }
}
/** Join values, skipping empty ones. */
@Pipe({ name: 'joinPresent', standalone: true, pure: true })
export class JoinPresentPipe implements PipeTransform {
  transform(
    value: MaybeList<string | number | null | undefined>,
    separator = ', '
  ): string {
    return joinPresent(value, separator);
  }
}
/** Join the first values and count the rest. */
@Pipe({ name: 'joinWithMore', standalone: true, pure: true })
export class JoinWithMorePipe implements PipeTransform {
  transform(
    value: MaybeList<string | number>,
    visible = 3,
    separator = ', '
  ): string {
    return joinWithMore(value, visible, separator);
  }
}
/** Number of items in a list, text, Map or Set. */
@Pipe({ name: 'countItems', standalone: true, pure: true })
export class CountItemsPipe implements PipeTransform {
  transform(value: unknown): number | null {
    return countItems(value);
  }
}
/** Most frequent value; the first one wins a tie. */
@Pipe({ name: 'mostCommonValue', standalone: true, pure: true })
export class MostCommonValuePipe implements PipeTransform {
  transform<T>(value: MaybeList<T>): T | null {
    return mostCommonValue(value);
  }
}
/** Whether two lists hold the same values, in any order. */
@Pipe({ name: 'hasSameItems', standalone: true, pure: true })
export class HasSameItemsPipe implements PipeTransform {
  transform<T>(value: MaybeList<T>, other: readonly unknown[]): boolean {
    return hasSameItems(value, other);
  }
}
/** Write sorted whole numbers as compact ranges, such as page numbers. */
@Pipe({ name: 'compactRanges', standalone: true, pure: true })
export class CompactRangesPipe implements PipeTransform {
  transform(value: MaybeNumbers): string {
    return compactRanges(value);
  }
}
/** Whole numbers from 1 up to a count, for repeating template blocks. */
@Pipe({ name: 'countUpTo', standalone: true, pure: true })
export class CountUpToPipe implements PipeTransform {
  transform(value: MaybeNumber): number[] {
    return countUpTo(value);
  }
}
/** Page numbers around the current page, with 0 marking a gap. */
@Pipe({ name: 'pageWindow', standalone: true, pure: true })
export class PageWindowPipe implements PipeTransform {
  transform(value: MaybeNumber, totalPages: number, around = 1): number[] {
    return pageWindow(value, totalPages, around);
  }
}
/** Records whose field contains text, ignoring case. */
@Pipe({ name: 'searchBy', standalone: true, pure: true })
export class SearchByPipe implements PipeTransform {
  transform<T, K extends keyof T>(
    value: MaybeList<T>,
    key: K,
    query: string
  ): T[] {
    return searchBy(value, key, query);
  }
}
/** Records whose numeric field lies in an inclusive range. */
@Pipe({ name: 'betweenBy', standalone: true, pure: true })
export class BetweenByPipe implements PipeTransform {
  transform<T, K extends keyof T>(
    value: MaybeList<T>,
    key: K,
    minimum: number,
    maximum: number
  ): T[] {
    return betweenBy(value, key, minimum, maximum);
  }
}
/** Records with a present, non-empty field. */
@Pipe({ name: 'presentBy', standalone: true, pure: true })
export class PresentByPipe implements PipeTransform {
  transform<T, K extends keyof T>(value: MaybeList<T>, key: K): T[] {
    return presentBy(value, key);
  }
}
/** Records with the highest numeric field, largest first. */
@Pipe({ name: 'topBy', standalone: true, pure: true })
export class TopByPipe implements PipeTransform {
  transform<T, K extends keyof T>(value: MaybeList<T>, key: K, count = 3): T[] {
    return topBy(value, key, count);
  }
}
