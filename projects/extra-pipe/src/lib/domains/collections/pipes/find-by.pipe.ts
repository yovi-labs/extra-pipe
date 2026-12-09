import { Pipe, PipeTransform } from '@angular/core';
import { findBy } from '../collections.functions';
export { findBy } from '../collections.functions';
/** First record whose own field equals a value. */
@Pipe({ name: 'findBy', standalone: true, pure: true })
export class FindByPipe implements PipeTransform {
  transform<T, K extends keyof T>(
    value: readonly T[] | null | undefined,
    key: K,
    expected: T[K]
  ): T | null {
    return findBy(value, key, expected);
  }
}
