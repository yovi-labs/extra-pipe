import { Pipe, PipeTransform } from '@angular/core';
import { everyBy } from '../collections.functions';
export { everyBy } from '../collections.functions';
/** Whether every record's own field equals a value. */
@Pipe({ name: 'everyBy', standalone: true, pure: true })
export class EveryByPipe implements PipeTransform {
  transform<T, K extends keyof T>(
    value: readonly T[] | null | undefined,
    key: K,
    expected: T[K]
  ): boolean {
    return everyBy(value, key, expected);
  }
}
