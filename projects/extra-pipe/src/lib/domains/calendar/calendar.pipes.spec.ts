// Generated from calendar.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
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
import {
  AddHoursPipe,
  AddMinutesPipe,
  AddWeeksPipe,
  AddMonthsPipe,
  AddYearsPipe,
  AddBusinessDaysPipe,
  EndOfDayPipe,
  EndOfWeekPipe,
  EndOfMonthPipe,
  EndOfQuarterPipe,
  EndOfYearPipe,
  RoundToMinutesPipe,
  NextWeekdayPipe,
  DayOfYearPipe,
  DaysInMonthPipe,
  WeekOfMonthPipe,
  IsoWeekdayPipe,
  WeekdayNamePipe,
  MonthNamePipe,
  IsoDatePipe,
  IsoTimePipe,
  YearMonthPipe,
  QuarterLabelPipe,
  IsWeekendPipe,
  IsLeapYearPipe,
  IsBeforeDatePipe,
  IsAfterDatePipe,
  IsSameMonthPipe,
  IsSameWeekPipe,
  IsLastDayOfMonthPipe,
  HoursBetweenPipe,
  MinutesBetweenPipe,
  MonthsBetweenPipe,
  YearsBetweenPipe,
  DaysUntilAnniversaryPipe,
  FiscalYearPipe,
  FiscalQuarterPipe,
  DecadeLabelPipe,
  DayProgressPipe,
  YearProgressPipe,
  PartOfDayPipe,
  SeasonOfPipe,
  ZodiacSignPipe,
  EasterSundayPipe,
  FromExcelSerialPipe,
  FromUnixSecondsPipe,
  IsoDurationPipe,
  ShortTimeAgoPipe,
  MonthGridPipe,
  TimeInZonePipe,
  MoonPhasePipe,
  CopyrightYearsPipe,
  ParseIsoDurationPipe,
  TimeZoneOffsetPipe,
  CountdownToPipe,
} from './calendar.pipes';

describe('calendar pipes', () => {
  verifyPipe(
    'addHours',
    addHours,
    new AddHoursPipe(),
    '',
    [1],
    [
      [['2026-01-31T23:00:00Z', 2], '2026-02-01T01:00:00.000Z'],
      [['2026-01-31', NaN], ''],
    ]
  );
  verifyPipe(
    'addMinutes',
    addMinutes,
    new AddMinutesPipe(),
    '',
    [1],
    [
      [['2026-01-31T09:50:00Z', 25], '2026-01-31T10:15:00.000Z'],
      [['2026-01-31', NaN], ''],
    ]
  );
  verifyPipe(
    'addWeeks',
    addWeeks,
    new AddWeeksPipe(),
    '',
    [1],
    [
      [['2026-01-31T00:00:00Z', -1], '2026-01-24T00:00:00.000Z'],
      [['2026-01-31', 0.5], ''],
    ]
  );
  verifyPipe(
    'addMonths',
    addMonths,
    new AddMonthsPipe(),
    '',
    [1],
    [
      [['2026-01-31T08:00:00Z', 1], '2026-02-28T08:00:00.000Z'],
      [['2026-01-31', 0.5], ''],
    ]
  );
  verifyPipe(
    'addYears',
    addYears,
    new AddYearsPipe(),
    '',
    [1],
    [
      [['2028-02-29T00:00:00Z', 1], '2029-02-28T00:00:00.000Z'],
      [['2028-02-29', 0.5], ''],
    ]
  );
  verifyPipe(
    'addBusinessDays',
    addBusinessDays,
    new AddBusinessDaysPipe(),
    '',
    [1],
    [
      [['2026-01-30T00:00:00Z', 1], '2026-02-02T00:00:00.000Z'],
      [['2026-02-02T00:00:00Z', -1], '2026-01-30T00:00:00.000Z'],
      [['2026-02-02', 0.5], ''],
    ]
  );
  verifyPipe(
    'endOfDay',
    endOfDay,
    new EndOfDayPipe(),
    '',
    [],
    [[['2026-01-31T09:00:00Z'], '2026-01-31T23:59:59.999Z']]
  );
  verifyPipe(
    'endOfWeek',
    endOfWeek,
    new EndOfWeekPipe(),
    '',
    [],
    [[['2026-01-28T09:00:00Z'], '2026-02-01T23:59:59.999Z']]
  );
  verifyPipe(
    'endOfMonth',
    endOfMonth,
    new EndOfMonthPipe(),
    '',
    [],
    [[['2026-02-10T00:00:00Z'], '2026-02-28T23:59:59.999Z']]
  );
  verifyPipe(
    'endOfQuarter',
    endOfQuarter,
    new EndOfQuarterPipe(),
    '',
    [],
    [[['2026-02-10T00:00:00Z'], '2026-03-31T23:59:59.999Z']]
  );
  verifyPipe(
    'endOfYear',
    endOfYear,
    new EndOfYearPipe(),
    '',
    [],
    [[['2026-02-10T00:00:00Z'], '2026-12-31T23:59:59.999Z']]
  );
  verifyPipe(
    'roundToMinutes',
    roundToMinutes,
    new RoundToMinutesPipe(),
    '',
    [1],
    [
      [['2026-01-31T09:08:00Z', 15], '2026-01-31T09:15:00.000Z'],
      [['2026-01-31', 0], ''],
    ]
  );
  verifyPipe(
    'nextWeekday',
    nextWeekday,
    new NextWeekdayPipe(),
    '',
    [1],
    [
      [['2026-01-30T00:00:00Z', 1], '2026-02-02T00:00:00.000Z'],
      [['2026-01-30', 8], ''],
    ]
  );
  verifyPipe(
    'dayOfYear',
    dayOfYear,
    new DayOfYearPipe(),
    null,
    [],
    [[['2026-02-01T00:00:00Z'], 32]]
  );
  verifyPipe(
    'daysInMonth',
    daysInMonth,
    new DaysInMonthPipe(),
    null,
    [],
    [[['2028-02-10T00:00:00Z'], 29]]
  );
  verifyPipe(
    'weekOfMonth',
    weekOfMonth,
    new WeekOfMonthPipe(),
    null,
    [],
    [[['2026-02-09T00:00:00Z'], 3]]
  );
  verifyPipe(
    'isoWeekday',
    isoWeekday,
    new IsoWeekdayPipe(),
    null,
    [],
    [[['2026-02-01T00:00:00Z'], 7]]
  );
  verifyPipe(
    'weekdayName',
    weekdayName,
    new WeekdayNamePipe('en-US'),
    '',
    [],
    [
      [['2026-02-01T00:00:00Z'], 'Sunday'],
      [['2026-02-01T00:00:00Z', 'short', 'fr'], 'dim.'],
    ]
  );
  verifyPipe(
    'monthName',
    monthName,
    new MonthNamePipe('en-US'),
    '',
    [],
    [
      [['2026-02-01T00:00:00Z'], 'February'],
      [['2026-02-01T00:00:00Z', 'long', 'fr'], 'février'],
    ]
  );
  verifyPipe(
    'isoDate',
    isoDate,
    new IsoDatePipe(),
    '',
    [],
    [[['2026-02-01T23:30:00Z'], '2026-02-01']]
  );
  verifyPipe(
    'isoTime',
    isoTime,
    new IsoTimePipe(),
    '',
    [],
    [[['2026-02-01T23:30:05Z'], '23:30:05']]
  );
  verifyPipe(
    'yearMonth',
    yearMonth,
    new YearMonthPipe(),
    '',
    [],
    [[['2026-02-01T00:00:00Z'], '2026-02']]
  );
  verifyPipe(
    'quarterLabel',
    quarterLabel,
    new QuarterLabelPipe(),
    '',
    [],
    [[['2026-05-01T00:00:00Z'], 'Q2 2026']]
  );
  verifyPipe(
    'isWeekend',
    isWeekend,
    new IsWeekendPipe(),
    false,
    [],
    [
      [['2026-02-01T00:00:00Z'], true],
      [['2026-02-02T00:00:00Z'], false],
    ]
  );
  verifyPipe(
    'isLeapYear',
    isLeapYear,
    new IsLeapYearPipe(),
    false,
    [],
    [
      [['2028-06-01T00:00:00Z'], true],
      [['2100-06-01T00:00:00Z'], false],
    ]
  );
  verifyPipe(
    'isBeforeDate',
    isBeforeDate,
    new IsBeforeDatePipe(),
    false,
    [],
    [
      [['2026-01-01', '2026-01-02'], true],
      [['2026-01-02', '2026-01-02'], false],
    ]
  );
  verifyPipe(
    'isAfterDate',
    isAfterDate,
    new IsAfterDatePipe(),
    false,
    [],
    [
      [['2026-01-03', '2026-01-02'], true],
      [['2026-01-03', 'bad'], false],
    ]
  );
  verifyPipe(
    'isSameMonth',
    isSameMonth,
    new IsSameMonthPipe(),
    false,
    [],
    [
      [['2026-01-03', '2026-01-31'], true],
      [['2026-01-03', '2025-01-03'], false],
    ]
  );
  verifyPipe(
    'isSameWeek',
    isSameWeek,
    new IsSameWeekPipe(),
    false,
    [],
    [
      [['2026-01-26', '2026-02-01'], true],
      [['2026-02-01', '2026-02-02'], false],
    ]
  );
  verifyPipe(
    'isLastDayOfMonth',
    isLastDayOfMonth,
    new IsLastDayOfMonthPipe(),
    false,
    [],
    [
      [['2026-02-28T10:00:00Z'], true],
      [['2028-02-28T10:00:00Z'], false],
    ]
  );
  verifyPipe(
    'hoursBetween',
    hoursBetween,
    new HoursBetweenPipe(),
    null,
    [],
    [
      [['2026-01-01T08:00:00Z', '2026-01-01T09:30:00Z'], 1.5],
      [['2026-01-01', 'bad'], null],
    ]
  );
  verifyPipe(
    'minutesBetween',
    minutesBetween,
    new MinutesBetweenPipe(),
    null,
    [],
    [[['2026-01-01T08:00:00Z', '2026-01-01T09:30:30Z'], 90]]
  );
  verifyPipe(
    'monthsBetween',
    monthsBetween,
    new MonthsBetweenPipe(),
    null,
    [],
    [
      [['2026-01-31T00:00:00Z', '2026-03-30T00:00:00Z'], 1],
      [['2026-03-01', '2026-01-01'], -2],
    ]
  );
  verifyPipe(
    'yearsBetween',
    yearsBetween,
    new YearsBetweenPipe(),
    null,
    [],
    [[['2000-06-15', '2026-06-14'], 25]]
  );
  verifyPipe(
    'daysUntilAnniversary',
    daysUntilAnniversary,
    new DaysUntilAnniversaryPipe(),
    null,
    [],
    [
      [['1990-03-01', '2026-02-27T12:00:00Z'], 2],
      [['1990-01-01', '2026-12-31'], 1],
      [['1990-01-01', '2026-01-01'], 0],
    ]
  );
  verifyPipe(
    'fiscalYear',
    fiscalYear,
    new FiscalYearPipe(),
    null,
    [1],
    [
      [['2026-10-05T00:00:00Z', 10], 2027],
      [['2026-09-30T00:00:00Z', 10], 2026],
      [['2026-09-30', 13], null],
    ]
  );
  verifyPipe(
    'fiscalQuarter',
    fiscalQuarter,
    new FiscalQuarterPipe(),
    null,
    [1],
    [
      [['2026-10-05T00:00:00Z', 10], 1],
      [['2026-09-30', 0], null],
    ]
  );
  verifyPipe(
    'decadeLabel',
    decadeLabel,
    new DecadeLabelPipe(),
    '',
    [],
    [[['1994-05-01T00:00:00Z'], '1990s']]
  );
  verifyPipe(
    'dayProgress',
    dayProgress,
    new DayProgressPipe(),
    null,
    [],
    [[['2026-01-01T18:00:00Z'], 75]]
  );
  verifyPipe(
    'yearProgress',
    yearProgress,
    new YearProgressPipe(),
    null,
    [],
    [[['2026-07-02T12:00:00Z'], 50]]
  );
  verifyPipe(
    'partOfDay',
    partOfDay,
    new PartOfDayPipe(),
    '',
    [],
    [
      [['2026-01-01T19:00:00Z'], 'evening'],
      [['2026-01-01T03:00:00Z'], 'night'],
      [['2026-01-01T13:00:00Z'], 'afternoon'],
      [['2026-01-01T08:00:00Z'], 'morning'],
    ]
  );
  verifyPipe(
    'seasonOf',
    seasonOf,
    new SeasonOfPipe(),
    '',
    [],
    [
      [['2026-07-10T00:00:00Z'], 'summer'],
      [['2026-07-10T00:00:00Z', 'south'], 'winter'],
    ]
  );
  verifyPipe(
    'zodiacSign',
    zodiacSign,
    new ZodiacSignPipe(),
    '',
    [],
    [
      [['1990-08-15T00:00:00Z'], 'Leo'],
      [['1990-12-31T00:00:00Z'], 'Capricorn'],
      [['1990-01-20T00:00:00Z'], 'Aquarius'],
    ]
  );
  verifyPipe(
    'easterSunday',
    easterSunday,
    new EasterSundayPipe(),
    '',
    [],
    [
      [['2026-01-01T00:00:00Z'], '2026-04-05'],
      [['2024-01-01T00:00:00Z'], '2024-03-31'],
    ]
  );
  verifyPipe(
    'fromExcelSerial',
    fromExcelSerial,
    new FromExcelSerialPipe(),
    '',
    [],
    [
      [[46054], '2026-02-01T00:00:00.000Z'],
      [[0], ''],
    ]
  );
  verifyPipe(
    'fromUnixSeconds',
    fromUnixSeconds,
    new FromUnixSecondsPipe(),
    '',
    [],
    [
      [[1769904000], '2026-02-01T00:00:00.000Z'],
      [[1e20], ''],
    ]
  );
  verifyPipe(
    'isoDuration',
    isoDuration,
    new IsoDurationPipe(),
    '',
    [],
    [
      [[5400], 'PT1H30M'],
      [[0], 'PT0S'],
      [[86400], 'P1D'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'shortTimeAgo',
    shortTimeAgo,
    new ShortTimeAgoPipe(),
    '',
    [],
    [
      [['2026-01-01T10:00:00Z', '2026-01-01T12:30:00Z'], '2h'],
      [['2026-01-01', '2026-01-20'], '2w'],
      [['2026-01-01T00:00:00Z', '2026-01-01T00:00:20Z'], 'now'],
      [['2026-01-01', 'bad'], ''],
    ]
  );
  verifyPipe(
    'monthGrid',
    monthGrid,
    new MonthGridPipe(),
    [],
    [],
    [
      [
        ['2026-02-10T00:00:00Z'],
        [
          [
            '2026-01-26',
            '2026-01-27',
            '2026-01-28',
            '2026-01-29',
            '2026-01-30',
            '2026-01-31',
            '2026-02-01',
          ],
          [
            '2026-02-02',
            '2026-02-03',
            '2026-02-04',
            '2026-02-05',
            '2026-02-06',
            '2026-02-07',
            '2026-02-08',
          ],
          [
            '2026-02-09',
            '2026-02-10',
            '2026-02-11',
            '2026-02-12',
            '2026-02-13',
            '2026-02-14',
            '2026-02-15',
          ],
          [
            '2026-02-16',
            '2026-02-17',
            '2026-02-18',
            '2026-02-19',
            '2026-02-20',
            '2026-02-21',
            '2026-02-22',
          ],
          [
            '2026-02-23',
            '2026-02-24',
            '2026-02-25',
            '2026-02-26',
            '2026-02-27',
            '2026-02-28',
            '2026-03-01',
          ],
        ],
      ],
    ]
  );
  verifyPipe(
    'timeInZone',
    timeInZone,
    new TimeInZonePipe(),
    '',
    [1],
    [
      [['2026-07-01T12:00:00Z', 'Asia/Tokyo'], '21:00'],
      [['2026-07-01T12:00:00Z', 'Mars/Base'], ''],
    ]
  );
  verifyPipe(
    'moonPhase',
    moonPhase,
    new MoonPhasePipe(),
    '',
    [],
    [
      [['2024-01-25T18:00:00Z'], 'full moon'],
      [['2024-01-11T12:00:00Z'], 'new moon'],
    ]
  );
  verifyPipe(
    'copyrightYears',
    copyrightYears,
    new CopyrightYearsPipe(),
    '',
    [1],
    [
      [[2020, 2026], '2020–2026'],
      [[2026, 2026], '2026'],
      [[2026, 2020], ''],
    ]
  );
  verifyPipe(
    'parseIsoDuration',
    parseIsoDuration,
    new ParseIsoDurationPipe(),
    null,
    [],
    [
      [['P1DT2H30M'], 95400],
      [['P2W'], 1209600],
      [['P1Y'], null],
      [['PT'], null],
    ]
  );
  verifyPipe(
    'timeZoneOffset',
    timeZoneOffset,
    new TimeZoneOffsetPipe(),
    '',
    [1],
    [
      [['2026-07-01T00:00:00Z', 'America/New_York'], 'GMT-04:00'],
      [['2026-07-01T00:00:00Z', 'Mars/Base'], ''],
    ]
  );
  verifyPipe(
    'countdownTo',
    countdownTo,
    new CountdownToPipe(),
    null,
    [],
    [
      [
        ['2026-01-02T01:01:05Z', '2026-01-01T00:00:00Z'],
        { days: 1, hours: 1, minutes: 1, seconds: 5 },
      ],
      [
        ['2026-01-01', '2026-01-02'],
        { days: 0, hours: 0, minutes: 0, seconds: 0 },
      ],
    ]
  );
});
