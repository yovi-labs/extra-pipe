import { resolveLocale } from '../../internal/intl';
import {
  clean,
  formatNumber,
  isText,
  mapNumber,
  MaybeNumber,
  MaybeNumbers,
  MaybeText,
  measureText,
  round,
} from '../../internal/transform';
import { finite, integer, numbers } from '../../internal/validation';

function localized(
  value: number,
  locale: string,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(resolveLocale(locale, 'en-US'), options).format(
    value
  );
}
const two = (value: number): string => String(value).padStart(2, '0');
const digits = (value: unknown): value is number => integer(value, 0, 12);
const ROMAN: readonly (readonly [string, number])[] = [
  ['M', 1000],
  ['CM', 900],
  ['D', 500],
  ['CD', 400],
  ['C', 100],
  ['XC', 90],
  ['L', 50],
  ['XL', 40],
  ['X', 10],
  ['IX', 9],
  ['V', 5],
  ['IV', 4],
  ['I', 1],
];

/** Roman numerals for 1 to 3999. @example romanNumeral(2026) // "MMXXVI" @example romanNumeral(4000) // "" */
export function romanNumeral(value: MaybeNumber): string {
  if (!integer(value, 1, 3999)) return '';
  let rest = value,
    result = '';
  for (const [symbol, size] of ROMAN)
    while (rest >= size) {
      result += symbol;
      rest -= size;
    }
  return result;
}
/** Number written in Roman numerals. @example romanToNumber("MCMXCIV") // 1994 @example romanToNumber("IIII") // null */
export function romanToNumber(value: MaybeText): number | null {
  return measureText(value, v => {
    const source = v.trim().toUpperCase();
    let rest = source,
      result = 0;
    for (const [symbol, size] of ROMAN)
      while (rest.startsWith(symbol)) {
        result += size;
        rest = rest.slice(symbol.length);
      }
    return rest === '' && romanNumeral(result) === source ? result : null;
  });
}
/** English ordinal number. @example ordinalNumber(22) // "22nd" @example ordinalNumber(13) // "13th" @example ordinalNumber(1.5) // "" */
export function ordinalNumber(value: MaybeNumber): string {
  if (!integer(value)) return '';
  const suffix = {
    one: 'st',
    two: 'nd',
    few: 'rd',
    many: 'th',
    zero: 'th',
    other: 'th',
  };
  return (
    value +
    suffix[new Intl.PluralRules('en', { type: 'ordinal' }).select(value)]
  );
}
/** Scientific notation. @example scientificNotation(1234500, 3) // "1.235E6" @example scientificNotation(1, -1) // "" */
export function scientificNotation(
  value: MaybeNumber,
  maximumFractionDigits = 3,
  locale = 'en-US'
): string {
  return digits(maximumFractionDigits)
    ? formatNumber(value, v =>
        localized(v, locale, { notation: 'scientific', maximumFractionDigits })
      )
    : '';
}
/** Engineering notation with exponents in steps of three. @example engineeringNotation(12345, 2) // "12.35E3" @example engineeringNotation(1, -1) // "" */
export function engineeringNotation(
  value: MaybeNumber,
  maximumFractionDigits = 3,
  locale = 'en-US'
): string {
  return digits(maximumFractionDigits)
    ? formatNumber(value, v =>
        localized(v, locale, { notation: 'engineering', maximumFractionDigits })
      )
    : '';
}
/** Metric prefix in front of a unit. @example siPrefix(2400000000, "Hz") // "2.4 GHz" @example siPrefix(0.0047, "F") // "4.7 mF" @example siPrefix(0, "V") // "0 V" */
export function siPrefix(
  value: MaybeNumber,
  unit = '',
  maximumFractionDigits = 2,
  locale = 'en-US'
): string {
  if (!isText(unit)) return '';
  if (!digits(maximumFractionDigits)) return '';
  return formatNumber(value, v => {
    const step =
      v === 0
        ? 0
        : Math.min(
            4,
            Math.max(-4, Math.floor(clean(Math.log10(Math.abs(v))) / 3))
          );
    const prefix = ['p', 'n', 'µ', 'm', '', 'k', 'M', 'G', 'T'][step + 4];
    return `${localized(clean(v / 1000 ** step), locale, { maximumFractionDigits })} ${prefix}${unit}`.trim();
  });
}
/** Accounting style, with negatives in parentheses. @example accountingNumber(-1234.5) // "(1,234.50)" @example accountingNumber(10, 0) // "10" @example accountingNumber(1, -1) // "" */
export function accountingNumber(
  value: MaybeNumber,
  fractionDigits = 2,
  locale = 'en-US'
): string {
  if (!digits(fractionDigits)) return '';
  return formatNumber(value, v => {
    const text = localized(Math.abs(v), locale, {
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    });
    return v < 0 ? `(${text})` : text;
  });
}
/** Large amounts in lakh and crore. @example lakhCrore(12500000) // "1.25 crore" @example lakhCrore(250000) // "2.5 lakh" @example lakhCrore(999) // "999" */
export function lakhCrore(
  value: MaybeNumber,
  maximumFractionDigits = 2
): string {
  if (!digits(maximumFractionDigits)) return '';
  return formatNumber(value, v => {
    const size = Math.abs(v);
    const [divisor, label] =
      size >= 1e7 ? [1e7, ' crore'] : size >= 1e5 ? [1e5, ' lakh'] : [1, ''];
    return localized(v / divisor, 'en-IN', { maximumFractionDigits }) + label;
  });
}
/** Multiplier label. @example multiplierLabel(3.25) // "3.3×" @example multiplierLabel(1, -1) // "" */
export function multiplierLabel(
  value: MaybeNumber,
  maximumFractionDigits = 1,
  locale = 'en-US'
): string {
  return digits(maximumFractionDigits)
    ? formatNumber(
        value,
        v => localized(v, locale, { maximumFractionDigits }) + '×'
      )
    : '';
}
/** Probability as "1 in N". @example oneInChance(0.05) // "1 in 20" @example oneInChance(0) // "" */
export function oneInChance(value: MaybeNumber, locale = 'en-US'): string {
  return formatNumber(value, v =>
    v > 0 && v <= 1 ? '1 in ' + localized(Math.round(1 / v), locale) : ''
  );
}
/** Text rating made of filled and empty stars. @example starRating(3.6) // "★★★★☆" @example starRating(3, 0) // "" */
export function starRating(value: MaybeNumber, maximum = 5): string {
  if (!integer(maximum, 1, 20)) return '';
  return formatNumber(value, v => {
    const filled = Math.min(maximum, Math.max(0, Math.round(v)));
    return '★'.repeat(filled) + '☆'.repeat(maximum - filled);
  });
}
/** Text progress bar for a percentage. @example progressBar(40) // "████░░░░░░" @example progressBar(40, 0) // "" */
export function progressBar(value: MaybeNumber, width = 10): string {
  if (!integer(width, 1, 200)) return '';
  return formatNumber(value, v => {
    const filled = Math.round((Math.min(100, Math.max(0, v)) / 100) * width);
    return '█'.repeat(filled) + '░'.repeat(width - filled);
  });
}
/** Tiny text chart of a series. @example sparkline([1, 5, 3, 8]) // "▁▅▃█" @example sparkline([2, 2]) // "▁▁" @example sparkline([]) // "" */
export function sparkline(value: MaybeNumbers): string {
  if (!numbers(value) || value.length === 0 || value.length > 10000) return '';
  const low = Math.min(...value),
    span = Math.max(...value) - low || 1;
  return value
    .map(v => '▁▂▃▄▅▆▇█'[Math.round(((v - low) / span) * 7)])
    .join('');
}
/** Fixed number of decimals in the reader's locale. @example fixedDecimals(1234.5, 2) // "1,234.50" @example fixedDecimals(1, 13) // "" */
export function fixedDecimals(
  value: MaybeNumber,
  fractionDigits = 2,
  locale = 'en-US'
): string {
  return digits(fractionDigits)
    ? formatNumber(value, v =>
        localized(v, locale, {
          minimumFractionDigits: fractionDigits,
          maximumFractionDigits: fractionDigits,
        })
      )
    : '';
}
/** Group digits with a separator you choose. @example groupDigits(1234567.89, " ") // "1 234 567.89" */
export function groupDigits(value: MaybeNumber, separator = ' '): string {
  if (!isText(separator)) return '';
  return formatNumber(value, v => {
    const [whole, fraction] = String(v).split('.');
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, () => separator);
    return fraction ? `${grouped}.${fraction}` : grouped;
  });
}
/** Spreadsheet column letters for a position starting at 1. @example columnLetters(28) // "AB" @example columnLetters(0) // "" */
export function columnLetters(value: MaybeNumber): string {
  if (!integer(value, 1)) return '';
  let rest = value,
    result = '';
  while (rest > 0) {
    result = String.fromCharCode(65 + ((rest - 1) % 26)) + result;
    rest = Math.floor((rest - 1) / 26);
  }
  return result;
}
/** Position of a spreadsheet column, starting at 1. @example columnNumber("AB") // 28 @example columnNumber("A1") // null */
export function columnNumber(value: MaybeText): number | null {
  return measureText(value, v =>
    /^[a-z]{1,7}$/i.test(v)
      ? [...v.toUpperCase()].reduce(
          (total, letter) => total * 26 + letter.charCodeAt(0) - 64,
          0
        )
      : null
  );
}
/** Height in centimeters as feet and inches. @example feetAndInches(180) // "5′ 11″" @example feetAndInches(182.8) // "6′ 0″" @example feetAndInches(-1) // "" */
export function feetAndInches(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const inches = Math.round(v / 2.54);
    return v < 0 ? '' : `${Math.floor(inches / 12)}′ ${inches % 12}″`;
  });
}
/** Weight in kilograms as pounds and ounces. @example poundsAndOunces(3.4) // "7 lb 8 oz" @example poundsAndOunces(-1) // "" */
export function poundsAndOunces(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const ounces = Math.round(v / 0.028349523125);
    return v < 0 || v > 1e12
      ? ''
      : `${Math.floor(ounces / 16)} lb ${ounces % 16} oz`;
  });
}
/** Weight in kilograms as stones and pounds. @example stonesAndPounds(70) // "11 st 0 lb" @example stonesAndPounds(-1) // "" */
export function stonesAndPounds(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const pounds = Math.round(v / 0.45359237);
    return v < 0 || v > 1e12
      ? ''
      : `${Math.floor(pounds / 14)} st ${pounds % 14} lb`;
  });
}
/** Seconds as a clock, adding hours only when needed. @example secondsToClock(3725) // "1:02:05" @example secondsToClock(65) // "1:05" @example secondsToClock(-65) // "-1:05" */
export function secondsToClock(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const total = Math.floor(Math.abs(v)),
      hours = Math.floor(total / 3600),
      minutes = Math.floor(total / 60) % 60;
    return (
      (v < 0 ? '-' : '') +
      (hours ? `${hours}:${two(minutes)}` : minutes) +
      ':' +
      two(total % 60)
    );
  });
}
/** Clock text such as 1:02:05 or 2:05 as seconds. @example clockToSeconds("1:02:05") // 3725 @example clockToSeconds("1:75") // null */
export function clockToSeconds(value: MaybeText): number | null {
  return measureText(value, v => {
    const match = /^(?:(\d{1,6}):)?(\d{1,2}):([0-5]\d)$/.exec(v.trim());
    if (!match || (match[1] && Number(match[2]) > 59)) return null;
    return (
      Number(match[1] ?? 0) * 3600 + Number(match[2]) * 60 + Number(match[3])
    );
  });
}
/** Milliseconds as a stopwatch reading. @example stopwatch(83450) // "01:23.45" @example stopwatch(-1) // "" */
export function stopwatch(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const centiseconds = Math.floor(v / 10);
    return v < 0
      ? ''
      : `${two(Math.floor(centiseconds / 6000))}:${two(Math.floor(centiseconds / 100) % 60)}.${two(centiseconds % 100)}`;
  });
}
/** Minutes as short hours and minutes. @example hoursAndMinutes(135) // "2h 15m" @example hoursAndMinutes(45) // "45m" @example hoursAndMinutes(120) // "2h" @example hoursAndMinutes(-1) // "" */
export function hoursAndMinutes(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const total = Math.round(v),
      hours = Math.floor(total / 60),
      minutes = total % 60;
    if (v < 0) return '';
    return [hours && `${hours}h`, (minutes || !hours) && `${minutes}m`]
      .filter(Boolean)
      .join(' ');
  });
}
/** Decimal hours from a timesheet as a clock. @example decimalHoursToClock(7.75) // "7:45" @example decimalHoursToClock(-1) // "" */
export function decimalHoursToClock(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const minutes = Math.round(v * 60);
    return v < 0 || v > 1e12
      ? ''
      : `${Math.floor(minutes / 60)}:${two(minutes % 60)}`;
  });
}
/** Clock text such as 7:45 as decimal hours. @example clockToDecimalHours("7:45") // 7.75 @example clockToDecimalHours("7:60") // null */
export function clockToDecimalHours(value: MaybeText): number | null {
  return measureText(value, v => {
    const match = /^(\d{1,6}):([0-5]\d)$/.exec(v.trim());
    return match ? round(Number(match[1]) + Number(match[2]) / 60, 4) : null;
  });
}
/** Badge count with an upper limit. @example cappedCount(120) // "99+" @example cappedCount(7) // "7" @example cappedCount(7, -1) // "" */
export function cappedCount(value: MaybeNumber, maximum = 99): string {
  return integer(value) && integer(maximum)
    ? value > maximum
      ? maximum + '+'
      : String(value)
    : '';
}
/** Count with the matching singular or plural word. @example countLabel(3, "file") // "3 files" @example countLabel(1, "file") // "1 file" @example countLabel(2, "child", "children") // "2 children" */
export function countLabel(
  value: MaybeNumber,
  singular: string,
  plural = '',
  locale = 'en-US'
): string {
  if (!isText(singular) || !isText(plural)) return '';
  return formatNumber(
    value,
    v => `${localized(v, locale)} ${Math.abs(v) === 1 ? singular : plural || singular + 's'}`
  );
}
/** Percentage that never rounds a small share to zero. @example smallPercent(0.4) // "<1%" @example smallPercent(42.4) // "42%" @example smallPercent(99.7) // ">99%" @example smallPercent(-5) // "-5%" */
export function smallPercent(value: MaybeNumber): string {
  return formatNumber(value, v => {
    if (v > 0 && v < 1) return '<1%';
    return v > 99 && v < 100 ? '>99%' : Math.round(v) + '%';
  });
}
/** Signed change in percentage points. @example percentagePoints(2.5) // "+2.5 pp" @example percentagePoints(1, -1) // "" */
export function percentagePoints(
  value: MaybeNumber,
  maximumFractionDigits = 1,
  locale = 'en-US'
): string {
  return digits(maximumFractionDigits)
    ? formatNumber(
        value,
        v =>
          localized(v, locale, {
            maximumFractionDigits,
            signDisplay: 'exceptZero',
          }) + ' pp'
      )
    : '';
}
/** Arrow showing the direction of a change. @example trendArrow(-3) // "▼" @example trendArrow(3) // "▲" @example trendArrow(0) // "■" */
export function trendArrow(value: MaybeNumber): string {
  return formatNumber(value, v => (v > 0 ? '▲' : v < 0 ? '▼' : '■'));
}
/** Simplified aspect ratio of a width and height. @example aspectRatio(1920, 1080) // "16:9" @example aspectRatio(1920, 0) // "" */
export function aspectRatio(value: MaybeNumber, height: number): string {
  if (!integer(value, 1) || !integer(height, 1)) return '';
  let [a, b] = [value, height];
  while (b) [a, b] = [b, a % b];
  return `${value / a}:${height / a}`;
}
/** Image size in megapixels from width and height. @example megapixels(4000, 3000) // 12 @example megapixels(4000, -1) // null */
export function megapixels(value: MaybeNumber, height: number): number | null {
  return finite(height) && height >= 0
    ? mapNumber(value, v => (v < 0 ? null : round((v * height) / 1e6, 1)))
    : null;
}
/** Medal for the first three places, then the number. @example medalRank(1) // "🥇" @example medalRank(4) // "4" @example medalRank(0) // "" */
export function medalRank(value: MaybeNumber): string {
  return integer(value, 1)
    ? (['🥇', '🥈', '🥉'][value - 1] ?? String(value))
    : '';
}
/** Metric distance in meters or kilometers. @example distanceLabel(1540) // "1.5 km" @example distanceLabel(850) // "850 m" @example distanceLabel(-1) // "" */
export function distanceLabel(value: MaybeNumber, locale = 'en-US'): string {
  return formatNumber(value, v => {
    if (v < 0) return '';
    const far = Math.round(v) >= 1000;
    return localized(far ? v / 1000 : v, locale, {
      style: 'unit',
      unit: far ? 'kilometer' : 'meter',
      maximumFractionDigits: far ? 1 : 0,
    });
  });
}
/** Metric weight in grams or kilograms. @example weightLabel(2500) // "2.5 kg" @example weightLabel(250) // "250 g" @example weightLabel(-1) // "" */
export function weightLabel(value: MaybeNumber, locale = 'en-US'): string {
  return formatNumber(value, v => {
    if (v < 0) return '';
    const heavy = Math.round(v) >= 1000;
    return localized(heavy ? v / 1000 : v, locale, {
      style: 'unit',
      unit: heavy ? 'kilogram' : 'gram',
      maximumFractionDigits: heavy ? 1 : 0,
    });
  });
}
/** Playing time from audio or video seconds. @example runtimeLabel(8130) // "2 h 15 min" @example runtimeLabel(300) // "5 min" @example runtimeLabel(-1) // "" */
export function runtimeLabel(value: MaybeNumber): string {
  return formatNumber(value, v => {
    const total = Math.floor(v / 60),
      hours = Math.floor(total / 60);
    return v < 0 ? '' : (hours ? `${hours} h ` : '') + `${total % 60} min`;
  });
}
