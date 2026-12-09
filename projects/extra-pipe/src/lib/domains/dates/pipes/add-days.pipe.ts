import { Pipe, PipeTransform } from '@angular/core';
import { DateInput } from '../../../internal/intl';
import { addDays } from '../dates.functions';
export { addDays } from '../dates.functions';
/** Shift a date by whole days; returns a UTC ISO string. */
@Pipe({ name: 'addDays', standalone: true, pure: true })
export class AddDaysPipe implements PipeTransform {
  transform(value: DateInput | null | undefined, days: number): string {
    return addDays(value, days);
  }
}
