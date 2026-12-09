import { Pipe, PipeTransform } from '@angular/core';
import { DateInput } from '../../../internal/intl';
import { isToday } from '../dates.functions';
export { isToday } from '../dates.functions';
/** Whether a date is on the same UTC day as a caller-controlled reference time. */
@Pipe({ name: 'isToday', standalone: true, pure: true })
export class IsTodayPipe implements PipeTransform {
  transform(
    value: DateInput | null | undefined,
    referenceTime: DateInput = new Date()
  ): boolean {
    return isToday(value, referenceTime);
  }
}
