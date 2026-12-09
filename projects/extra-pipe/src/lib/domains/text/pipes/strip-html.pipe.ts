import { Pipe, PipeTransform } from '@angular/core';
import { stripHtml } from '../text.functions';
export { stripHtml } from '../text.functions';
/** Plain-text preview of an HTML string. Not a sanitizer. */
@Pipe({ name: 'stripHtml', standalone: true, pure: true })
export class StripHtmlPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return stripHtml(value);
  }
}
