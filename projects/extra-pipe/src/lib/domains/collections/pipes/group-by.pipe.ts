import { Pipe, PipeTransform } from '@angular/core';
import { groupBy } from '../collections.functions';
import { PipeGroup } from '../collections.types';
export { groupBy } from '../collections.functions';
export type { PipeGroup } from '../collections.types';
/** Group records by a direct property, preserving encounter order. */
@Pipe({ name: 'groupBy', standalone: true, pure: true })
export class GroupByPipe implements PipeTransform {
  transform<T, K extends keyof T>(
    items: readonly T[] | null | undefined,
    key: K
  ): PipeGroup<T, T[K]>[] {
    return groupBy(items, key);
  }
}
