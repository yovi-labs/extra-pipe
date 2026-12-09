import { Pipe, PipeTransform } from '@angular/core';
import { camelCase } from '../text.functions';
export { camelCase } from '../text.functions';
/** Convert any spaced, dashed, snake or Pascal text to lowerCamelCase. */
@Pipe({ name: 'camelCase', standalone: true, pure: true })
export class CamelCasePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return camelCase(value);
  }
}
