import { Pipe, PipeTransform } from '@angular/core';
import { someBy } from '../collections.functions';
export { someBy } from '../collections.functions';
/** Whether any record's own field equals a value. */
@Pipe({ name: 'someBy', standalone: true, pure: true })
export class SomeByPipe implements PipeTransform {
  transform<T, K extends keyof T>(
    value: readonly T[] | null | undefined,
    key: K,
    expected: T[K]
  ): boolean {
    return someBy(value, key, expected);
  }
}
