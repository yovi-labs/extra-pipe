import { DateInput, resolveLocale, toValidDate } from '../../internal/intl';
import {
  isText,
  mapDate,
  mapNumber,
  MaybeDate,
  MaybeNumber,
  measureDate,
  round,
  testDate,
} from '../../internal/transform';
import { DAY_MS, finite, integer } from '../../internal/validation';

const HOUR_MS = 3600000;
const pad = (value: number, width = 2): string =>
  String(value).padStart(width, '0');
/** UTC timestamp; unlike Date.UTC, years 0–99 stay as written. */
function utc(year: number, month: number, day = 1): number {
  return new Date(0).setUTCFullYear(year, month, day);
}
const monthLength = (year: number, month: number): number =>
  new Date(utc(year, month + 1, 0)).getUTCDate();
const dayNumber = (date: Date): number => Math.floor(date.getTime() / DAY_MS);
/** Monday = 0 … Sunday = 6. */
const weekdayIndex = (date: Date): number => (date.getUTCDay() + 6) % 7;
function shiftMonths(date: Date, months: number): number {
  const year = date.getUTCFullYear(),
    month = date.getUTCMonth() + months,
    first = new Date(utc(year, month));
  const day = Math.min(
    date.getUTCDate(),
    monthLength(first.getUTCFullYear(), first.getUTCMonth())
  );
  return (
    first.getTime() +
    (day - 1) * DAY_MS +
    (((date.getTime() % DAY_MS) + DAY_MS) % DAY_MS)
  );
}
function textDate(value: unknown, format: (date: Date) => string): string {
  const date = toValidDate(value);
  return date ? format(date) : '';
}
function formatted(
  value: unknown,
  locale: string,
  options: Intl.DateTimeFormatOptions
): string {
  return textDate(value, date =>
    new Intl.DateTimeFormat(resolveLocale(locale, 'en-US'), {
      timeZone: 'UTC',
      ...options,
    }).format(date)
  );
}
function between(
  value: unknown,
  other: unknown,
  measure: (from: Date, to: Date) => number
): number | null {
  const to = toValidDate(other);
  return to ? measureDate(value, from => measure(from, to)) : null;
}
function compare(
  value: unknown,
  other: unknown,
  test: (a: Date, b: Date) => boolean
): boolean {
  const right = toValidDate(other);
  return !!right && testDate(value, left => test(left, right));
}
/** Complete calendar months from one instant to a later one; negative when reversed. */
function wholeMonths(from: Date, to: Date): number {
  if (to < from) return -wholeMonths(to, from);
  const months =
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 +
    to.getUTCMonth() -
    from.getUTCMonth();
  return shiftMonths(from, months) > to.getTime() ? months - 1 : months;
}

/** Move a date by hours. @example addHours("2026-01-31T23:00:00Z", 2) // "2026-02-01T01:00:00.000Z" @example addHours("2026-01-31", NaN) // "" */
export function addHours(value: MaybeDate, hours: number): string {
  return finite(hours)
    ? mapDate(value, date => date.getTime() + hours * HOUR_MS)
    : '';
}
/** Move a date by minutes. @example addMinutes("2026-01-31T09:50:00Z", 25) // "2026-01-31T10:15:00.000Z" @example addMinutes("2026-01-31", NaN) // "" */
export function addMinutes(value: MaybeDate, minutes: number): string {
  return finite(minutes)
    ? mapDate(value, date => date.getTime() + minutes * 60000)
    : '';
}
/** Move a date by whole weeks. @example addWeeks("2026-01-31T00:00:00Z", -1) // "2026-01-24T00:00:00.000Z" @example addWeeks("2026-01-31", 0.5) // "" */
export function addWeeks(value: MaybeDate, weeks: number): string {
  return integer(weeks, -5200, 5200)
    ? mapDate(value, date => date.getTime() + weeks * 7 * DAY_MS)
    : '';
}
/** Move a date by calendar months, staying inside shorter months. @example addMonths("2026-01-31T08:00:00Z", 1) // "2026-02-28T08:00:00.000Z" @example addMonths("2026-01-31", 0.5) // "" */
export function addMonths(value: MaybeDate, months: number): string {
  return integer(months, -12000, 12000)
    ? mapDate(value, date => shiftMonths(date, months))
    : '';
}
/** Move a date by calendar years; 29 February becomes 28 February when needed. @example addYears("2028-02-29T00:00:00Z", 1) // "2029-02-28T00:00:00.000Z" @example addYears("2028-02-29", 0.5) // "" */
export function addYears(value: MaybeDate, years: number): string {
  return integer(years, -1000, 1000)
    ? mapDate(value, date => shiftMonths(date, years * 12))
    : '';
}
/** Move a date by Monday-to-Friday working days. @example addBusinessDays("2026-01-30T00:00:00Z", 1) // "2026-02-02T00:00:00.000Z" @example addBusinessDays("2026-02-02T00:00:00Z", -1) // "2026-01-30T00:00:00.000Z" @example addBusinessDays("2026-02-02", 0.5) // "" */
export function addBusinessDays(value: MaybeDate, days: number): string {
  if (!integer(days, -10000, 10000)) return '';
  return mapDate(value, date => {
    const step = days < 0 ? -1 : 1;
    for (let left = Math.abs(days); left > 0;) {
      if (Number.isNaN(date.setUTCDate(date.getUTCDate() + step))) return null;
      if (weekdayIndex(date) < 5) left--;
    }
    return date;
  });
}
/** Last millisecond of the UTC day. @example endOfDay("2026-01-31T09:00:00Z") // "2026-01-31T23:59:59.999Z" */
export function endOfDay(value: MaybeDate): string {
  return mapDate(value, date => (dayNumber(date) + 1) * DAY_MS - 1);
}
/** Last millisecond of the Monday-based UTC week. @example endOfWeek("2026-01-28T09:00:00Z") // "2026-02-01T23:59:59.999Z" */
export function endOfWeek(value: MaybeDate): string {
  return mapDate(
    value,
    date => (dayNumber(date) + 7 - weekdayIndex(date)) * DAY_MS - 1
  );
}
/** Last millisecond of the UTC month. @example endOfMonth("2026-02-10T00:00:00Z") // "2026-02-28T23:59:59.999Z" */
export function endOfMonth(value: MaybeDate): string {
  return mapDate(
    value,
    date => utc(date.getUTCFullYear(), date.getUTCMonth() + 1) - 1
  );
}
/** Last millisecond of the UTC quarter. @example endOfQuarter("2026-02-10T00:00:00Z") // "2026-03-31T23:59:59.999Z" */
export function endOfQuarter(value: MaybeDate): string {
  return mapDate(
    value,
    date =>
      utc(date.getUTCFullYear(), Math.floor(date.getUTCMonth() / 3) * 3 + 3) - 1
  );
}
/** Last millisecond of the UTC year. @example endOfYear("2026-02-10T00:00:00Z") // "2026-12-31T23:59:59.999Z" */
export function endOfYear(value: MaybeDate): string {
  return mapDate(value, date => utc(date.getUTCFullYear() + 1, 0) - 1);
}
/** Round a time to the nearest number of minutes. @example roundToMinutes("2026-01-31T09:08:00Z", 15) // "2026-01-31T09:15:00.000Z" @example roundToMinutes("2026-01-31", 0) // "" */
export function roundToMinutes(value: MaybeDate, minutes = 15): string {
  return integer(minutes, 1, 1440)
    ? mapDate(
        value,
        date => Math.round(date.getTime() / (minutes * 60000)) * minutes * 60000
      )
    : '';
}
/** Next date falling on a weekday, 1 for Monday to 7 for Sunday. @example nextWeekday("2026-01-30T00:00:00Z", 1) // "2026-02-02T00:00:00.000Z" @example nextWeekday("2026-01-30", 8) // "" */
export function nextWeekday(value: MaybeDate, weekday: number): string {
  return integer(weekday, 1, 7)
    ? mapDate(
        value,
        date =>
          date.getTime() +
          (((weekday - 2 - weekdayIndex(date) + 7) % 7) + 1) * DAY_MS
      )
    : '';
}
/** Day of the year, starting at 1. @example dayOfYear("2026-02-01T00:00:00Z") // 32 */
export function dayOfYear(value: MaybeDate): number | null {
  return measureDate(
    value,
    date => dayNumber(date) - utc(date.getUTCFullYear(), 0) / DAY_MS + 1
  );
}
/** Number of days in the month of a date. @example daysInMonth("2028-02-10T00:00:00Z") // 29 */
export function daysInMonth(value: MaybeDate): number | null {
  return measureDate(value, date =>
    monthLength(date.getUTCFullYear(), date.getUTCMonth())
  );
}
/** Monday-based week inside the month, starting at 1. @example weekOfMonth("2026-02-09T00:00:00Z") // 3 */
export function weekOfMonth(value: MaybeDate): number | null {
  return measureDate(value, date =>
    Math.ceil(
      (date.getUTCDate() +
        weekdayIndex(
          new Date(utc(date.getUTCFullYear(), date.getUTCMonth()))
        )) /
        7
    )
  );
}
/** ISO weekday number, 1 for Monday to 7 for Sunday. @example isoWeekday("2026-02-01T00:00:00Z") // 7 */
export function isoWeekday(value: MaybeDate): number | null {
  return measureDate(value, date => weekdayIndex(date) + 1);
}
/** Localized weekday name. @example weekdayName("2026-02-01T00:00:00Z") // "Sunday" @example weekdayName("2026-02-01T00:00:00Z", "short", "fr") // "dim." */
export function weekdayName(
  value: MaybeDate,
  style: 'long' | 'short' | 'narrow' = 'long',
  locale = 'en-US'
): string {
  return formatted(value, locale, { weekday: style });
}
/** Localized month name. @example monthName("2026-02-01T00:00:00Z") // "February" @example monthName("2026-02-01T00:00:00Z", "long", "fr") // "février" */
export function monthName(
  value: MaybeDate,
  style: 'long' | 'short' | 'narrow' = 'long',
  locale = 'en-US'
): string {
  return formatted(value, locale, { month: style });
}
/** Calendar date as YYYY-MM-DD in UTC. @example isoDate("2026-02-01T23:30:00Z") // "2026-02-01" */
export function isoDate(value: MaybeDate): string {
  return textDate(value, date => date.toISOString().slice(0, -14));
}
/** Time as HH:MM:SS in UTC. @example isoTime("2026-02-01T23:30:05Z") // "23:30:05" */
export function isoTime(value: MaybeDate): string {
  return textDate(value, date => date.toISOString().slice(-13, -5));
}
/** Value for an HTML month input. @example yearMonth("2026-02-01T00:00:00Z") // "2026-02" */
export function yearMonth(value: MaybeDate): string {
  return textDate(value, date => date.toISOString().slice(0, -17));
}
/** Year and quarter label. @example quarterLabel("2026-05-01T00:00:00Z") // "Q2 2026" */
export function quarterLabel(value: MaybeDate): string {
  return textDate(
    value,
    date =>
      `Q${Math.floor(date.getUTCMonth() / 3) + 1} ${date.getUTCFullYear()}`
  );
}
/** Whether a date falls on Saturday or Sunday in UTC. @example isWeekend("2026-02-01T00:00:00Z") // true @example isWeekend("2026-02-02T00:00:00Z") // false */
export function isWeekend(value: MaybeDate): boolean {
  return testDate(value, date => weekdayIndex(date) > 4);
}
/** Whether the year of a date is a leap year. @example isLeapYear("2028-06-01T00:00:00Z") // true @example isLeapYear("2100-06-01T00:00:00Z") // false */
export function isLeapYear(value: MaybeDate): boolean {
  return testDate(value, date => monthLength(date.getUTCFullYear(), 1) === 29);
}
/** Whether a date comes before another. @example isBeforeDate("2026-01-01", "2026-01-02") // true @example isBeforeDate("2026-01-02", "2026-01-02") // false */
export function isBeforeDate(value: MaybeDate, other: DateInput): boolean {
  return compare(value, other, (a, b) => a < b);
}
/** Whether a date comes after another. @example isAfterDate("2026-01-03", "2026-01-02") // true @example isAfterDate("2026-01-03", "bad") // false */
export function isAfterDate(value: MaybeDate, other: DateInput): boolean {
  return compare(value, other, (a, b) => a > b);
}
/** Whether two dates share a UTC month and year. @example isSameMonth("2026-01-03", "2026-01-31") // true @example isSameMonth("2026-01-03", "2025-01-03") // false */
export function isSameMonth(value: MaybeDate, other: DateInput): boolean {
  return compare(
    value,
    other,
    (a, b) => a.toISOString().slice(0, -17) === b.toISOString().slice(0, -17)
  );
}
/** Whether two dates share a Monday-based UTC week. @example isSameWeek("2026-01-26", "2026-02-01") // true @example isSameWeek("2026-02-01", "2026-02-02") // false */
export function isSameWeek(value: MaybeDate, other: DateInput): boolean {
  return compare(
    value,
    other,
    (a, b) => dayNumber(a) - weekdayIndex(a) === dayNumber(b) - weekdayIndex(b)
  );
}
/** Whether a date is the last day of its UTC month. @example isLastDayOfMonth("2026-02-28T10:00:00Z") // true @example isLastDayOfMonth("2028-02-28T10:00:00Z") // false */
export function isLastDayOfMonth(value: MaybeDate): boolean {
  return testDate(
    value,
    date => new Date(date.getTime() + DAY_MS).getUTCDate() === 1
  );
}
/** Hours from one date to another. @example hoursBetween("2026-01-01T08:00:00Z", "2026-01-01T09:30:00Z") // 1.5 @example hoursBetween("2026-01-01", "bad") // null */
export function hoursBetween(value: MaybeDate, end: DateInput): number | null {
  return between(value, end, (a, b) =>
    round((b.getTime() - a.getTime()) / HOUR_MS, 4)
  );
}
/** Whole minutes from one date to another. @example minutesBetween("2026-01-01T08:00:00Z", "2026-01-01T09:30:30Z") // 90 */
export function minutesBetween(
  value: MaybeDate,
  end: DateInput
): number | null {
  return between(value, end, (a, b) =>
    Math.trunc((b.getTime() - a.getTime()) / 60000)
  );
}
/** Complete calendar months from one date to another. @example monthsBetween("2026-01-31T00:00:00Z", "2026-03-30T00:00:00Z") // 1 @example monthsBetween("2026-03-01", "2026-01-01") // -2 */
export function monthsBetween(value: MaybeDate, end: DateInput): number | null {
  return between(value, end, wholeMonths);
}
/** Complete calendar years from one date to another. @example yearsBetween("2000-06-15", "2026-06-14") // 25 */
export function yearsBetween(value: MaybeDate, end: DateInput): number | null {
  return between(value, end, (a, b) => Math.trunc(wholeMonths(a, b) / 12));
}
/** Days until the next yearly occurrence, such as a birthday; 0 on the day. @example daysUntilAnniversary("1990-03-01", "2026-02-27T12:00:00Z") // 2 @example daysUntilAnniversary("1990-01-01", "2026-12-31") // 1 @example daysUntilAnniversary("1990-01-01", "2026-01-01") // 0 */
export function daysUntilAnniversary(
  value: MaybeDate,
  reference: DateInput
): number | null {
  return between(value, reference, (date, now) => {
    const today = dayNumber(now),
      onYear = (year: number): number =>
        utc(
          year,
          date.getUTCMonth(),
          Math.min(date.getUTCDate(), monthLength(year, date.getUTCMonth()))
        ) / DAY_MS;
    const next = onYear(now.getUTCFullYear());
    return (next < today ? onYear(now.getUTCFullYear() + 1) : next) - today;
  });
}
/** Fiscal year a date belongs to, named after the year it ends in. @example fiscalYear("2026-10-05T00:00:00Z", 10) // 2027 @example fiscalYear("2026-09-30T00:00:00Z", 10) // 2026 @example fiscalYear("2026-09-30", 13) // null */
export function fiscalYear(value: MaybeDate, startMonth = 1): number | null {
  return integer(startMonth, 1, 12)
    ? measureDate(
        value,
        date =>
          date.getUTCFullYear() +
          (startMonth > 1 && date.getUTCMonth() + 1 >= startMonth ? 1 : 0)
      )
    : null;
}
/** Fiscal quarter for a fiscal year starting in any month. @example fiscalQuarter("2026-10-05T00:00:00Z", 10) // 1 @example fiscalQuarter("2026-09-30", 0) // null */
export function fiscalQuarter(value: MaybeDate, startMonth = 1): number | null {
  return integer(startMonth, 1, 12)
    ? measureDate(
        value,
        date =>
          Math.floor(((date.getUTCMonth() + 13 - startMonth) % 12) / 3) + 1
      )
    : null;
}
/** Decade label. @example decadeLabel("1994-05-01T00:00:00Z") // "1990s" */
export function decadeLabel(value: MaybeDate): string {
  return textDate(
    value,
    date => Math.floor(date.getUTCFullYear() / 10) * 10 + 's'
  );
}
/** Percentage of the UTC day that has passed. @example dayProgress("2026-01-01T18:00:00Z") // 75 */
export function dayProgress(value: MaybeDate): number | null {
  return measureDate(value, date =>
    round(((date.getTime() - dayNumber(date) * DAY_MS) / DAY_MS) * 100, 2)
  );
}
/** Percentage of the UTC year that has passed. @example yearProgress("2026-07-02T12:00:00Z") // 50 */
export function yearProgress(value: MaybeDate): number | null {
  return measureDate(value, date => {
    const start = utc(date.getUTCFullYear(), 0);
    return round(
      ((date.getTime() - start) / (utc(date.getUTCFullYear() + 1, 0) - start)) *
        100,
      2
    );
  });
}
/** Part of the day from the UTC hour. @example partOfDay("2026-01-01T19:00:00Z") // "evening" @example partOfDay("2026-01-01T03:00:00Z") // "night" @example partOfDay("2026-01-01T13:00:00Z") // "afternoon" @example partOfDay("2026-01-01T08:00:00Z") // "morning" */
export function partOfDay(value: MaybeDate): string {
  return textDate(value, date => {
    const hour = date.getUTCHours();
    if (hour < 5 || hour >= 22) return 'night';
    return hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
  });
}
/** Meteorological season for either hemisphere. @example seasonOf("2026-07-10T00:00:00Z") // "summer" @example seasonOf("2026-07-10T00:00:00Z", "south") // "winter" */
export function seasonOf(
  value: MaybeDate,
  hemisphere: 'north' | 'south' = 'north'
): string {
  return textDate(
    value,
    date =>
      ['winter', 'spring', 'summer', 'autumn'][
        (Math.floor(((date.getUTCMonth() + 1) % 12) / 3) +
          (hemisphere === 'south' ? 2 : 0)) %
          4
      ]
  );
}
/** Western zodiac sign. @example zodiacSign("1990-08-15T00:00:00Z") // "Leo" @example zodiacSign("1990-12-31T00:00:00Z") // "Capricorn" @example zodiacSign("1990-01-20T00:00:00Z") // "Aquarius" */
export function zodiacSign(value: MaybeDate): string {
  const names = [
      'Capricorn',
      'Aquarius',
      'Pisces',
      'Aries',
      'Taurus',
      'Gemini',
      'Cancer',
      'Leo',
      'Virgo',
      'Libra',
      'Scorpio',
      'Sagittarius',
    ],
    starts = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
  return textDate(
    value,
    date =>
      names[
        (date.getUTCMonth() +
          (date.getUTCDate() >= starts[date.getUTCMonth()] ? 1 : 0)) %
          12
      ]
  );
}
/** Easter Sunday in the Gregorian calendar for the year of a date. @example easterSunday("2026-01-01T00:00:00Z") // "2026-04-05" @example easterSunday("2024-01-01T00:00:00Z") // "2024-03-31" */
export function easterSunday(value: MaybeDate): string {
  return textDate(value, date => {
    const year = date.getUTCFullYear(),
      century = Math.floor(year / 100),
      golden = year % 19;
    const epact =
      (19 * golden +
        century -
        Math.floor(century / 4) -
        Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3) +
        15) %
      30;
    const offset =
      (32 +
        2 * (century % 4) +
        2 * Math.floor((year % 100) / 4) -
        epact -
        (year % 4)) %
      7;
    const shift =
      epact +
      offset -
      7 * Math.floor((golden + 11 * epact + 22 * offset) / 451) +
      114;
    return `${pad(year, 4)}-${pad(Math.floor(shift / 31))}-${pad((shift % 31) + 1)}`;
  });
}
/** Date from an Excel serial number (1900 date system). @example fromExcelSerial(46054) // "2026-02-01T00:00:00.000Z" @example fromExcelSerial(0) // "" */
export function fromExcelSerial(value: MaybeNumber): string {
  return finite(value) && value >= 61
    ? mapDate(Math.round((value - 25569) * DAY_MS), date => date)
    : '';
}
/** Date from Unix seconds. @example fromUnixSeconds(1769904000) // "2026-02-01T00:00:00.000Z" @example fromUnixSeconds(1e20) // "" */
export function fromUnixSeconds(value: MaybeNumber): string {
  return finite(value) ? mapDate(value * 1000, date => date) : '';
}
/** Whole seconds as an ISO 8601 duration. @example isoDuration(5400) // "PT1H30M" @example isoDuration(0) // "PT0S" @example isoDuration(86400) // "P1D" @example isoDuration(-1) // "" */
export function isoDuration(value: MaybeNumber): string {
  if (!integer(value)) return '';
  const days = Math.floor(value / 86400),
    parts = [
      [Math.floor(value / 3600) % 24, 'H'],
      [Math.floor(value / 60) % 60, 'M'],
      [value % 60, 'S'],
    ];
  const time = parts
    .filter(([amount]) => amount)
    .map(part => part.join(''))
    .join('');
  return value === 0
    ? 'PT0S'
    : 'P' + (days ? days + 'D' : '') + (time ? 'T' + time : '');
}
/** Compact age of a date for feeds. @example shortTimeAgo("2026-01-01T10:00:00Z", "2026-01-01T12:30:00Z") // "2h" @example shortTimeAgo("2026-01-01", "2026-01-20") // "2w" @example shortTimeAgo("2026-01-01T00:00:00Z", "2026-01-01T00:00:20Z") // "now" @example shortTimeAgo("2026-01-01", "bad") // "" */
export function shortTimeAgo(value: MaybeDate, reference: DateInput): string {
  const seconds = between(
    value,
    reference,
    (a, b) => (b.getTime() - a.getTime()) / 1000
  );
  if (seconds === null) return '';
  const units: readonly (readonly [number, string])[] = [
    [31557600, 'y'],
    [2629800, 'mo'],
    [604800, 'w'],
    [86400, 'd'],
    [3600, 'h'],
    [60, 'm'],
  ];
  const unit = units.find(([size]) => seconds >= size);
  return unit ? Math.floor(seconds / unit[0]) + unit[1] : 'now';
}
/** Weeks of a month as rows of seven dates, Monday first, for calendar grids. @example monthGrid("2026-02-10T00:00:00Z") // [["2026-01-26", "2026-01-27", "2026-01-28", "2026-01-29", "2026-01-30", "2026-01-31", "2026-02-01"], ["2026-02-02", "2026-02-03", "2026-02-04", "2026-02-05", "2026-02-06", "2026-02-07", "2026-02-08"], ["2026-02-09", "2026-02-10", "2026-02-11", "2026-02-12", "2026-02-13", "2026-02-14", "2026-02-15"], ["2026-02-16", "2026-02-17", "2026-02-18", "2026-02-19", "2026-02-20", "2026-02-21", "2026-02-22"], ["2026-02-23", "2026-02-24", "2026-02-25", "2026-02-26", "2026-02-27", "2026-02-28", "2026-03-01"]] */
export function monthGrid(value: MaybeDate): string[][] {
  const date = toValidDate(value);
  if (!date) return [];
  const first = new Date(utc(date.getUTCFullYear(), date.getUTCMonth())),
    start = dayNumber(first) - weekdayIndex(first);
  const weeks = Math.ceil(
    (weekdayIndex(first) +
      monthLength(date.getUTCFullYear(), date.getUTCMonth())) /
      7
  );
  return Array.from({ length: weeks }, (_, week) =>
    Array.from({ length: 7 }, (_, day) =>
      isoDate((start + week * 7 + day) * DAY_MS)
    )
  );
}
/** Clock time in a time zone. @example timeInZone("2026-07-01T12:00:00Z", "Asia/Tokyo") // "21:00" @example timeInZone("2026-07-01T12:00:00Z", "Mars/Base") // "" */
export function timeInZone(value: MaybeDate, timeZone: string): string {
  if (!isText(timeZone)) return '';
  try {
    return formatted(value, 'en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
  } catch {
    return '';
  }
}
/** Approximate moon phase. @example moonPhase("2024-01-25T18:00:00Z") // "full moon" @example moonPhase("2024-01-11T12:00:00Z") // "new moon" */
export function moonPhase(value: MaybeDate): string {
  const names = [
    'new moon',
    'waxing crescent',
    'first quarter',
    'waxing gibbous',
    'full moon',
    'waning gibbous',
    'last quarter',
    'waning crescent',
  ];
  return textDate(value, date => {
    const cycle = 29.530588853,
      days = (date.getTime() - 947182440000) / DAY_MS;
    return names[
      Math.round(((((days % cycle) + cycle) % cycle) / cycle) * 8) % 8
    ];
  });
}
/** Years as a compact range for copyright lines. @example copyrightYears(2020, 2026) // "2020–2026" @example copyrightYears(2026, 2026) // "2026" @example copyrightYears(2026, 2020) // "" */
export function copyrightYears(
  value: MaybeNumber,
  currentYear: number
): string {
  if (!integer(value, 1, 9999) || !integer(currentYear, value, 9999)) return '';
  return value === currentYear ? String(value) : `${value}–${currentYear}`;
}
/** ISO 8601 duration text as seconds; years and months have no fixed length and are rejected. @example parseIsoDuration("P1DT2H30M") // 95400 @example parseIsoDuration("P2W") // 1209600 @example parseIsoDuration("P1Y") // null @example parseIsoDuration("PT") // null */
export function parseIsoDuration(
  value: string | null | undefined
): number | null {
  if (
    typeof value !== 'string' ||
    value.length > 100 ||
    !/\d[WDHMS]$/.test(value)
  )
    return null;
  const match =
    /^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(
      value
    );
  return match
    ? mapNumber(0, () =>
        [604800, 86400, 3600, 60, 1].reduce(
          (total, size, i) => total + Number(match[i + 1] ?? 0) * size,
          0
        )
      )
    : null;
}
/** UTC offset of a time zone on a date, including daylight saving. @example timeZoneOffset("2026-07-01T00:00:00Z", "America/New_York") // "GMT-04:00" @example timeZoneOffset("2026-07-01T00:00:00Z", "Mars/Base") // "" */
export function timeZoneOffset(value: MaybeDate, timeZone: string): string {
  if (!isText(timeZone)) return '';
  try {
    return textDate(
      value,
      date =>
        new Intl.DateTimeFormat('en-US', {
          timeZone,
          timeZoneName: 'longOffset',
        })
          .formatToParts(date)
          .find(part => part.type === 'timeZoneName')?.value ?? ''
    );
  } catch {
    return '';
  }
}
/** Days, hours, minutes and seconds left until a date; zeros once it has passed. @example countdownTo("2026-01-02T01:01:05Z", "2026-01-01T00:00:00Z") // { days: 1, hours: 1, minutes: 1, seconds: 5 } @example countdownTo("2026-01-01", "2026-01-02") // { days: 0, hours: 0, minutes: 0, seconds: 0 } */
export function countdownTo(
  value: MaybeDate,
  reference: DateInput
): { days: number; hours: number; minutes: number; seconds: number } | null {
  const left = between(value, reference, (target, now) =>
    Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000))
  );
  if (left === null) return null;
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor(left / 3600) % 24,
    minutes: Math.floor(left / 60) % 60,
    seconds: left % 60,
  };
}
