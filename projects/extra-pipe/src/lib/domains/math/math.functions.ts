import {
  clean,
  convertWith,
  mapInteger,
  mapNumber,
  MaybeNumber,
  round,
} from '../../internal/transform';
import { finite, integer, numbers } from '../../internal/validation';

const RADIANS = Math.PI / 180;

/** Distance from zero, without the sign. @example absolute(-4.5) // 4.5 */
export function absolute(value: MaybeNumber): number | null {
  return mapNumber(value, Math.abs);
}
/** Raise a number to a power. @example power(2, 10) // 1024 @example power(-8, 0.5) // null */
export function power(value: MaybeNumber, exponent: number): number | null {
  return finite(exponent) ? mapNumber(value, v => v ** exponent) : null;
}
/** Square root of a nonnegative number. @example squareRoot(144) // 12 @example squareRoot(-1) // null */
export function squareRoot(value: MaybeNumber): number | null {
  return mapNumber(value, Math.sqrt);
}
/** Cube root, including negative numbers. @example cubeRoot(-27) // -3 */
export function cubeRoot(value: MaybeNumber): number | null {
  return mapNumber(value, Math.cbrt);
}
/** One divided by the value. @example reciprocal(8) // 0.125 @example reciprocal(0) // null */
export function reciprocal(value: MaybeNumber): number | null {
  return mapNumber(value, v => 1 / v);
}
/** Logarithm in any base, 10 by default. @example logarithm(1000) // 3 @example logarithm(8, 2) // 3 @example logarithm(8, 1) // null */
export function logarithm(value: MaybeNumber, base = 10): number | null {
  if (!finite(base) || base <= 0 || base === 1) return null;
  return mapNumber(value, v => {
    if (v <= 0) return null;
    if (base === 10) return Math.log10(v);
    return base === 2 ? Math.log2(v) : clean(Math.log(v) / Math.log(base));
  });
}
/** Sine of an angle in degrees. @example sineOfDegrees(30) // 0.5 */
export function sineOfDegrees(value: MaybeNumber): number | null {
  return mapNumber(value, v => round(Math.sin((v % 360) * RADIANS), 12));
}
/** Cosine of an angle in degrees. @example cosineOfDegrees(60) // 0.5 */
export function cosineOfDegrees(value: MaybeNumber): number | null {
  return mapNumber(value, v => round(Math.cos((v % 360) * RADIANS), 12));
}
/** Tangent of an angle in degrees; undefined at 90° and 270°. @example tangentOfDegrees(45) // 1 @example tangentOfDegrees(90) // null */
export function tangentOfDegrees(value: MaybeNumber): number | null {
  return mapNumber(value, v =>
    Math.abs(v % 180) === 90 ? null : round(Math.tan((v % 360) * RADIANS), 12)
  );
}
/** Round down to a number of decimals. @example floorTo(12.349, 2) // 12.34 @example floorTo(1, 13) // null */
export function floorTo(value: MaybeNumber, precision = 0): number | null {
  return integer(precision, 0, 12)
    ? mapNumber(value, v =>
        clean(Math.floor(clean(v * 10 ** precision)) / 10 ** precision)
      )
    : null;
}
/** Round up to a number of decimals. @example ceilTo(12.341, 2) // 12.35 @example ceilTo(1, -1) // null */
export function ceilTo(value: MaybeNumber, precision = 0): number | null {
  return integer(precision, 0, 12)
    ? mapNumber(value, v =>
        clean(Math.ceil(clean(v * 10 ** precision)) / 10 ** precision)
      )
    : null;
}
/** Cut decimals without rounding. @example truncateTo(-1.999, 1) // -1.9 @example truncateTo(1, 13) // null */
export function truncateTo(value: MaybeNumber, precision = 0): number | null {
  return integer(precision, 0, 12)
    ? mapNumber(value, v =>
        clean(Math.trunc(clean(v * 10 ** precision)) / 10 ** precision)
      )
    : null;
}
/** Round to a number of significant digits. @example roundToSignificant(123456, 3) // 123000 @example roundToSignificant(1, 0) // null */
export function roundToSignificant(
  value: MaybeNumber,
  digits = 3
): number | null {
  return integer(digits, 1, 21)
    ? mapNumber(value, v => Number(v.toPrecision(digits)))
    : null;
}
/** Banker's rounding: exact halves go to the even neighbour. @example roundHalfEven(2.5) // 2 @example roundHalfEven(0.375, 2) // 0.38 @example roundHalfEven(1, 13) // null */
export function roundHalfEven(
  value: MaybeNumber,
  precision = 0
): number | null {
  if (!integer(precision, 0, 12)) return null;
  return mapNumber(value, v => {
    const scaled = clean(v * 10 ** precision),
      lower = Math.floor(scaled),
      gap = clean(scaled - lower);
    const up = gap > 0.5 || (gap === 0.5 && lower % 2 !== 0);
    return clean((up ? lower + 1 : lower) / 10 ** precision);
  });
}
/** Round down to the nearest multiple of a step. @example floorToStep(47, 15) // 45 @example floorToStep(47, 0) // null */
export function floorToStep(value: MaybeNumber, step: number): number | null {
  return finite(step) && step > 0
    ? mapNumber(value, v => clean(Math.floor(clean(v / step)) * step))
    : null;
}
/** Round up to the nearest multiple of a step. @example ceilToStep(47, 15) // 60 @example ceilToStep(47, -1) // null */
export function ceilToStep(value: MaybeNumber, step: number): number | null {
  return finite(step) && step > 0
    ? mapNumber(value, v => clean(Math.ceil(clean(v / step)) * step))
    : null;
}
/** Remainder that takes the sign of the divisor, so -1 modulo 7 is 6. @example modulo(-1, 7) // 6 @example modulo(1, 0) // null */
export function modulo(value: MaybeNumber, divisor: number): number | null {
  return finite(divisor)
    ? mapNumber(value, v => ((v % divisor) + divisor) % divisor)
    : null;
}
/** Decimal part of a number, keeping its sign. @example fractionalPart(3.75) // 0.75 */
export function fractionalPart(value: MaybeNumber): number | null {
  return mapNumber(value, v => clean(v - Math.trunc(v)));
}
/** Raise a number to a minimum. @example atLeast(-3, 0) // 0 @example atLeast(5, 0) // 5 */
export function atLeast(value: MaybeNumber, minimum: number): number | null {
  return finite(minimum) ? mapNumber(value, v => Math.max(minimum, v)) : null;
}
/** Limit a number to a maximum. @example atMost(120, 100) // 100 @example atMost(5, 100) // 5 */
export function atMost(value: MaybeNumber, maximum: number): number | null {
  return finite(maximum) ? mapNumber(value, v => Math.min(maximum, v)) : null;
}
/** Whether an integer is even. @example isEven(4) // true @example isEven(1.5) // false */
export function isEven(value: MaybeNumber): boolean {
  return finite(value) && value % 2 === 0;
}
/** Whether an integer is odd. @example isOdd(-3) // true @example isOdd(1.5) // false */
export function isOdd(value: MaybeNumber): boolean {
  return finite(value) && Math.abs(value % 2) === 1;
}
/** Whether a number divides evenly. @example isDivisibleBy(12, 4) // true @example isDivisibleBy(12, 0) // false */
export function isDivisibleBy(value: MaybeNumber, divisor: number): boolean {
  return finite(value) && finite(divisor) && value % divisor === 0;
}
/** Whether a number lies inside an inclusive range. @example isBetween(18, 18, 65) // true @example isBetween(17, 18, 65) // false */
export function isBetween(
  value: MaybeNumber,
  minimum: number,
  maximum: number
): boolean {
  if (!finite(minimum) || !finite(maximum)) return false;
  return finite(value) && value >= minimum && value <= maximum;
}
/** Whether a number is within a tolerance of a target. @example isCloseTo(9.98, 10, 0.05) // true @example isCloseTo(9, 10) // false */
export function isCloseTo(
  value: MaybeNumber,
  target: number,
  tolerance = 0.01
): boolean {
  if (!finite(target) || !finite(tolerance)) return false;
  return finite(value) && Math.abs(clean(value - target)) <= tolerance;
}
function prime(value: number): boolean {
  if (value < 2 || (value > 2 && value % 2 === 0)) return false;
  for (let factor = 3; factor * factor <= value; factor += 2)
    if (value % factor === 0) return false;
  return true;
}
/** Whether an integer up to 1,000,000,000,000 is prime. @example isPrime(97) // true @example isPrime(91) // false @example isPrime(1) // false */
export function isPrime(value: MaybeNumber): boolean {
  return integer(value, 0, 1e12) && prime(value);
}
/** Smallest prime above a number. @example nextPrime(14) // 17 */
export function nextPrime(value: MaybeNumber): number | null {
  return mapInteger(
    value,
    v => {
      let candidate = v + 1;
      while (!prime(candidate)) candidate++;
      return candidate;
    },
    0,
    1e10
  );
}
/** Prime factors in ascending order, repeated as needed. @example primeFactors(360) // [2, 2, 2, 3, 3, 5] @example primeFactors(7) // [7] */
export function primeFactors(value: MaybeNumber): number[] {
  const factors: number[] = [];
  if (!integer(value, 2, 1e12)) return factors;
  let rest = value;
  for (let factor = 2; factor * factor <= rest; factor++)
    while (rest % factor === 0) {
      factors.push(factor);
      rest /= factor;
    }
  if (rest > 1) factors.push(rest);
  return factors;
}
/** Every positive divisor in ascending order. @example divisorsOf(12) // [1, 2, 3, 4, 6, 12] @example divisorsOf(9) // [1, 3, 9] */
export function divisorsOf(value: MaybeNumber): number[] {
  const low: number[] = [],
    high: number[] = [];
  if (!integer(value, 1, 1e10)) return low;
  for (let i = 1; i * i <= value; i++)
    if (value % i === 0) {
      low.push(i);
      if (i * i !== value) high.unshift(value / i);
    }
  return [...low, ...high];
}
/** Whether an integer is a perfect square. @example isPerfectSquare(49) // true @example isPerfectSquare(50) // false */
export function isPerfectSquare(value: MaybeNumber): boolean {
  return integer(value) && Number.isInteger(Math.sqrt(value));
}
/** Whether an integer is a power of two. @example isPowerOfTwo(64) // true @example isPowerOfTwo(0) // false */
export function isPowerOfTwo(value: MaybeNumber): boolean {
  return (
    integer(value, 1) &&
    Number.isInteger(Math.log2(value)) &&
    2 ** Math.log2(value) === value
  );
}
/** Product of all whole numbers up to n, for n up to 170. @example factorial(5) // 120 @example factorial(0) // 1 */
export function factorial(value: MaybeNumber): number | null {
  return mapInteger(
    value,
    v => {
      let result = 1;
      for (let i = 2; i <= v; i++) result *= i;
      return result;
    },
    0,
    170
  );
}
/** Fibonacci number at a position from 0 to 78. @example fibonacci(10) // 55 @example fibonacci(0) // 0 */
export function fibonacci(value: MaybeNumber): number | null {
  return mapInteger(
    value,
    v => {
      let [a, b] = [0, 1];
      for (let i = 0; i < v; i++) [a, b] = [b, a + b];
      return a;
    },
    0,
    78
  );
}
/** Ways to choose items when order does not matter. @example combinations(5, 2) // 10 @example combinations(2, 5) // 0 @example combinations(5, -1) // null */
export function combinations(
  value: MaybeNumber,
  chosen: number
): number | null {
  if (!integer(chosen, 0, 1000)) return null;
  return mapInteger(
    value,
    v => {
      if (chosen > v) return 0;
      let result = 1;
      for (let i = 1; i <= Math.min(chosen, v - chosen); i++)
        result = (result * (v - i + 1)) / i;
      return Math.round(result);
    },
    0,
    1000
  );
}
/** Ways to arrange items when order matters. @example permutations(5, 2) // 20 @example permutations(5, 1.5) // null */
export function permutations(
  value: MaybeNumber,
  chosen: number
): number | null {
  if (!integer(chosen, 0, 170)) return null;
  return mapInteger(
    value,
    v => {
      let result = 1;
      for (let i = 0; i < chosen; i++) result *= v - i;
      return result;
    },
    0,
    1000
  );
}
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
/** Largest whole number dividing both values. @example greatestCommonDivisor(48, 36) // 12 @example greatestCommonDivisor(48, 1.5) // null */
export function greatestCommonDivisor(
  value: MaybeNumber,
  other: number
): number | null {
  return integer(other) ? mapInteger(value, v => gcd(v, other)) : null;
}
/** Smallest whole number both values divide. @example leastCommonMultiple(4, 6) // 12 @example leastCommonMultiple(4, 0) // null */
export function leastCommonMultiple(
  value: MaybeNumber,
  other: number
): number | null {
  return integer(other, 1)
    ? mapInteger(value, v => (v / gcd(v, other)) * other, 1)
    : null;
}
/** Sum of the decimal digits of a whole number. @example digitSum(2048) // 14 */
export function digitSum(value: MaybeNumber): number | null {
  return mapInteger(value, v =>
    String(v)
      .split('')
      .reduce((sum, digit) => sum + Number(digit), 0)
  );
}
/** Number of decimal digits in a whole number. @example digitCount(2048) // 4 */
export function digitCount(value: MaybeNumber): number | null {
  return mapInteger(value, v => String(v).length);
}
/** Repeat the digit sum until one digit remains. @example digitalRoot(9875) // 2 @example digitalRoot(0) // 0 */
export function digitalRoot(value: MaybeNumber): number | null {
  return mapInteger(value, v => (v === 0 ? 0 : 1 + ((v - 1) % 9)));
}
/** Value at a fraction between the input and an end value. @example interpolate(10, 20, 0.25) // 12.5 @example interpolate(10, NaN, 0.5) // null */
export function interpolate(
  value: MaybeNumber,
  end: number,
  fraction: number
): number | null {
  if (!finite(end) || !finite(fraction)) return null;
  return convertWith(value, v => v + (end - v) * fraction);
}
/** Map a number from one range to another. @example rescale(5, 0, 10, 0, 100) // 50 @example rescale(5, 1, 1, 0, 100) // null */
export function rescale(
  value: MaybeNumber,
  fromMinimum: number,
  fromMaximum: number,
  toMinimum: number,
  toMaximum: number
): number | null {
  if (
    !finite(fromMinimum) ||
    !finite(fromMaximum) ||
    !finite(toMinimum) ||
    !finite(toMaximum)
  )
    return null;
  return convertWith(
    value,
    v =>
      toMinimum +
      ((v - fromMinimum) / (fromMaximum - fromMinimum)) *
        (toMaximum - toMinimum)
  );
}
/** Wrap a number around a half-open range, like hours on a clock. @example wrapAround(25, 0, 24) // 1 @example wrapAround(-1, 0, 24) // 23 @example wrapAround(1, 5, 5) // null */
export function wrapAround(
  value: MaybeNumber,
  minimum: number,
  maximum: number
): number | null {
  if (!finite(minimum) || !finite(maximum)) return null;
  const span = maximum - minimum;
  return span > 0
    ? mapNumber(value, v => minimum + ((((v - minimum) % span) + span) % span))
    : null;
}
/** Closest number from a list; ties keep the first. @example nearestOf(37, [25, 40, 50]) // 40 @example nearestOf(37, []) // null */
export function nearestOf(
  value: MaybeNumber,
  options: readonly number[]
): number | null {
  if (!numbers(options) || options.length === 0) return null;
  return mapNumber(value, v =>
    options.reduce((best, option) =>
      Math.abs(option - v) < Math.abs(best - v) ? option : best
    )
  );
}
/** Share of a total as a percentage. @example percentOf(30, 120) // 25 @example percentOf(30, 0) // null */
export function percentOf(
  value: MaybeNumber,
  total: number,
  precision?: number
): number | null {
  if (!finite(total)) return null;
  return convertWith(value, v => (v / total) * 100, precision);
}
/** Take a percentage of a number. @example takePercent(80, 15) // 12 @example takePercent(80, NaN) // null */
export function takePercent(
  value: MaybeNumber,
  percent: number,
  precision?: number
): number | null {
  if (!finite(percent)) return null;
  return convertWith(value, v => (v * percent) / 100, precision);
}
/** Increase, or decrease with a negative number, by a percentage. @example changeByPercent(200, -10) // 180 @example changeByPercent(200, 5) // 210 */
export function changeByPercent(
  value: MaybeNumber,
  percent: number,
  precision?: number
): number | null {
  if (!finite(percent)) return null;
  return convertWith(value, v => v * (1 + percent / 100), precision);
}
/** Longest side of a right triangle. @example hypotenuse(3, 4) // 5 */
export function hypotenuse(
  value: MaybeNumber,
  otherSide: number,
  precision?: number
): number | null {
  if (!finite(otherSide)) return null;
  return convertWith(value, v => Math.hypot(v, otherSide), precision);
}
/** Area of a circle from its radius. @example circleArea(2, 2) // 12.57 @example circleArea(-1) // null */
export function circleArea(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v < 0 ? null : Math.PI * v * v), precision);
}
/** Distance around a circle from its radius. @example circumference(5, 2) // 31.42 @example circumference(-1) // null */
export function circumference(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v < 0 ? null : 2 * Math.PI * v), precision);
}
/** Volume of a sphere from its radius. @example sphereVolume(3, 2) // 113.1 @example sphereVolume(-1) // null */
export function sphereVolume(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(
    value,
    v => (v < 0 ? null : (4 / 3) * Math.PI * v ** 3),
    precision
  );
}
/** Volume of a cylinder from its radius and height. @example cylinderVolume(2, 5, 2) // 62.83 @example cylinderVolume(-1, 5) // null */
export function cylinderVolume(
  value: MaybeNumber,
  height: number,
  precision?: number
): number | null {
  if (!finite(height)) return null;
  return convertWith(
    value,
    v => (v < 0 || height < 0 ? null : Math.PI * v * v * height),
    precision
  );
}
