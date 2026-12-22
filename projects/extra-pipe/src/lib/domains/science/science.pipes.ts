// Generated from science.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumber, MaybeNumbers } from '../../internal/transform';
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
/** Great-circle distance in kilometers between two [latitude, longitude] points. */
@Pipe({ name: 'distanceTo', standalone: true, pure: true })
export class DistanceToPipe implements PipeTransform {
  transform(
    value: MaybeNumbers,
    destination: readonly number[],
    precision = 2
  ): number | null {
    return distanceTo(value, destination, precision);
  }
}
/** Starting compass bearing in degrees from one [latitude, longitude] point to another. */
@Pipe({ name: 'bearingTo', standalone: true, pure: true })
export class BearingToPipe implements PipeTransform {
  transform(
    value: MaybeNumbers,
    destination: readonly number[],
    precision = 1
  ): number | null {
    return bearingTo(value, destination, precision);
  }
}
/** Compass point for a bearing in degrees. */
@Pipe({ name: 'compassPoint', standalone: true, pure: true })
export class CompassPointPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return compassPoint(value);
  }
}
/** Coordinate in degrees, minutes and seconds. */
@Pipe({ name: 'degreesMinutesSeconds', standalone: true, pure: true })
export class DegreesMinutesSecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, axis: 'latitude' | 'longitude'): string {
    return degreesMinutesSeconds(value, axis);
  }
}
/** Beaufort wind force from a speed in km/h. */
@Pipe({ name: 'beaufortScale', standalone: true, pure: true })
export class BeaufortScalePipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return beaufortScale(value);
  }
}
/** Risk level of a UV index. */
@Pipe({ name: 'uvRisk', standalone: true, pure: true })
export class UvRiskPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return uvRisk(value);
  }
}
/** US EPA category of an air quality index. */
@Pipe({ name: 'airQualityLevel', standalone: true, pure: true })
export class AirQualityLevelPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return airQualityLevel(value);
  }
}
/** Felt temperature in °C from air temperature and wind in km/h; needs 10 °C or less and more than 4.8 km/h. */
@Pipe({ name: 'windChill', standalone: true, pure: true })
export class WindChillPipe implements PipeTransform {
  transform(value: MaybeNumber, windSpeed: number): number | null {
    return windChill(value, windSpeed);
  }
}
/** Dew point in °C from air temperature and relative humidity. */
@Pipe({ name: 'dewPoint', standalone: true, pure: true })
export class DewPointPipe implements PipeTransform {
  transform(value: MaybeNumber, humidity: number): number | null {
    return dewPoint(value, humidity);
  }
}
/** Body mass index from kilograms and centimeters; a screening figure, not medical advice. */
@Pipe({ name: 'bodyMassIndex', standalone: true, pure: true })
export class BodyMassIndexPipe implements PipeTransform {
  transform(value: MaybeNumber, heightInCentimeters: number): number | null {
    return bodyMassIndex(value, heightInCentimeters);
  }
}
/** Estimated one-repetition maximum with the Epley formula. */
@Pipe({ name: 'oneRepMaximum', standalone: true, pure: true })
export class OneRepMaximumPipe implements PipeTransform {
  transform(value: MaybeNumber, repetitions: number): number | null {
    return oneRepMaximum(value, repetitions);
  }
}
/** Ratio of two powers in decibels. */
@Pipe({ name: 'powerToDecibels', standalone: true, pure: true })
export class PowerToDecibelsPipe implements PipeTransform {
  transform(value: MaybeNumber, reference = 1): number | null {
    return powerToDecibels(value, reference);
  }
}
/** Acidity word for a pH value. */
@Pipe({ name: 'acidityLabel', standalone: true, pure: true })
export class AcidityLabelPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return acidityLabel(value);
  }
}
/** Musical note closest to a frequency in hertz (A4 = 440). */
@Pipe({ name: 'noteFromFrequency', standalone: true, pure: true })
export class NoteFromFrequencyPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return noteFromFrequency(value);
  }
}
/** Frequency in hertz of a MIDI note number. */
@Pipe({ name: 'midiToFrequency', standalone: true, pure: true })
export class MidiToFrequencyPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return midiToFrequency(value);
  }
}
/** Amount left after radioactive or medical half-life decay. */
@Pipe({ name: 'halfLifeRemaining', standalone: true, pure: true })
export class HalfLifeRemainingPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    halfLife: number,
    elapsed: number,
    precision = 2
  ): number | null {
    return halfLifeRemaining(value, halfLife, elapsed, precision);
  }
}
/** Flag emoji of a two-letter country code. */
@Pipe({ name: 'countryFlag', standalone: true, pure: true })
export class CountryFlagPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return countryFlag(value);
  }
}
/** Predicted race time in minutes for another distance (Riegel formula). */
@Pipe({ name: 'predictedRaceTime', standalone: true, pure: true })
export class PredictedRaceTimePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    distance: number,
    targetDistance: number
  ): number | null {
    return predictedRaceTime(value, distance, targetDistance);
  }
}
/** Felt temperature in °C from air temperature and relative humidity (NWS formula); needs 27 °C or more and 40% humidity or more. */
@Pipe({ name: 'heatIndex', standalone: true, pure: true })
export class HeatIndexPipe implements PipeTransform {
  transform(value: MaybeNumber, humidity: number): number | null {
    return heatIndex(value, humidity);
  }
}
