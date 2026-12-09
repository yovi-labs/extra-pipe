import { Inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { resolveLocale } from '../../../internal/intl';
import { signedNumber } from '../numbers.functions';
export { signedNumber } from '../numbers.functions';
/** Deltas and changes with an explicit sign: +12, −3, +4.5%. */
@Pipe({ name: 'signedNumber', standalone: true, pure: true })
export class SignedNumberPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: number | null | undefined,
    maximumFractionDigits = 1,
    style: 'decimal' | 'percent' = 'decimal',
    locale?: string
  ): string {
    return signedNumber(
      value,
      maximumFractionDigits,
      style,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
