// Generated from science.functions.ts by scripts/generate-pipes.mjs. Do not edit.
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
} from 'extra-pipe';
import type { PipeAdapter } from './json-contracts';
import { adapt, arrayOf, nullable, number, oneOf, optional, text } from './json-contracts';

export const SCIENCE_ADAPTERS = {
  distanceTo: adapt(
    distanceTo,
    [nullable(arrayOf(number)), arrayOf(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  bearingTo: adapt(
    bearingTo,
    [nullable(arrayOf(number)), arrayOf(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  compassPoint: adapt(compassPoint, [nullable(number)], (value) => [value]),
  degreesMinutesSeconds: adapt(
    degreesMinutesSeconds,
    [nullable(number), oneOf('latitude', 'longitude')],
    (value, parameters) => [value, parameters[0]],
  ),
  beaufortScale: adapt(beaufortScale, [nullable(number)], (value) => [value]),
  uvRisk: adapt(uvRisk, [nullable(number)], (value) => [value]),
  airQualityLevel: adapt(airQualityLevel, [nullable(number)], (value) => [value]),
  windChill: adapt(windChill, [nullable(number), number], (value, parameters) => [
    value,
    parameters[0],
  ]),
  dewPoint: adapt(dewPoint, [nullable(number), number], (value, parameters) => [
    value,
    parameters[0],
  ]),
  bodyMassIndex: adapt(bodyMassIndex, [nullable(number), number], (value, parameters) => [
    value,
    parameters[0],
  ]),
  oneRepMaximum: adapt(oneRepMaximum, [nullable(number), number], (value, parameters) => [
    value,
    parameters[0],
  ]),
  powerToDecibels: adapt(
    powerToDecibels,
    [nullable(number), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  acidityLabel: adapt(acidityLabel, [nullable(number)], (value) => [value]),
  noteFromFrequency: adapt(noteFromFrequency, [nullable(number)], (value) => [value]),
  midiToFrequency: adapt(midiToFrequency, [nullable(number)], (value) => [value]),
  halfLifeRemaining: adapt(
    halfLifeRemaining,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  countryFlag: adapt(countryFlag, [nullable(text)], (value) => [value]),
  predictedRaceTime: adapt(
    predictedRaceTime,
    [nullable(number), number, number],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  heatIndex: adapt(heatIndex, [nullable(number), number], (value, parameters) => [
    value,
    parameters[0],
  ]),
} satisfies Readonly<Record<string, PipeAdapter>>;
