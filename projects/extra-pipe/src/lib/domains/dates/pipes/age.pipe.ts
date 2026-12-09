import { Pipe, PipeTransform } from '@angular/core';
import { DateInput } from '../../../internal/intl';
import { age } from '../dates.functions';
export { age } from '../dates.functions';
/** Whole years since a birth date, using a caller-controlled reference time. */
@Pipe({ name: 'age', standalone: true, pure: true })
export class AgePipe implements PipeTransform {
  transform(
    value: DateInput | null | undefined,
    referenceTime: DateInput = new Date()
  ): number | null {
    return age(value, referenceTime);
  }
}
