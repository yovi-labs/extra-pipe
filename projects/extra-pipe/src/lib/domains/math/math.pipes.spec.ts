// Generated from math.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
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
import {
  AbsolutePipe,
  PowerPipe,
  SquareRootPipe,
  CubeRootPipe,
  ReciprocalPipe,
  LogarithmPipe,
  SineOfDegreesPipe,
  CosineOfDegreesPipe,
  TangentOfDegreesPipe,
  FloorToPipe,
  CeilToPipe,
  TruncateToPipe,
  RoundToSignificantPipe,
  RoundHalfEvenPipe,
  FloorToStepPipe,
  CeilToStepPipe,
  ModuloPipe,
  FractionalPartPipe,
  AtLeastPipe,
  AtMostPipe,
  IsEvenPipe,
  IsOddPipe,
  IsDivisibleByPipe,
  IsBetweenPipe,
  IsCloseToPipe,
  IsPrimePipe,
  NextPrimePipe,
  PrimeFactorsPipe,
  DivisorsOfPipe,
  IsPerfectSquarePipe,
  IsPowerOfTwoPipe,
  FactorialPipe,
  FibonacciPipe,
  CombinationsPipe,
  PermutationsPipe,
  GreatestCommonDivisorPipe,
  LeastCommonMultiplePipe,
  DigitSumPipe,
  DigitCountPipe,
  DigitalRootPipe,
  InterpolatePipe,
  RescalePipe,
  WrapAroundPipe,
  NearestOfPipe,
  PercentOfPipe,
  TakePercentPipe,
  ChangeByPercentPipe,
  HypotenusePipe,
  CircleAreaPipe,
  CircumferencePipe,
  SphereVolumePipe,
  CylinderVolumePipe,
} from './math.pipes';

describe('math pipes', () => {
  verifyPipe(
    'absolute',
    absolute,
    new AbsolutePipe(),
    null,
    [],
    [[[-4.5], 4.5]]
  );
  verifyPipe(
    'power',
    power,
    new PowerPipe(),
    null,
    [1],
    [
      [[2, 10], 1024],
      [[-8, 0.5], null],
    ]
  );
  verifyPipe(
    'squareRoot',
    squareRoot,
    new SquareRootPipe(),
    null,
    [],
    [
      [[144], 12],
      [[-1], null],
    ]
  );
  verifyPipe('cubeRoot', cubeRoot, new CubeRootPipe(), null, [], [[[-27], -3]]);
  verifyPipe(
    'reciprocal',
    reciprocal,
    new ReciprocalPipe(),
    null,
    [],
    [
      [[8], 0.125],
      [[0], null],
    ]
  );
  verifyPipe(
    'logarithm',
    logarithm,
    new LogarithmPipe(),
    null,
    [1],
    [
      [[1000], 3],
      [[8, 2], 3],
      [[8, 1], null],
    ]
  );
  verifyPipe(
    'sineOfDegrees',
    sineOfDegrees,
    new SineOfDegreesPipe(),
    null,
    [],
    [[[30], 0.5]]
  );
  verifyPipe(
    'cosineOfDegrees',
    cosineOfDegrees,
    new CosineOfDegreesPipe(),
    null,
    [],
    [[[60], 0.5]]
  );
  verifyPipe(
    'tangentOfDegrees',
    tangentOfDegrees,
    new TangentOfDegreesPipe(),
    null,
    [],
    [
      [[45], 1],
      [[90], null],
    ]
  );
  verifyPipe(
    'floorTo',
    floorTo,
    new FloorToPipe(),
    null,
    [1],
    [
      [[12.349, 2], 12.34],
      [[1, 13], null],
    ]
  );
  verifyPipe(
    'ceilTo',
    ceilTo,
    new CeilToPipe(),
    null,
    [1],
    [
      [[12.341, 2], 12.35],
      [[1, -1], null],
    ]
  );
  verifyPipe(
    'truncateTo',
    truncateTo,
    new TruncateToPipe(),
    null,
    [1],
    [
      [[-1.999, 1], -1.9],
      [[1, 13], null],
    ]
  );
  verifyPipe(
    'roundToSignificant',
    roundToSignificant,
    new RoundToSignificantPipe(),
    null,
    [1],
    [
      [[123456, 3], 123000],
      [[1, 0], null],
    ]
  );
  verifyPipe(
    'roundHalfEven',
    roundHalfEven,
    new RoundHalfEvenPipe(),
    null,
    [1],
    [
      [[2.5], 2],
      [[0.375, 2], 0.38],
      [[1, 13], null],
    ]
  );
  verifyPipe(
    'floorToStep',
    floorToStep,
    new FloorToStepPipe(),
    null,
    [1],
    [
      [[47, 15], 45],
      [[47, 0], null],
    ]
  );
  verifyPipe(
    'ceilToStep',
    ceilToStep,
    new CeilToStepPipe(),
    null,
    [1],
    [
      [[47, 15], 60],
      [[47, -1], null],
    ]
  );
  verifyPipe(
    'modulo',
    modulo,
    new ModuloPipe(),
    null,
    [1],
    [
      [[-1, 7], 6],
      [[1, 0], null],
    ]
  );
  verifyPipe(
    'fractionalPart',
    fractionalPart,
    new FractionalPartPipe(),
    null,
    [],
    [[[3.75], 0.75]]
  );
  verifyPipe(
    'atLeast',
    atLeast,
    new AtLeastPipe(),
    null,
    [1],
    [
      [[-3, 0], 0],
      [[5, 0], 5],
    ]
  );
  verifyPipe(
    'atMost',
    atMost,
    new AtMostPipe(),
    null,
    [1],
    [
      [[120, 100], 100],
      [[5, 100], 5],
    ]
  );
  verifyPipe(
    'isEven',
    isEven,
    new IsEvenPipe(),
    false,
    [],
    [
      [[4], true],
      [[1.5], false],
    ]
  );
  verifyPipe(
    'isOdd',
    isOdd,
    new IsOddPipe(),
    false,
    [],
    [
      [[-3], true],
      [[1.5], false],
    ]
  );
  verifyPipe(
    'isDivisibleBy',
    isDivisibleBy,
    new IsDivisibleByPipe(),
    false,
    [1],
    [
      [[12, 4], true],
      [[12, 0], false],
    ]
  );
  verifyPipe(
    'isBetween',
    isBetween,
    new IsBetweenPipe(),
    false,
    [1, 2],
    [
      [[18, 18, 65], true],
      [[17, 18, 65], false],
    ]
  );
  verifyPipe(
    'isCloseTo',
    isCloseTo,
    new IsCloseToPipe(),
    false,
    [1, 2],
    [
      [[9.98, 10, 0.05], true],
      [[9, 10], false],
    ]
  );
  verifyPipe(
    'isPrime',
    isPrime,
    new IsPrimePipe(),
    false,
    [],
    [
      [[97], true],
      [[91], false],
      [[1], false],
    ]
  );
  verifyPipe(
    'nextPrime',
    nextPrime,
    new NextPrimePipe(),
    null,
    [],
    [[[14], 17]]
  );
  verifyPipe(
    'primeFactors',
    primeFactors,
    new PrimeFactorsPipe(),
    [],
    [],
    [
      [[360], [2, 2, 2, 3, 3, 5]],
      [[7], [7]],
    ]
  );
  verifyPipe(
    'divisorsOf',
    divisorsOf,
    new DivisorsOfPipe(),
    [],
    [],
    [
      [[12], [1, 2, 3, 4, 6, 12]],
      [[9], [1, 3, 9]],
    ]
  );
  verifyPipe(
    'isPerfectSquare',
    isPerfectSquare,
    new IsPerfectSquarePipe(),
    false,
    [],
    [
      [[49], true],
      [[50], false],
    ]
  );
  verifyPipe(
    'isPowerOfTwo',
    isPowerOfTwo,
    new IsPowerOfTwoPipe(),
    false,
    [],
    [
      [[64], true],
      [[0], false],
    ]
  );
  verifyPipe(
    'factorial',
    factorial,
    new FactorialPipe(),
    null,
    [],
    [
      [[5], 120],
      [[0], 1],
    ]
  );
  verifyPipe(
    'fibonacci',
    fibonacci,
    new FibonacciPipe(),
    null,
    [],
    [
      [[10], 55],
      [[0], 0],
    ]
  );
  verifyPipe(
    'combinations',
    combinations,
    new CombinationsPipe(),
    null,
    [1],
    [
      [[5, 2], 10],
      [[2, 5], 0],
      [[5, -1], null],
    ]
  );
  verifyPipe(
    'permutations',
    permutations,
    new PermutationsPipe(),
    null,
    [1],
    [
      [[5, 2], 20],
      [[5, 1.5], null],
    ]
  );
  verifyPipe(
    'greatestCommonDivisor',
    greatestCommonDivisor,
    new GreatestCommonDivisorPipe(),
    null,
    [1],
    [
      [[48, 36], 12],
      [[48, 1.5], null],
    ]
  );
  verifyPipe(
    'leastCommonMultiple',
    leastCommonMultiple,
    new LeastCommonMultiplePipe(),
    null,
    [1],
    [
      [[4, 6], 12],
      [[4, 0], null],
    ]
  );
  verifyPipe(
    'digitSum',
    digitSum,
    new DigitSumPipe(),
    null,
    [],
    [[[2048], 14]]
  );
  verifyPipe(
    'digitCount',
    digitCount,
    new DigitCountPipe(),
    null,
    [],
    [[[2048], 4]]
  );
  verifyPipe(
    'digitalRoot',
    digitalRoot,
    new DigitalRootPipe(),
    null,
    [],
    [
      [[9875], 2],
      [[0], 0],
    ]
  );
  verifyPipe(
    'interpolate',
    interpolate,
    new InterpolatePipe(),
    null,
    [1, 2],
    [
      [[10, 20, 0.25], 12.5],
      [[10, NaN, 0.5], null],
    ]
  );
  verifyPipe(
    'rescale',
    rescale,
    new RescalePipe(),
    null,
    [1, 2, 3, 4],
    [
      [[5, 0, 10, 0, 100], 50],
      [[5, 1, 1, 0, 100], null],
    ]
  );
  verifyPipe(
    'wrapAround',
    wrapAround,
    new WrapAroundPipe(),
    null,
    [1, 2],
    [
      [[25, 0, 24], 1],
      [[-1, 0, 24], 23],
      [[1, 5, 5], null],
    ]
  );
  verifyPipe(
    'nearestOf',
    nearestOf,
    new NearestOfPipe(),
    null,
    [],
    [
      [[37, [25, 40, 50]], 40],
      [[37, []], null],
    ]
  );
  verifyPipe(
    'percentOf',
    percentOf,
    new PercentOfPipe(),
    null,
    [1, 2],
    [
      [[30, 120], 25],
      [[30, 0], null],
    ]
  );
  verifyPipe(
    'takePercent',
    takePercent,
    new TakePercentPipe(),
    null,
    [1, 2],
    [
      [[80, 15], 12],
      [[80, NaN], null],
    ]
  );
  verifyPipe(
    'changeByPercent',
    changeByPercent,
    new ChangeByPercentPipe(),
    null,
    [1, 2],
    [
      [[200, -10], 180],
      [[200, 5], 210],
    ]
  );
  verifyPipe(
    'hypotenuse',
    hypotenuse,
    new HypotenusePipe(),
    null,
    [1, 2],
    [[[3, 4], 5]]
  );
  verifyPipe(
    'circleArea',
    circleArea,
    new CircleAreaPipe(),
    null,
    [1],
    [
      [[2, 2], 12.57],
      [[-1], null],
    ]
  );
  verifyPipe(
    'circumference',
    circumference,
    new CircumferencePipe(),
    null,
    [1],
    [
      [[5, 2], 31.42],
      [[-1], null],
    ]
  );
  verifyPipe(
    'sphereVolume',
    sphereVolume,
    new SphereVolumePipe(),
    null,
    [1],
    [
      [[3, 2], 113.1],
      [[-1], null],
    ]
  );
  verifyPipe(
    'cylinderVolume',
    cylinderVolume,
    new CylinderVolumePipe(),
    null,
    [1, 2],
    [
      [[2, 5, 2], 62.83],
      [[-1, 5], null],
    ]
  );
});
