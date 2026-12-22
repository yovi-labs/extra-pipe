// Generated from calendar.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { DateInput } from '../../internal/intl';
import { resolveLocale } from '../../internal/intl';
import { MaybeDate, MaybeNumber } from '../../internal/transform';
import {
  addHours,
  addMinutes,
  addWeeks,
  addMonths,
  addYears,
  addBusinessDays,
  endOfDay,
  endOfWeek,
  endOfMonth,
  endOfQuarter,
  endOfYear,
  roundToMinutes,
  nextWeekday,
  dayOfYear,
  daysInMonth,
  weekOfMonth,
  isoWeekday,
  weekdayName,
  monthName,
  isoDate,
  isoTime,
  yearMonth,
  quarterLabel,
  isWeekend,
  isLeapYear,
  isBeforeDate,
  isAfterDate,
  isSameMonth,
  isSameWeek,
  isLastDayOfMonth,
  hoursBetween,
  minutesBetween,
  monthsBetween,
  yearsBetween,
  daysUntilAnniversary,
  fiscalYear,
  fiscalQuarter,
  decadeLabel,
  dayProgress,
  yearProgress,
  partOfDay,
  seasonOf,
  zodiacSign,
  easterSunday,
  fromExcelSerial,
  fromUnixSeconds,
  isoDuration,
  shortTimeAgo,
  monthGrid,
  timeInZone,
  moonPhase,
  copyrightYears,
  parseIsoDuration,
  timeZoneOffset,
  countdownTo,
} from './calendar.functions';
/** Move a date by hours. */
@Pipe({ name: 'addHours', standalone: true, pure: true })
export class AddHoursPipe implements PipeTransform {
  transform(value: MaybeDate, hours: number): string {
    return addHours(value, hours);
  }
}
/** Move a date by minutes. */
@Pipe({ name: 'addMinutes', standalone: true, pure: true })
export class AddMinutesPipe implements PipeTransform {
  transform(value: MaybeDate, minutes: number): string {
    return addMinutes(value, minutes);
  }
}
/** Move a date by whole weeks. */
@Pipe({ name: 'addWeeks', standalone: true, pure: true })
export class AddWeeksPipe implements PipeTransform {
  transform(value: MaybeDate, weeks: number): string {
    return addWeeks(value, weeks);
  }
}
/** Move a date by calendar months, staying inside shorter months. */
@Pipe({ name: 'addMonths', standalone: true, pure: true })
export class AddMonthsPipe implements PipeTransform {
  transform(value: MaybeDate, months: number): string {
    return addMonths(value, months);
  }
}
/** Move a date by calendar years; 29 February becomes 28 February when needed. */
@Pipe({ name: 'addYears', standalone: true, pure: true })
export class AddYearsPipe implements PipeTransform {
  transform(value: MaybeDate, years: number): string {
    return addYears(value, years);
  }
}
/** Move a date by Monday-to-Friday working days. */
@Pipe({ name: 'addBusinessDays', standalone: true, pure: true })
export class AddBusinessDaysPipe implements PipeTransform {
  transform(value: MaybeDate, days: number): string {
    return addBusinessDays(value, days);
  }
}
/** Last millisecond of the UTC day. */
@Pipe({ name: 'endOfDay', standalone: true, pure: true })
export class EndOfDayPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return endOfDay(value);
  }
}
/** Last millisecond of the Monday-based UTC week. */
@Pipe({ name: 'endOfWeek', standalone: true, pure: true })
export class EndOfWeekPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return endOfWeek(value);
  }
}
/** Last millisecond of the UTC month. */
@Pipe({ name: 'endOfMonth', standalone: true, pure: true })
export class EndOfMonthPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return endOfMonth(value);
  }
}
/** Last millisecond of the UTC quarter. */
@Pipe({ name: 'endOfQuarter', standalone: true, pure: true })
export class EndOfQuarterPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return endOfQuarter(value);
  }
}
/** Last millisecond of the UTC year. */
@Pipe({ name: 'endOfYear', standalone: true, pure: true })
export class EndOfYearPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return endOfYear(value);
  }
}
/** Round a time to the nearest number of minutes. */
@Pipe({ name: 'roundToMinutes', standalone: true, pure: true })
export class RoundToMinutesPipe implements PipeTransform {
  transform(value: MaybeDate, minutes = 15): string {
    return roundToMinutes(value, minutes);
  }
}
/** Next date falling on a weekday, 1 for Monday to 7 for Sunday. */
@Pipe({ name: 'nextWeekday', standalone: true, pure: true })
export class NextWeekdayPipe implements PipeTransform {
  transform(value: MaybeDate, weekday: number): string {
    return nextWeekday(value, weekday);
  }
}
/** Day of the year, starting at 1. */
@Pipe({ name: 'dayOfYear', standalone: true, pure: true })
export class DayOfYearPipe implements PipeTransform {
  transform(value: MaybeDate): number | null {
    return dayOfYear(value);
  }
}
/** Number of days in the month of a date. */
@Pipe({ name: 'daysInMonth', standalone: true, pure: true })
export class DaysInMonthPipe implements PipeTransform {
  transform(value: MaybeDate): number | null {
    return daysInMonth(value);
  }
}
/** Monday-based week inside the month, starting at 1. */
@Pipe({ name: 'weekOfMonth', standalone: true, pure: true })
export class WeekOfMonthPipe implements PipeTransform {
  transform(value: MaybeDate): number | null {
    return weekOfMonth(value);
  }
}
/** ISO weekday number, 1 for Monday to 7 for Sunday. */
@Pipe({ name: 'isoWeekday', standalone: true, pure: true })
export class IsoWeekdayPipe implements PipeTransform {
  transform(value: MaybeDate): number | null {
    return isoWeekday(value);
  }
}
/** Localized weekday name. */
@Pipe({ name: 'weekdayName', standalone: true, pure: true })
export class WeekdayNamePipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeDate,
    style: 'long' | 'short' | 'narrow' = 'long',
    locale?: string
  ): string {
    return weekdayName(value, style, resolveLocale(locale, this.defaultLocale));
  }
}
/** Localized month name. */
@Pipe({ name: 'monthName', standalone: true, pure: true })
export class MonthNamePipe implements PipeTransform {
  constructor(@Inject(LOCALE_ID) private readonly defaultLocale: string) {}
  transform(
    value: MaybeDate,
    style: 'long' | 'short' | 'narrow' = 'long',
    locale?: string
  ): string {
    return monthName(value, style, resolveLocale(locale, this.defaultLocale));
  }
}
/** Calendar date as YYYY-MM-DD in UTC. */
@Pipe({ name: 'isoDate', standalone: true, pure: true })
export class IsoDatePipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return isoDate(value);
  }
}
/** Time as HH:MM:SS in UTC. */
@Pipe({ name: 'isoTime', standalone: true, pure: true })
export class IsoTimePipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return isoTime(value);
  }
}
/** Value for an HTML month input. */
@Pipe({ name: 'yearMonth', standalone: true, pure: true })
export class YearMonthPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return yearMonth(value);
  }
}
/** Year and quarter label. */
@Pipe({ name: 'quarterLabel', standalone: true, pure: true })
export class QuarterLabelPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return quarterLabel(value);
  }
}
/** Whether a date falls on Saturday or Sunday in UTC. */
@Pipe({ name: 'isWeekend', standalone: true, pure: true })
export class IsWeekendPipe implements PipeTransform {
  transform(value: MaybeDate): boolean {
    return isWeekend(value);
  }
}
/** Whether the year of a date is a leap year. */
@Pipe({ name: 'isLeapYear', standalone: true, pure: true })
export class IsLeapYearPipe implements PipeTransform {
  transform(value: MaybeDate): boolean {
    return isLeapYear(value);
  }
}
/** Whether a date comes before another. */
@Pipe({ name: 'isBeforeDate', standalone: true, pure: true })
export class IsBeforeDatePipe implements PipeTransform {
  transform(value: MaybeDate, other: DateInput): boolean {
    return isBeforeDate(value, other);
  }
}
/** Whether a date comes after another. */
@Pipe({ name: 'isAfterDate', standalone: true, pure: true })
export class IsAfterDatePipe implements PipeTransform {
  transform(value: MaybeDate, other: DateInput): boolean {
    return isAfterDate(value, other);
  }
}
/** Whether two dates share a UTC month and year. */
@Pipe({ name: 'isSameMonth', standalone: true, pure: true })
export class IsSameMonthPipe implements PipeTransform {
  transform(value: MaybeDate, other: DateInput): boolean {
    return isSameMonth(value, other);
  }
}
/** Whether two dates share a Monday-based UTC week. */
@Pipe({ name: 'isSameWeek', standalone: true, pure: true })
export class IsSameWeekPipe implements PipeTransform {
  transform(value: MaybeDate, other: DateInput): boolean {
    return isSameWeek(value, other);
  }
}
/** Whether a date is the last day of its UTC month. */
@Pipe({ name: 'isLastDayOfMonth', standalone: true, pure: true })
export class IsLastDayOfMonthPipe implements PipeTransform {
  transform(value: MaybeDate): boolean {
    return isLastDayOfMonth(value);
  }
}
/** Hours from one date to another. */
@Pipe({ name: 'hoursBetween', standalone: true, pure: true })
export class HoursBetweenPipe implements PipeTransform {
  transform(value: MaybeDate, end: DateInput): number | null {
    return hoursBetween(value, end);
  }
}
/** Whole minutes from one date to another. */
@Pipe({ name: 'minutesBetween', standalone: true, pure: true })
export class MinutesBetweenPipe implements PipeTransform {
  transform(value: MaybeDate, end: DateInput): number | null {
    return minutesBetween(value, end);
  }
}
/** Complete calendar months from one date to another. */
@Pipe({ name: 'monthsBetween', standalone: true, pure: true })
export class MonthsBetweenPipe implements PipeTransform {
  transform(value: MaybeDate, end: DateInput): number | null {
    return monthsBetween(value, end);
  }
}
/** Complete calendar years from one date to another. */
@Pipe({ name: 'yearsBetween', standalone: true, pure: true })
export class YearsBetweenPipe implements PipeTransform {
  transform(value: MaybeDate, end: DateInput): number | null {
    return yearsBetween(value, end);
  }
}
/** Days until the next yearly occurrence, such as a birthday; 0 on the day. */
@Pipe({ name: 'daysUntilAnniversary', standalone: true, pure: true })
export class DaysUntilAnniversaryPipe implements PipeTransform {
  transform(value: MaybeDate, reference: DateInput): number | null {
    return daysUntilAnniversary(value, reference);
  }
}
/** Fiscal year a date belongs to, named after the year it ends in. */
@Pipe({ name: 'fiscalYear', standalone: true, pure: true })
export class FiscalYearPipe implements PipeTransform {
  transform(value: MaybeDate, startMonth = 1): number | null {
    return fiscalYear(value, startMonth);
  }
}
/** Fiscal quarter for a fiscal year starting in any month. */
@Pipe({ name: 'fiscalQuarter', standalone: true, pure: true })
export class FiscalQuarterPipe implements PipeTransform {
  transform(value: MaybeDate, startMonth = 1): number | null {
    return fiscalQuarter(value, startMonth);
  }
}
/** Decade label. */
@Pipe({ name: 'decadeLabel', standalone: true, pure: true })
export class DecadeLabelPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return decadeLabel(value);
  }
}
/** Percentage of the UTC day that has passed. */
@Pipe({ name: 'dayProgress', standalone: true, pure: true })
export class DayProgressPipe implements PipeTransform {
  transform(value: MaybeDate): number | null {
    return dayProgress(value);
  }
}
/** Percentage of the UTC year that has passed. */
@Pipe({ name: 'yearProgress', standalone: true, pure: true })
export class YearProgressPipe implements PipeTransform {
  transform(value: MaybeDate): number | null {
    return yearProgress(value);
  }
}
/** Part of the day from the UTC hour. */
@Pipe({ name: 'partOfDay', standalone: true, pure: true })
export class PartOfDayPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return partOfDay(value);
  }
}
/** Meteorological season for either hemisphere. */
@Pipe({ name: 'seasonOf', standalone: true, pure: true })
export class SeasonOfPipe implements PipeTransform {
  transform(value: MaybeDate, hemisphere: 'north' | 'south' = 'north'): string {
    return seasonOf(value, hemisphere);
  }
}
/** Western zodiac sign. */
@Pipe({ name: 'zodiacSign', standalone: true, pure: true })
export class ZodiacSignPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return zodiacSign(value);
  }
}
/** Easter Sunday in the Gregorian calendar for the year of a date. */
@Pipe({ name: 'easterSunday', standalone: true, pure: true })
export class EasterSundayPipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return easterSunday(value);
  }
}
/** Date from an Excel serial number (1900 date system). */
@Pipe({ name: 'fromExcelSerial', standalone: true, pure: true })
export class FromExcelSerialPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return fromExcelSerial(value);
  }
}
/** Date from Unix seconds. */
@Pipe({ name: 'fromUnixSeconds', standalone: true, pure: true })
export class FromUnixSecondsPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return fromUnixSeconds(value);
  }
}
/** Whole seconds as an ISO 8601 duration. */
@Pipe({ name: 'isoDuration', standalone: true, pure: true })
export class IsoDurationPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return isoDuration(value);
  }
}
/** Compact age of a date for feeds. */
@Pipe({ name: 'shortTimeAgo', standalone: true, pure: true })
export class ShortTimeAgoPipe implements PipeTransform {
  transform(value: MaybeDate, reference: DateInput): string {
    return shortTimeAgo(value, reference);
  }
}
/** Weeks of a month as rows of seven dates, Monday first, for calendar grids. */
@Pipe({ name: 'monthGrid', standalone: true, pure: true })
export class MonthGridPipe implements PipeTransform {
  transform(value: MaybeDate): string[][] {
    return monthGrid(value);
  }
}
/** Clock time in a time zone. */
@Pipe({ name: 'timeInZone', standalone: true, pure: true })
export class TimeInZonePipe implements PipeTransform {
  transform(value: MaybeDate, timeZone: string): string {
    return timeInZone(value, timeZone);
  }
}
/** Approximate moon phase. */
@Pipe({ name: 'moonPhase', standalone: true, pure: true })
export class MoonPhasePipe implements PipeTransform {
  transform(value: MaybeDate): string {
    return moonPhase(value);
  }
}
/** Years as a compact range for copyright lines. */
@Pipe({ name: 'copyrightYears', standalone: true, pure: true })
export class CopyrightYearsPipe implements PipeTransform {
  transform(value: MaybeNumber, currentYear: number): string {
    return copyrightYears(value, currentYear);
  }
}
/** ISO 8601 duration text as seconds; years and months have no fixed length and are rejected. */
@Pipe({ name: 'parseIsoDuration', standalone: true, pure: true })
export class ParseIsoDurationPipe implements PipeTransform {
  transform(value: string | null | undefined): number | null {
    return parseIsoDuration(value);
  }
}
/** UTC offset of a time zone on a date, including daylight saving. */
@Pipe({ name: 'timeZoneOffset', standalone: true, pure: true })
export class TimeZoneOffsetPipe implements PipeTransform {
  transform(value: MaybeDate, timeZone: string): string {
    return timeZoneOffset(value, timeZone);
  }
}
/** Days, hours, minutes and seconds left until a date; zeros once it has passed. */
@Pipe({ name: 'countdownTo', standalone: true, pure: true })
export class CountdownToPipe implements PipeTransform {
  transform(
    value: MaybeDate,
    reference: DateInput
  ): { days: number; hours: number; minutes: number; seconds: number } | null {
    return countdownTo(value, reference);
  }
}
