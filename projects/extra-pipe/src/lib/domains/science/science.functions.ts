import {
  convertWith,
  formatNumber,
  mapText,
  MaybeNumber,
  MaybeNumbers,
  round,
} from '../../internal/transform';
import { finite, integer, numbers } from '../../internal/validation';

const RADIANS = Math.PI / 180;
function coordinates(value: unknown): value is readonly [number, number] {
  return (
    numbers(value) &&
    value.length === 2 &&
    Math.abs(value[0]) <= 90 &&
    Math.abs(value[1]) <= 180
  );
}
function levels(
  value: MaybeNumber,
  limits: readonly number[],
  labels: readonly string[]
): string {
  return formatNumber(value, v =>
    v < 0 ? '' : labels[limits.filter(limit => v >= limit).length]
  );
}

/** Great-circle distance in kilometers between two [latitude, longitude] points. @example distanceTo([48.8566, 2.3522], [51.5074, -0.1278]) // 343.56 @example distanceTo([91, 0], [0, 0]) // null */
export function distanceTo(
  value: MaybeNumbers,
  destination: readonly number[],
  precision = 2
): number | null {
  if (!coordinates(value) || !coordinates(destination)) return null;
  const [lat1, lon1, lat2, lon2] = [...value, ...destination].map(
    v => v * RADIANS
  );
  const a =
    Math.sin((lat2 - lat1) / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2;
  return convertWith(
    6371.0088,
    radius => 2 * radius * Math.asin(Math.min(1, Math.sqrt(a))),
    precision
  );
}
/** Starting compass bearing in degrees from one [latitude, longitude] point to another. @example bearingTo([0, 0], [0, 10]) // 90 @example bearingTo([0, 0], [100, 0]) // null */
export function bearingTo(
  value: MaybeNumbers,
  destination: readonly number[],
  precision = 1
): number | null {
  if (!coordinates(value) || !coordinates(destination)) return null;
  const [lat1, lon1, lat2, lon2] = [...value, ...destination].map(
    v => v * RADIANS
  );
  const y = Math.sin(lon2 - lon1) * Math.cos(lat2),
    x =
      Math.cos(lat1) * Math.sin(lat2) -
      Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);
  return convertWith(
    Math.atan2(y, x),
    angle => (angle / RADIANS + 360) % 360,
    precision
  );
}
/** Compass point for a bearing in degrees. @example compassPoint(225) // "SW" @example compassPoint(-10) // "N" */
export function compassPoint(value: MaybeNumber): string {
  return formatNumber(
    value,
    v =>
      ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][
        Math.round((((v % 360) + 360) % 360) / 45) % 8
      ]
  );
}
/** Coordinate in degrees, minutes and seconds. @example degreesMinutesSeconds(48.8566, "latitude") // "48°51′24″N" @example degreesMinutesSeconds(-0.1278, "longitude") // "0°7′40″W" @example degreesMinutesSeconds(95, "latitude") // "" */
export function degreesMinutesSeconds(
  value: MaybeNumber,
  axis: 'latitude' | 'longitude'
): string {
  return formatNumber(value, v => {
    const total = Math.round(Math.abs(v) * 3600);
    if (Math.abs(v) > (axis === 'latitude' ? 90 : 180)) return '';
    const letter = (axis === 'latitude' ? ['N', 'S'] : ['E', 'W'])[
      v < 0 ? 1 : 0
    ];
    return `${Math.floor(total / 3600)}°${Math.floor(total / 60) % 60}′${total % 60}″${letter}`;
  });
}
/** Beaufort wind force from a speed in km/h. @example beaufortScale(45) // "6 – strong breeze" @example beaufortScale(0) // "0 – calm" @example beaufortScale(-1) // "" */
export function beaufortScale(value: MaybeNumber): string {
  const names = [
    'calm',
    'light air',
    'light breeze',
    'gentle breeze',
    'moderate breeze',
    'fresh breeze',
    'strong breeze',
    'near gale',
    'gale',
    'strong gale',
    'storm',
    'violent storm',
    'hurricane force',
  ];
  return levels(
    value,
    [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118],
    names.map((name, i) => `${i} – ${name}`)
  );
}
/** Risk level of a UV index. @example uvRisk(7) // "high" @example uvRisk(11) // "extreme" @example uvRisk(-1) // "" */
export function uvRisk(value: MaybeNumber): string {
  return levels(
    value,
    [3, 6, 8, 11],
    ['low', 'moderate', 'high', 'very high', 'extreme']
  );
}
/** US EPA category of an air quality index. @example airQualityLevel(120) // "unhealthy for sensitive groups" @example airQualityLevel(20) // "good" @example airQualityLevel(-1) // "" */
export function airQualityLevel(value: MaybeNumber): string {
  return levels(
    value,
    [51, 101, 151, 201, 301],
    [
      'good',
      'moderate',
      'unhealthy for sensitive groups',
      'unhealthy',
      'very unhealthy',
      'hazardous',
    ]
  );
}
/** Felt temperature in °C from air temperature and wind in km/h; needs 10 °C or less and more than 4.8 km/h. @example windChill(-10, 30) // -19.5 @example windChill(20, 30) // null */
export function windChill(
  value: MaybeNumber,
  windSpeed: number
): number | null {
  if (!finite(windSpeed)) return null;
  return windSpeed > 4.8
    ? convertWith(
        value,
        v =>
          v <= 10
            ? 13.12 + 0.6215 * v + (0.3965 * v - 11.37) * windSpeed ** 0.16
            : null,
        1
      )
    : null;
}
/** Dew point in °C from air temperature and relative humidity. @example dewPoint(25, 60) // 16.7 @example dewPoint(25, 0) // null */
export function dewPoint(value: MaybeNumber, humidity: number): number | null {
  if (!finite(humidity)) return null;
  if (!(humidity > 0 && humidity <= 100)) return null;
  return convertWith(
    value,
    v => {
      const gamma = Math.log(humidity / 100) + (17.62 * v) / (243.12 + v);
      return (243.12 * gamma) / (17.62 - gamma);
    },
    1
  );
}
/** Body mass index from kilograms and centimeters; a screening figure, not medical advice. @example bodyMassIndex(70, 175) // 22.9 @example bodyMassIndex(70, 0) // null */
export function bodyMassIndex(
  value: MaybeNumber,
  heightInCentimeters: number
): number | null {
  if (!finite(heightInCentimeters)) return null;
  return heightInCentimeters > 0
    ? convertWith(
        value,
        v => (v > 0 ? v / (heightInCentimeters / 100) ** 2 : null),
        1
      )
    : null;
}
/** Estimated one-repetition maximum with the Epley formula. @example oneRepMaximum(100, 5) // 116.7 @example oneRepMaximum(100, 1) // 100 @example oneRepMaximum(100, 0) // null */
export function oneRepMaximum(
  value: MaybeNumber,
  repetitions: number
): number | null {
  return integer(repetitions, 1, 30)
    ? convertWith(
        value,
        v => (repetitions === 1 ? v : v * (1 + repetitions / 30)),
        1
      )
    : null;
}
/** Ratio of two powers in decibels. @example powerToDecibels(100, 1) // 20 @example powerToDecibels(0) // null @example powerToDecibels(1, 0) // null */
export function powerToDecibels(
  value: MaybeNumber,
  reference = 1
): number | null {
  if (!finite(reference)) return null;
  return reference > 0
    ? convertWith(
        value,
        v => (v > 0 ? 10 * Math.log10(v / reference) : null),
        2
      )
    : null;
}
/** Acidity word for a pH value. @example acidityLabel(3) // "acidic" @example acidityLabel(7) // "neutral" @example acidityLabel(9) // "alkaline" @example acidityLabel(15) // "" */
export function acidityLabel(value: MaybeNumber): string {
  return formatNumber(value, v =>
    v < 0 || v > 14 ? '' : v < 7 ? 'acidic' : v > 7 ? 'alkaline' : 'neutral'
  );
}
/** Musical note closest to a frequency in hertz (A4 = 440). @example noteFromFrequency(261.63) // "C4" @example noteFromFrequency(440) // "A4" @example noteFromFrequency(0) // "" */
export function noteFromFrequency(value: MaybeNumber): string {
  return formatNumber(value, v => {
    if (v < 8 || v > 20000) return '';
    const midi = Math.round(69 + 12 * Math.log2(v / 440));
    return (
      ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'][
        midi % 12
      ] +
      (Math.floor(midi / 12) - 1)
    );
  });
}
/** Frequency in hertz of a MIDI note number. @example midiToFrequency(60) // 261.63 @example midiToFrequency(200) // null */
export function midiToFrequency(value: MaybeNumber): number | null {
  return integer(value, 0, 127)
    ? convertWith(value, v => 440 * 2 ** ((v - 69) / 12), 2)
    : null;
}
/** Amount left after radioactive or medical half-life decay. @example halfLifeRemaining(100, 6, 12) // 25 @example halfLifeRemaining(100, 0, 12) // null */
export function halfLifeRemaining(
  value: MaybeNumber,
  halfLife: number,
  elapsed: number,
  precision = 2
): number | null {
  if (!finite(halfLife)) return null;
  return halfLife > 0 && finite(elapsed)
    ? convertWith(value, v => v * 0.5 ** (elapsed / halfLife), precision)
    : null;
}
/** Flag emoji of a two-letter country code. @example countryFlag("ma") // "🇲🇦" @example countryFlag("MAR") // "" */
export function countryFlag(value: string | null | undefined): string {
  return mapText(value, v =>
    /^[a-z]{2}$/i.test(v)
      ? String.fromCodePoint(
          ...[...v.toUpperCase()].map(c => 127397 + c.charCodeAt(0))
        )
      : ''
  );
}
/** Predicted race time in minutes for another distance (Riegel formula). @example predictedRaceTime(50, 10, 21.0975) // 110.32 @example predictedRaceTime(50, 0, 21) // null */
export function predictedRaceTime(
  value: MaybeNumber,
  distance: number,
  targetDistance: number
): number | null {
  if (!finite(distance) || !finite(targetDistance)) return null;
  return distance > 0 && targetDistance > 0
    ? convertWith(value, v => round(v * (targetDistance / distance) ** 1.06, 2))
    : null;
}
/** Felt temperature in °C from air temperature and relative humidity (NWS formula); needs 27 °C or more and 40% humidity or more. @example heatIndex(32, 70) // 40.4 @example heatIndex(20, 70) // null @example heatIndex(32, 10) // null */
export function heatIndex(value: MaybeNumber, humidity: number): number | null {
  if (!finite(humidity)) return null;
  if (!(humidity >= 40 && humidity <= 100)) return null;
  return convertWith(
    value,
    v => {
      if (v < 27) return null;
      const h = humidity;
      return (
        -8.78469475556 +
        1.61139411 * v +
        2.33854883889 * h -
        0.14611605 * v * h -
        0.012308094 * v * v -
        0.0164248277778 * h * h +
        0.002211732 * v * v * h +
        0.00072546 * v * h * h -
        0.000003582 * v * v * h * h
      );
    },
    1
  );
}
