import { Pipe, PipeTransform } from '@angular/core';
import { isEmpty } from '../objects.functions';
export { isEmpty } from '../objects.functions';
/** Whether a value is nullish or an empty string, array, Map, Set or plain object. */
@Pipe({ name: 'isEmpty', standalone: true, pure: true })
export class IsEmptyPipe implements PipeTransform {
  transform(value: unknown): boolean {
    return isEmpty(value);
  }
}
