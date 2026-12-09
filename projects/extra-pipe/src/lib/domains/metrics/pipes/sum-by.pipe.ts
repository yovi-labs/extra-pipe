import { Pipe, PipeTransform } from '@angular/core';
import { sumBy } from '../metrics.functions';
import { MetricsOptions } from '../metrics.types';
export { sumBy } from '../metrics.functions';
/** Sum finite numeric fields for dashboard totals. */
@Pipe({ name: 'sumBy', standalone: true, pure: true })
export class SumByPipe implements PipeTransform {
  transform<T>(
    value: readonly T[] | null | undefined,
    key: keyof T,
    options?: MetricsOptions
  ): number | null {
    return sumBy(value, key, options);
  }
}
