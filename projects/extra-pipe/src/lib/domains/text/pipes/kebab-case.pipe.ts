import { Pipe, PipeTransform } from '@angular/core';
import { kebabCase } from '../text.functions';
export { kebabCase } from '../text.functions';
/** Convert spaced, snake, camel or Pascal text to kebab-case. */
@Pipe({ name: 'kebabCase', standalone: true, pure: true })
export class KebabCasePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return kebabCase(value);
  }
}
