// Generated from formats.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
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
import {
  RomanNumeralPipe,
  RomanToNumberPipe,
  OrdinalNumberPipe,
  ScientificNotationPipe,
  EngineeringNotationPipe,
  SiPrefixPipe,
  AccountingNumberPipe,
  LakhCrorePipe,
  MultiplierLabelPipe,
  OneInChancePipe,
  StarRatingPipe,
  ProgressBarPipe,
  SparklinePipe,
  FixedDecimalsPipe,
  GroupDigitsPipe,
  ColumnLettersPipe,
  ColumnNumberPipe,
  FeetAndInchesPipe,
  PoundsAndOuncesPipe,
  StonesAndPoundsPipe,
  SecondsToClockPipe,
  ClockToSecondsPipe,
  StopwatchPipe,
  HoursAndMinutesPipe,
  DecimalHoursToClockPipe,
  ClockToDecimalHoursPipe,
  CappedCountPipe,
  CountLabelPipe,
  SmallPercentPipe,
  PercentagePointsPipe,
  TrendArrowPipe,
  AspectRatioPipe,
  MegapixelsPipe,
  MedalRankPipe,
  DistanceLabelPipe,
  WeightLabelPipe,
  RuntimeLabelPipe,
} from './formats.pipes';

describe('formats pipes', () => {
  verifyPipe(
    'romanNumeral',
    romanNumeral,
    new RomanNumeralPipe(),
    '',
    [],
    [
      [[2026], 'MMXXVI'],
      [[4000], ''],
    ]
  );
  verifyPipe(
    'romanToNumber',
    romanToNumber,
    new RomanToNumberPipe(),
    null,
    [],
    [
      [['MCMXCIV'], 1994],
      [['IIII'], null],
    ]
  );
  verifyPipe(
    'ordinalNumber',
    ordinalNumber,
    new OrdinalNumberPipe(),
    '',
    [],
    [
      [[22], '22nd'],
      [[13], '13th'],
      [[1.5], ''],
    ]
  );
  verifyPipe(
    'scientificNotation',
    scientificNotation,
    new ScientificNotationPipe('en-US'),
    '',
    [1],
    [
      [[1234500, 3], '1.235E6'],
      [[1, -1], ''],
    ]
  );
  verifyPipe(
    'engineeringNotation',
    engineeringNotation,
    new EngineeringNotationPipe('en-US'),
    '',
    [1],
    [
      [[12345, 2], '12.35E3'],
      [[1, -1], ''],
    ]
  );
  verifyPipe(
    'siPrefix',
    siPrefix,
    new SiPrefixPipe('en-US'),
    '',
    [1, 2],
    [
      [[2400000000, 'Hz'], '2.4 GHz'],
      [[0.0047, 'F'], '4.7 mF'],
      [[0, 'V'], '0 V'],
    ]
  );
  verifyPipe(
    'accountingNumber',
    accountingNumber,
    new AccountingNumberPipe('en-US'),
    '',
    [1],
    [
      [[-1234.5], '(1,234.50)'],
      [[10, 0], '10'],
      [[1, -1], ''],
    ]
  );
  verifyPipe(
    'lakhCrore',
    lakhCrore,
    new LakhCrorePipe(),
    '',
    [1],
    [
      [[12500000], '1.25 crore'],
      [[250000], '2.5 lakh'],
      [[999], '999'],
    ]
  );
  verifyPipe(
    'multiplierLabel',
    multiplierLabel,
    new MultiplierLabelPipe('en-US'),
    '',
    [1],
    [
      [[3.25], '3.3×'],
      [[1, -1], ''],
    ]
  );
  verifyPipe(
    'oneInChance',
    oneInChance,
    new OneInChancePipe('en-US'),
    '',
    [],
    [
      [[0.05], '1 in 20'],
      [[0], ''],
    ]
  );
  verifyPipe(
    'starRating',
    starRating,
    new StarRatingPipe(),
    '',
    [1],
    [
      [[3.6], '★★★★☆'],
      [[3, 0], ''],
    ]
  );
  verifyPipe(
    'progressBar',
    progressBar,
    new ProgressBarPipe(),
    '',
    [1],
    [
      [[40], '████░░░░░░'],
      [[40, 0], ''],
    ]
  );
  verifyPipe(
    'sparkline',
    sparkline,
    new SparklinePipe(),
    '',
    [],
    [
      [[[1, 5, 3, 8]], '▁▅▃█'],
      [[[2, 2]], '▁▁'],
      [[[]], ''],
    ]
  );
  verifyPipe(
    'fixedDecimals',
    fixedDecimals,
    new FixedDecimalsPipe('en-US'),
    '',
    [1],
    [
      [[1234.5, 2], '1,234.50'],
      [[1, 13], ''],
    ]
  );
  verifyPipe(
    'groupDigits',
    groupDigits,
    new GroupDigitsPipe(),
    '',
    [1],
    [[[1234567.89, ' '], '1 234 567.89']]
  );
  verifyPipe(
    'columnLetters',
    columnLetters,
    new ColumnLettersPipe(),
    '',
    [],
    [
      [[28], 'AB'],
      [[0], ''],
    ]
  );
  verifyPipe(
    'columnNumber',
    columnNumber,
    new ColumnNumberPipe(),
    null,
    [],
    [
      [['AB'], 28],
      [['A1'], null],
    ]
  );
  verifyPipe(
    'feetAndInches',
    feetAndInches,
    new FeetAndInchesPipe(),
    '',
    [],
    [
      [[180], '5′ 11″'],
      [[182.8], '6′ 0″'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'poundsAndOunces',
    poundsAndOunces,
    new PoundsAndOuncesPipe(),
    '',
    [],
    [
      [[3.4], '7 lb 8 oz'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'stonesAndPounds',
    stonesAndPounds,
    new StonesAndPoundsPipe(),
    '',
    [],
    [
      [[70], '11 st 0 lb'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'secondsToClock',
    secondsToClock,
    new SecondsToClockPipe(),
    '',
    [],
    [
      [[3725], '1:02:05'],
      [[65], '1:05'],
      [[-65], '-1:05'],
    ]
  );
  verifyPipe(
    'clockToSeconds',
    clockToSeconds,
    new ClockToSecondsPipe(),
    null,
    [],
    [
      [['1:02:05'], 3725],
      [['1:75'], null],
    ]
  );
  verifyPipe(
    'stopwatch',
    stopwatch,
    new StopwatchPipe(),
    '',
    [],
    [
      [[83450], '01:23.45'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'hoursAndMinutes',
    hoursAndMinutes,
    new HoursAndMinutesPipe(),
    '',
    [],
    [
      [[135], '2h 15m'],
      [[45], '45m'],
      [[120], '2h'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'decimalHoursToClock',
    decimalHoursToClock,
    new DecimalHoursToClockPipe(),
    '',
    [],
    [
      [[7.75], '7:45'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'clockToDecimalHours',
    clockToDecimalHours,
    new ClockToDecimalHoursPipe(),
    null,
    [],
    [
      [['7:45'], 7.75],
      [['7:60'], null],
    ]
  );
  verifyPipe(
    'cappedCount',
    cappedCount,
    new CappedCountPipe(),
    '',
    [1],
    [
      [[120], '99+'],
      [[7], '7'],
      [[7, -1], ''],
    ]
  );
  verifyPipe(
    'countLabel',
    countLabel,
    new CountLabelPipe('en-US'),
    '',
    [1, 2],
    [
      [[3, 'file'], '3 files'],
      [[1, 'file'], '1 file'],
      [[2, 'child', 'children'], '2 children'],
    ]
  );
  verifyPipe(
    'smallPercent',
    smallPercent,
    new SmallPercentPipe(),
    '',
    [],
    [
      [[0.4], '<1%'],
      [[42.4], '42%'],
      [[99.7], '>99%'],
      [[-5], '-5%'],
    ]
  );
  verifyPipe(
    'percentagePoints',
    percentagePoints,
    new PercentagePointsPipe('en-US'),
    '',
    [1],
    [
      [[2.5], '+2.5 pp'],
      [[1, -1], ''],
    ]
  );
  verifyPipe(
    'trendArrow',
    trendArrow,
    new TrendArrowPipe(),
    '',
    [],
    [
      [[-3], '▼'],
      [[3], '▲'],
      [[0], '■'],
    ]
  );
  verifyPipe(
    'aspectRatio',
    aspectRatio,
    new AspectRatioPipe(),
    '',
    [1],
    [
      [[1920, 1080], '16:9'],
      [[1920, 0], ''],
    ]
  );
  verifyPipe(
    'megapixels',
    megapixels,
    new MegapixelsPipe(),
    null,
    [1],
    [
      [[4000, 3000], 12],
      [[4000, -1], null],
    ]
  );
  verifyPipe(
    'medalRank',
    medalRank,
    new MedalRankPipe(),
    '',
    [],
    [
      [[1], '🥇'],
      [[4], '4'],
      [[0], ''],
    ]
  );
  verifyPipe(
    'distanceLabel',
    distanceLabel,
    new DistanceLabelPipe('en-US'),
    '',
    [],
    [
      [[1540], '1.5 km'],
      [[850], '850 m'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'weightLabel',
    weightLabel,
    new WeightLabelPipe('en-US'),
    '',
    [],
    [
      [[2500], '2.5 kg'],
      [[250], '250 g'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'runtimeLabel',
    runtimeLabel,
    new RuntimeLabelPipe(),
    '',
    [],
    [
      [[8130], '2 h 15 min'],
      [[300], '5 min'],
      [[-1], ''],
    ]
  );
});
