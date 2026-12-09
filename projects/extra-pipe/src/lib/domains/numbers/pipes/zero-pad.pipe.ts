import { Pipe, PipeTransform } from '@angular/core';
import { zeroPad } from '../numbers.functions';
export { zeroPad } from '../numbers.functions';
/** Fixed-width counters and ids such as 007. */
@Pipe({ name: 'zeroPad', standalone: true, pure: true })
export class ZeroPadPipe implements PipeTransform {
  transform(value: number | null | undefined, width = 2): string {
    return zeroPad(value, width);
  }
}
