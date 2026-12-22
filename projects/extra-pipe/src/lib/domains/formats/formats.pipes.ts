// Generated from formats.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { resolveLocale } from '../../internal/intl';
import { MaybeNumber, MaybeNumbers, MaybeText } from '../../internal/transform';
import {
  romanNumeral,
  romanToNumber,
  ordinalNumber,
  scientificNotation,
  engineeringNotation,
  siPrefix,
  accountingNumber,
  lakhCrore,
  multiplierLabel,
  oneInChance,
  starRating,
  progressBar,
  sparkline,
  fixedDecimals,
  groupDigits,
  columnLetters,
  columnNumber,
  feetAndInches,
  poundsAndOunces,
  stonesAndPounds,
  secondsToClock,
  clockToSeconds,
  stopwatch,
  hoursAndMinutes,
  decimalHoursToClock,
  clockToDecimalHours,
  cappedCount,
  countLabel,
  smallPercent,
  percentagePoints,
  trendArrow,
  aspectRatio,
  megapixels,
  medalRank,
  distanceLabel,
  weightLabel,
  runtimeLabel,
} from './formats.functions';
/** Roman numerals for 1 to 3999. */
@Pipe({ name: 'romanNumeral', standalone: true, pure: true })
export class RomanNumeralPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return romanNumeral(value);
  }
}
/** Number written in Roman numerals. */
@Pipe({ name: 'romanToNumber', standalone: true, pure: true })
export class RomanToNumberPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return romanToNumber(value);
  }
}
/** English ordinal number. */
@Pipe({ name: 'ordinalNumber', standalone: true, pure: true })
export class OrdinalNumberPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return ordinalNumber(value);
  }
}
/** Scientific notation. */
@Pipe({ name: 'scientificNotation', standalone: true, pure: true })
export class ScientificNotationPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeNumber,
    maximumFractionDigits = 3,
    locale?: string
  ): string {
    return scientificNotation(
      value,
      maximumFractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Engineering notation with exponents in steps of three. */
@Pipe({ name: 'engineeringNotation', standalone: true, pure: true })
export class EngineeringNotationPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeNumber,
    maximumFractionDigits = 3,
    locale?: string
  ): string {
    return engineeringNotation(
      value,
      maximumFractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Metric prefix in front of a unit. */
@Pipe({ name: 'siPrefix', standalone: true, pure: true })
export class SiPrefixPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeNumber,
    unit = '',
    maximumFractionDigits = 2,
    locale?: string
  ): string {
    return siPrefix(
      value,
      unit,
      maximumFractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Accounting style, with negatives in parentheses. */
@Pipe({ name: 'accountingNumber', standalone: true, pure: true })
export class AccountingNumberPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(value: MaybeNumber, fractionDigits = 2, locale?: string): string {
    return accountingNumber(
      value,
      fractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Large amounts in lakh and crore. */
@Pipe({ name: 'lakhCrore', standalone: true, pure: true })
export class LakhCrorePipe implements PipeTransform {
  transform(value: MaybeNumber, maximumFractionDigits = 2): string {
    return lakhCrore(value, maximumFractionDigits);
  }
}
/** Multiplier label. */
@Pipe({ name: 'multiplierLabel', standalone: true, pure: true })
export class MultiplierLabelPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeNumber,
    maximumFractionDigits = 1,
    locale?: string
  ): string {
    return multiplierLabel(
      value,
      maximumFractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Probability as "1 in N". */
@Pipe({ name: 'oneInChance', standalone: true, pure: true })
export class OneInChancePipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(value: MaybeNumber, locale?: string): string {
    return oneInChance(value, resolveLocale(locale, this.defaultLocale));
  }
}
/** Text rating made of filled and empty stars. */
@Pipe({ name: 'starRating', standalone: true, pure: true })
export class StarRatingPipe implements PipeTransform {
  transform(value: MaybeNumber, maximum = 5): string {
    return starRating(value, maximum);
  }
}
/** Text progress bar for a percentage. */
@Pipe({ name: 'progressBar', standalone: true, pure: true })
export class ProgressBarPipe implements PipeTransform {
  transform(value: MaybeNumber, width = 10): string {
    return progressBar(value, width);
  }
}
/** Tiny text chart of a series. */
@Pipe({ name: 'sparkline', standalone: true, pure: true })
export class SparklinePipe implements PipeTransform {
  transform(value: MaybeNumbers): string {
    return sparkline(value);
  }
}
/** Fixed number of decimals in the reader's locale. */
@Pipe({ name: 'fixedDecimals', standalone: true, pure: true })
export class FixedDecimalsPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(value: MaybeNumber, fractionDigits = 2, locale?: string): string {
    return fixedDecimals(
      value,
      fractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Group digits with a separator you choose. */
@Pipe({ name: 'groupDigits', standalone: true, pure: true })
export class GroupDigitsPipe implements PipeTransform {
  transform(value: MaybeNumber, separator = ' '): string {
    return groupDigits(value, separator);
  }
}
/** Spreadsheet column letters for a position starting at 1. */
@Pipe({ name: 'columnLetters', standalone: true, pure: true })
export class ColumnLettersPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return columnLetters(value);
  }
}
/** Position of a spreadsheet column, starting at 1. */
@Pipe({ name: 'columnNumber', standalone: true, pure: true })
export class ColumnNumberPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return columnNumber(value);
  }
}
/** Height in centimeters as feet and inches. */
@Pipe({ name: 'feetAndInches', standalone: true, pure: true })
export class FeetAndInchesPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return feetAndInches(value);
  }
}
/** Weight in kilograms as pounds and ounces. */
@Pipe({ name: 'poundsAndOunces', standalone: true, pure: true })
export class PoundsAndOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return poundsAndOunces(value);
  }
}
/** Weight in kilograms as stones and pounds. */
@Pipe({ name: 'stonesAndPounds', standalone: true, pure: true })
export class StonesAndPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return stonesAndPounds(value);
  }
}
/** Seconds as a clock, adding hours only when needed. */
@Pipe({ name: 'secondsToClock', standalone: true, pure: true })
export class SecondsToClockPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return secondsToClock(value);
  }
}
/** Clock text such as 1:02:05 or 2:05 as seconds. */
@Pipe({ name: 'clockToSeconds', standalone: true, pure: true })
export class ClockToSecondsPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return clockToSeconds(value);
  }
}
/** Milliseconds as a stopwatch reading. */
@Pipe({ name: 'stopwatch', standalone: true, pure: true })
export class StopwatchPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return stopwatch(value);
  }
}
/** Minutes as short hours and minutes. */
@Pipe({ name: 'hoursAndMinutes', standalone: true, pure: true })
export class HoursAndMinutesPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return hoursAndMinutes(value);
  }
}
/** Decimal hours from a timesheet as a clock. */
@Pipe({ name: 'decimalHoursToClock', standalone: true, pure: true })
export class DecimalHoursToClockPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return decimalHoursToClock(value);
  }
}
/** Clock text such as 7:45 as decimal hours. */
@Pipe({ name: 'clockToDecimalHours', standalone: true, pure: true })
export class ClockToDecimalHoursPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return clockToDecimalHours(value);
  }
}
/** Badge count with an upper limit. */
@Pipe({ name: 'cappedCount', standalone: true, pure: true })
export class CappedCountPipe implements PipeTransform {
  transform(value: MaybeNumber, maximum = 99): string {
    return cappedCount(value, maximum);
  }
}
/** Count with the matching singular or plural word. */
@Pipe({ name: 'countLabel', standalone: true, pure: true })
export class CountLabelPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeNumber,
    singular: string,
    plural = '',
    locale?: string
  ): string {
    return countLabel(
      value,
      singular,
      plural,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Percentage that never rounds a small share to zero. */
@Pipe({ name: 'smallPercent', standalone: true, pure: true })
export class SmallPercentPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return smallPercent(value);
  }
}
/** Signed change in percentage points. */
@Pipe({ name: 'percentagePoints', standalone: true, pure: true })
export class PercentagePointsPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeNumber,
    maximumFractionDigits = 1,
    locale?: string
  ): string {
    return percentagePoints(
      value,
      maximumFractionDigits,
      resolveLocale(locale, this.defaultLocale)
    );
  }
}
/** Arrow showing the direction of a change. */
@Pipe({ name: 'trendArrow', standalone: true, pure: true })
export class TrendArrowPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return trendArrow(value);
  }
}
/** Simplified aspect ratio of a width and height. */
@Pipe({ name: 'aspectRatio', standalone: true, pure: true })
export class AspectRatioPipe implements PipeTransform {
  transform(value: MaybeNumber, height: number): string {
    return aspectRatio(value, height);
  }
}
/** Image size in megapixels from width and height. */
@Pipe({ name: 'megapixels', standalone: true, pure: true })
export class MegapixelsPipe implements PipeTransform {
  transform(value: MaybeNumber, height: number): number | null {
    return megapixels(value, height);
  }
}
/** Medal for the first three places, then the number. */
@Pipe({ name: 'medalRank', standalone: true, pure: true })
export class MedalRankPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return medalRank(value);
  }
}
/** Metric distance in meters or kilometers. */
@Pipe({ name: 'distanceLabel', standalone: true, pure: true })
export class DistanceLabelPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(value: MaybeNumber, locale?: string): string {
    return distanceLabel(value, resolveLocale(locale, this.defaultLocale));
  }
}
/** Metric weight in grams or kilograms. */
@Pipe({ name: 'weightLabel', standalone: true, pure: true })
export class WeightLabelPipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(value: MaybeNumber, locale?: string): string {
    return weightLabel(value, resolveLocale(locale, this.defaultLocale));
  }
}
/** Playing time from audio or video seconds. */
@Pipe({ name: 'runtimeLabel', standalone: true, pure: true })
export class RuntimeLabelPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return runtimeLabel(value);
  }
}
