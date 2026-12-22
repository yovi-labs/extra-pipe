// Generated from science.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  distanceTo,
  bearingTo,
  compassPoint,
  degreesMinutesSeconds,
  beaufortScale,
  uvRisk,
  airQualityLevel,
  windChill,
  dewPoint,
  bodyMassIndex,
  oneRepMaximum,
  powerToDecibels,
  acidityLabel,
  noteFromFrequency,
  midiToFrequency,
  halfLifeRemaining,
  countryFlag,
  predictedRaceTime,
  heatIndex,
} from './science.functions';
import {
  DistanceToPipe,
  BearingToPipe,
  CompassPointPipe,
  DegreesMinutesSecondsPipe,
  BeaufortScalePipe,
  UvRiskPipe,
  AirQualityLevelPipe,
  WindChillPipe,
  DewPointPipe,
  BodyMassIndexPipe,
  OneRepMaximumPipe,
  PowerToDecibelsPipe,
  AcidityLabelPipe,
  NoteFromFrequencyPipe,
  MidiToFrequencyPipe,
  HalfLifeRemainingPipe,
  CountryFlagPipe,
  PredictedRaceTimePipe,
  HeatIndexPipe,
} from './science.pipes';

describe('science pipes', () => {
  verifyPipe(
    'distanceTo',
    distanceTo,
    new DistanceToPipe(),
    null,
    [2],
    [
      [
        [
          [48.8566, 2.3522],
          [51.5074, -0.1278],
        ],
        343.56,
      ],
      [
        [
          [91, 0],
          [0, 0],
        ],
        null,
      ],
    ]
  );
  verifyPipe(
    'bearingTo',
    bearingTo,
    new BearingToPipe(),
    null,
    [2],
    [
      [
        [
          [0, 0],
          [0, 10],
        ],
        90,
      ],
      [
        [
          [0, 0],
          [100, 0],
        ],
        null,
      ],
    ]
  );
  verifyPipe(
    'compassPoint',
    compassPoint,
    new CompassPointPipe(),
    '',
    [],
    [
      [[225], 'SW'],
      [[-10], 'N'],
    ]
  );
  verifyPipe(
    'degreesMinutesSeconds',
    degreesMinutesSeconds,
    new DegreesMinutesSecondsPipe(),
    '',
    [],
    [
      [[48.8566, 'latitude'], '48°51′24″N'],
      [[-0.1278, 'longitude'], '0°7′40″W'],
      [[95, 'latitude'], ''],
    ]
  );
  verifyPipe(
    'beaufortScale',
    beaufortScale,
    new BeaufortScalePipe(),
    '',
    [],
    [
      [[45], '6 – strong breeze'],
      [[0], '0 – calm'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'uvRisk',
    uvRisk,
    new UvRiskPipe(),
    '',
    [],
    [
      [[7], 'high'],
      [[11], 'extreme'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'airQualityLevel',
    airQualityLevel,
    new AirQualityLevelPipe(),
    '',
    [],
    [
      [[120], 'unhealthy for sensitive groups'],
      [[20], 'good'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'windChill',
    windChill,
    new WindChillPipe(),
    null,
    [1],
    [
      [[-10, 30], -19.5],
      [[20, 30], null],
    ]
  );
  verifyPipe(
    'dewPoint',
    dewPoint,
    new DewPointPipe(),
    null,
    [1],
    [
      [[25, 60], 16.7],
      [[25, 0], null],
    ]
  );
  verifyPipe(
    'bodyMassIndex',
    bodyMassIndex,
    new BodyMassIndexPipe(),
    null,
    [1],
    [
      [[70, 175], 22.9],
      [[70, 0], null],
    ]
  );
  verifyPipe(
    'oneRepMaximum',
    oneRepMaximum,
    new OneRepMaximumPipe(),
    null,
    [1],
    [
      [[100, 5], 116.7],
      [[100, 1], 100],
      [[100, 0], null],
    ]
  );
  verifyPipe(
    'powerToDecibels',
    powerToDecibels,
    new PowerToDecibelsPipe(),
    null,
    [1],
    [
      [[100, 1], 20],
      [[0], null],
      [[1, 0], null],
    ]
  );
  verifyPipe(
    'acidityLabel',
    acidityLabel,
    new AcidityLabelPipe(),
    '',
    [],
    [
      [[3], 'acidic'],
      [[7], 'neutral'],
      [[9], 'alkaline'],
      [[15], ''],
    ]
  );
  verifyPipe(
    'noteFromFrequency',
    noteFromFrequency,
    new NoteFromFrequencyPipe(),
    '',
    [],
    [
      [[261.63], 'C4'],
      [[440], 'A4'],
      [[0], ''],
    ]
  );
  verifyPipe(
    'midiToFrequency',
    midiToFrequency,
    new MidiToFrequencyPipe(),
    null,
    [],
    [
      [[60], 261.63],
      [[200], null],
    ]
  );
  verifyPipe(
    'halfLifeRemaining',
    halfLifeRemaining,
    new HalfLifeRemainingPipe(),
    null,
    [1, 2, 3],
    [
      [[100, 6, 12], 25],
      [[100, 0, 12], null],
    ]
  );
  verifyPipe(
    'countryFlag',
    countryFlag,
    new CountryFlagPipe(),
    '',
    [],
    [
      [['ma'], '🇲🇦'],
      [['MAR'], ''],
    ]
  );
  verifyPipe(
    'predictedRaceTime',
    predictedRaceTime,
    new PredictedRaceTimePipe(),
    null,
    [1, 2],
    [
      [[50, 10, 21.0975], 110.32],
      [[50, 0, 21], null],
    ]
  );
  verifyPipe(
    'heatIndex',
    heatIndex,
    new HeatIndexPipe(),
    null,
    [1],
    [
      [[32, 70], 40.4],
      [[20, 70], null],
      [[32, 10], null],
    ]
  );
});
