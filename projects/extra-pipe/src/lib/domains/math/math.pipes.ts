// Generated from math.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumber } from '../../internal/transform';
import {
  absolute,
  power,
  squareRoot,
  cubeRoot,
  reciprocal,
  logarithm,
  sineOfDegrees,
  cosineOfDegrees,
  tangentOfDegrees,
  floorTo,
  ceilTo,
  truncateTo,
  roundToSignificant,
  roundHalfEven,
  floorToStep,
  ceilToStep,
  modulo,
  fractionalPart,
  atLeast,
  atMost,
  isEven,
  isOdd,
  isDivisibleBy,
  isBetween,
  isCloseTo,
  isPrime,
  nextPrime,
  primeFactors,
  divisorsOf,
  isPerfectSquare,
  isPowerOfTwo,
  factorial,
  fibonacci,
  combinations,
  permutations,
  greatestCommonDivisor,
  leastCommonMultiple,
  digitSum,
  digitCount,
  digitalRoot,
  interpolate,
  rescale,
  wrapAround,
  nearestOf,
  percentOf,
  takePercent,
  changeByPercent,
  hypotenuse,
  circleArea,
  circumference,
  sphereVolume,
  cylinderVolume,
} from './math.functions';
/** Distance from zero, without the sign. */
@Pipe({ name: 'absolute', standalone: true, pure: true })
export class AbsolutePipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return absolute(value);
  }
}
/** Raise a number to a power. */
@Pipe({ name: 'power', standalone: true, pure: true })
export class PowerPipe implements PipeTransform {
  transform(value: MaybeNumber, exponent: number): number | null {
    return power(value, exponent);
  }
}
/** Square root of a nonnegative number. */
@Pipe({ name: 'squareRoot', standalone: true, pure: true })
export class SquareRootPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return squareRoot(value);
  }
}
/** Cube root, including negative numbers. */
@Pipe({ name: 'cubeRoot', standalone: true, pure: true })
export class CubeRootPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return cubeRoot(value);
  }
}
/** One divided by the value. */
@Pipe({ name: 'reciprocal', standalone: true, pure: true })
export class ReciprocalPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return reciprocal(value);
  }
}
/** Logarithm in any base, 10 by default. */
@Pipe({ name: 'logarithm', standalone: true, pure: true })
export class LogarithmPipe implements PipeTransform {
  transform(value: MaybeNumber, base = 10): number | null {
    return logarithm(value, base);
  }
}
/** Sine of an angle in degrees. */
@Pipe({ name: 'sineOfDegrees', standalone: true, pure: true })
export class SineOfDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return sineOfDegrees(value);
  }
}
/** Cosine of an angle in degrees. */
@Pipe({ name: 'cosineOfDegrees', standalone: true, pure: true })
export class CosineOfDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return cosineOfDegrees(value);
  }
}
/** Tangent of an angle in degrees; undefined at 90° and 270°. */
@Pipe({ name: 'tangentOfDegrees', standalone: true, pure: true })
export class TangentOfDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return tangentOfDegrees(value);
  }
}
/** Round down to a number of decimals. */
@Pipe({ name: 'floorTo', standalone: true, pure: true })
export class FloorToPipe implements PipeTransform {
  transform(value: MaybeNumber, precision = 0): number | null {
    return floorTo(value, precision);
  }
}
/** Round up to a number of decimals. */
@Pipe({ name: 'ceilTo', standalone: true, pure: true })
export class CeilToPipe implements PipeTransform {
  transform(value: MaybeNumber, precision = 0): number | null {
    return ceilTo(value, precision);
  }
}
/** Cut decimals without rounding. */
@Pipe({ name: 'truncateTo', standalone: true, pure: true })
export class TruncateToPipe implements PipeTransform {
  transform(value: MaybeNumber, precision = 0): number | null {
    return truncateTo(value, precision);
  }
}
/** Round to a number of significant digits. */
@Pipe({ name: 'roundToSignificant', standalone: true, pure: true })
export class RoundToSignificantPipe implements PipeTransform {
  transform(value: MaybeNumber, digits = 3): number | null {
    return roundToSignificant(value, digits);
  }
}
/** Banker's rounding: exact halves go to the even neighbour. */
@Pipe({ name: 'roundHalfEven', standalone: true, pure: true })
export class RoundHalfEvenPipe implements PipeTransform {
  transform(value: MaybeNumber, precision = 0): number | null {
    return roundHalfEven(value, precision);
  }
}
/** Round down to the nearest multiple of a step. */
@Pipe({ name: 'floorToStep', standalone: true, pure: true })
export class FloorToStepPipe implements PipeTransform {
  transform(value: MaybeNumber, step: number): number | null {
    return floorToStep(value, step);
  }
}
/** Round up to the nearest multiple of a step. */
@Pipe({ name: 'ceilToStep', standalone: true, pure: true })
export class CeilToStepPipe implements PipeTransform {
  transform(value: MaybeNumber, step: number): number | null {
    return ceilToStep(value, step);
  }
}
/** Remainder that takes the sign of the divisor, so -1 modulo 7 is 6. */
@Pipe({ name: 'modulo', standalone: true, pure: true })
export class ModuloPipe implements PipeTransform {
  transform(value: MaybeNumber, divisor: number): number | null {
    return modulo(value, divisor);
  }
}
/** Decimal part of a number, keeping its sign. */
@Pipe({ name: 'fractionalPart', standalone: true, pure: true })
export class FractionalPartPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return fractionalPart(value);
  }
}
/** Raise a number to a minimum. */
@Pipe({ name: 'atLeast', standalone: true, pure: true })
export class AtLeastPipe implements PipeTransform {
  transform(value: MaybeNumber, minimum: number): number | null {
    return atLeast(value, minimum);
  }
}
/** Limit a number to a maximum. */
@Pipe({ name: 'atMost', standalone: true, pure: true })
export class AtMostPipe implements PipeTransform {
  transform(value: MaybeNumber, maximum: number): number | null {
    return atMost(value, maximum);
  }
}
/** Whether an integer is even. */
@Pipe({ name: 'isEven', standalone: true, pure: true })
export class IsEvenPipe implements PipeTransform {
  transform(value: MaybeNumber): boolean {
    return isEven(value);
  }
}
/** Whether an integer is odd. */
@Pipe({ name: 'isOdd', standalone: true, pure: true })
export class IsOddPipe implements PipeTransform {
  transform(value: MaybeNumber): boolean {
    return isOdd(value);
  }
}
/** Whether a number divides evenly. */
@Pipe({ name: 'isDivisibleBy', standalone: true, pure: true })
export class IsDivisibleByPipe implements PipeTransform {
  transform(value: MaybeNumber, divisor: number): boolean {
    return isDivisibleBy(value, divisor);
  }
}
/** Whether a number lies inside an inclusive range. */
@Pipe({ name: 'isBetween', standalone: true, pure: true })
export class IsBetweenPipe implements PipeTransform {
  transform(value: MaybeNumber, minimum: number, maximum: number): boolean {
    return isBetween(value, minimum, maximum);
  }
}
/** Whether a number is within a tolerance of a target. */
@Pipe({ name: 'isCloseTo', standalone: true, pure: true })
export class IsCloseToPipe implements PipeTransform {
  transform(value: MaybeNumber, target: number, tolerance = 0.01): boolean {
    return isCloseTo(value, target, tolerance);
  }
}
/** Whether an integer up to 1,000,000,000,000 is prime. */
@Pipe({ name: 'isPrime', standalone: true, pure: true })
export class IsPrimePipe implements PipeTransform {
  transform(value: MaybeNumber): boolean {
    return isPrime(value);
  }
}
/** Smallest prime above a number. */
@Pipe({ name: 'nextPrime', standalone: true, pure: true })
export class NextPrimePipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return nextPrime(value);
  }
}
/** Prime factors in ascending order, repeated as needed. */
@Pipe({ name: 'primeFactors', standalone: true, pure: true })
export class PrimeFactorsPipe implements PipeTransform {
  transform(value: MaybeNumber): number[] {
    return primeFactors(value);
  }
}
/** Every positive divisor in ascending order. */
@Pipe({ name: 'divisorsOf', standalone: true, pure: true })
export class DivisorsOfPipe implements PipeTransform {
  transform(value: MaybeNumber): number[] {
    return divisorsOf(value);
  }
}
/** Whether an integer is a perfect square. */
@Pipe({ name: 'isPerfectSquare', standalone: true, pure: true })
export class IsPerfectSquarePipe implements PipeTransform {
  transform(value: MaybeNumber): boolean {
    return isPerfectSquare(value);
  }
}
/** Whether an integer is a power of two. */
@Pipe({ name: 'isPowerOfTwo', standalone: true, pure: true })
export class IsPowerOfTwoPipe implements PipeTransform {
  transform(value: MaybeNumber): boolean {
    return isPowerOfTwo(value);
  }
}
/** Product of all whole numbers up to n, for n up to 170. */
@Pipe({ name: 'factorial', standalone: true, pure: true })
export class FactorialPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return factorial(value);
  }
}
/** Fibonacci number at a position from 0 to 78. */
@Pipe({ name: 'fibonacci', standalone: true, pure: true })
export class FibonacciPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return fibonacci(value);
  }
}
/** Ways to choose items when order does not matter. */
@Pipe({ name: 'combinations', standalone: true, pure: true })
export class CombinationsPipe implements PipeTransform {
  transform(value: MaybeNumber, chosen: number): number | null {
    return combinations(value, chosen);
  }
}
/** Ways to arrange items when order matters. */
@Pipe({ name: 'permutations', standalone: true, pure: true })
export class PermutationsPipe implements PipeTransform {
  transform(value: MaybeNumber, chosen: number): number | null {
    return permutations(value, chosen);
  }
}
/** Largest whole number dividing both values. */
@Pipe({ name: 'greatestCommonDivisor', standalone: true, pure: true })
export class GreatestCommonDivisorPipe implements PipeTransform {
  transform(value: MaybeNumber, other: number): number | null {
    return greatestCommonDivisor(value, other);
  }
}
/** Smallest whole number both values divide. */
@Pipe({ name: 'leastCommonMultiple', standalone: true, pure: true })
export class LeastCommonMultiplePipe implements PipeTransform {
  transform(value: MaybeNumber, other: number): number | null {
    return leastCommonMultiple(value, other);
  }
}
/** Sum of the decimal digits of a whole number. */
@Pipe({ name: 'digitSum', standalone: true, pure: true })
export class DigitSumPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return digitSum(value);
  }
}
/** Number of decimal digits in a whole number. */
@Pipe({ name: 'digitCount', standalone: true, pure: true })
export class DigitCountPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return digitCount(value);
  }
}
/** Repeat the digit sum until one digit remains. */
@Pipe({ name: 'digitalRoot', standalone: true, pure: true })
export class DigitalRootPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return digitalRoot(value);
  }
}
/** Value at a fraction between the input and an end value. */
@Pipe({ name: 'interpolate', standalone: true, pure: true })
export class InterpolatePipe implements PipeTransform {
  transform(value: MaybeNumber, end: number, fraction: number): number | null {
    return interpolate(value, end, fraction);
  }
}
/** Map a number from one range to another. */
@Pipe({ name: 'rescale', standalone: true, pure: true })
export class RescalePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    fromMinimum: number,
    fromMaximum: number,
    toMinimum: number,
    toMaximum: number
  ): number | null {
    return rescale(value, fromMinimum, fromMaximum, toMinimum, toMaximum);
  }
}
/** Wrap a number around a half-open range, like hours on a clock. */
@Pipe({ name: 'wrapAround', standalone: true, pure: true })
export class WrapAroundPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    minimum: number,
    maximum: number
  ): number | null {
    return wrapAround(value, minimum, maximum);
  }
}
/** Closest number from a list; ties keep the first. */
@Pipe({ name: 'nearestOf', standalone: true, pure: true })
export class NearestOfPipe implements PipeTransform {
  transform(value: MaybeNumber, options: readonly number[]): number | null {
    return nearestOf(value, options);
  }
}
/** Share of a total as a percentage. */
@Pipe({ name: 'percentOf', standalone: true, pure: true })
export class PercentOfPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    total: number,
    precision?: number
  ): number | null {
    return percentOf(value, total, precision);
  }
}
/** Take a percentage of a number. */
@Pipe({ name: 'takePercent', standalone: true, pure: true })
export class TakePercentPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    percent: number,
    precision?: number
  ): number | null {
    return takePercent(value, percent, precision);
  }
}
/** Increase, or decrease with a negative number, by a percentage. */
@Pipe({ name: 'changeByPercent', standalone: true, pure: true })
export class ChangeByPercentPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    percent: number,
    precision?: number
  ): number | null {
    return changeByPercent(value, percent, precision);
  }
}
/** Longest side of a right triangle. */
@Pipe({ name: 'hypotenuse', standalone: true, pure: true })
export class HypotenusePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    otherSide: number,
    precision?: number
  ): number | null {
    return hypotenuse(value, otherSide, precision);
  }
}
/** Area of a circle from its radius. */
@Pipe({ name: 'circleArea', standalone: true, pure: true })
export class CircleAreaPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return circleArea(value, precision);
  }
}
/** Distance around a circle from its radius. */
@Pipe({ name: 'circumference', standalone: true, pure: true })
export class CircumferencePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return circumference(value, precision);
  }
}
/** Volume of a sphere from its radius. */
@Pipe({ name: 'sphereVolume', standalone: true, pure: true })
export class SphereVolumePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return sphereVolume(value, precision);
  }
}
/** Volume of a cylinder from its radius and height. */
@Pipe({ name: 'cylinderVolume', standalone: true, pure: true })
export class CylinderVolumePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    height: number,
    precision?: number
  ): number | null {
    return cylinderVolume(value, height, precision);
  }
}
