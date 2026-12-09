import { Pipe, PipeTransform } from '@angular/core';
import { maxBy } from '../metrics.functions';
import { MetricsOptions } from '../metrics.types';
export { maxBy } from '../metrics.functions';
/** Find the original record with the largest numeric field. */
@Pipe({ name: 'maxBy', standalone: true, pure: true })
export class MaxByPipe implements PipeTransform {
  transform<T>(
    value: readonly T[] | null | undefined,
    key: keyof T,
    options?: MetricsOptions
  ): T | null {
    return maxBy(value, key, options);
  }
}
