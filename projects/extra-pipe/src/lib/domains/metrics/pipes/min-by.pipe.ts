import { Pipe, PipeTransform } from '@angular/core';
import { minBy } from '../metrics.functions';
import { MetricsOptions } from '../metrics.types';
export { minBy } from '../metrics.functions';
/** Find the original record with the smallest numeric field. */
@Pipe({ name: 'minBy', standalone: true, pure: true })
export class MinByPipe implements PipeTransform {
  transform<T>(
    value: readonly T[] | null | undefined,
    key: keyof T,
    options?: MetricsOptions
  ): T | null {
    return minBy(value, key, options);
  }
}
