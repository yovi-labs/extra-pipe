// Generated from colors.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import {
  hexToRgb,
  rgbToHex,
  hexToHsl,
  hslToHex,
  hexToCmyk,
  lightenColor,
  darkenColor,
  saturateColor,
  grayscaleColor,
  invertColor,
  rotateHue,
  mixColors,
  withOpacity,
  readableTextColor,
  contrastRatio,
  meetsContrast,
  isDarkColor,
  colorTints,
  colorHarmony,
  colorFromText,
  kelvinToColor,
} from 'extra-pipe';
import type { PipeAdapter } from './json-contracts';
import { adapt, nullable, number, oneOf, optional, text } from './json-contracts';

export const COLORS_ADAPTERS = {
  hexToRgb: adapt(hexToRgb, [nullable(text)], (value) => [value]),
  rgbToHex: adapt(rgbToHex, [nullable(text)], (value) => [value]),
  hexToHsl: adapt(hexToHsl, [nullable(text)], (value) => [value]),
  hslToHex: adapt(hslToHex, [nullable(text)], (value) => [value]),
  hexToCmyk: adapt(hexToCmyk, [nullable(text)], (value) => [value]),
  lightenColor: adapt(lightenColor, [nullable(text), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  darkenColor: adapt(darkenColor, [nullable(text), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  saturateColor: adapt(saturateColor, [nullable(text), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  grayscaleColor: adapt(grayscaleColor, [nullable(text)], (value) => [value]),
  invertColor: adapt(invertColor, [nullable(text)], (value) => [value]),
  rotateHue: adapt(rotateHue, [nullable(text), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  mixColors: adapt(mixColors, [nullable(text), text, optional(number)], (value, parameters) => [
    value,
    parameters[0],
    parameters[1],
  ]),
  withOpacity: adapt(withOpacity, [nullable(text), number], (value, parameters) => [
    value,
    parameters[0],
  ]),
  readableTextColor: adapt(readableTextColor, [nullable(text)], (value) => [value]),
  contrastRatio: adapt(contrastRatio, [nullable(text), text], (value, parameters) => [
    value,
    parameters[0],
  ]),
  meetsContrast: adapt(
    meetsContrast,
    [nullable(text), text, optional(oneOf('AA', 'AAA'))],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  isDarkColor: adapt(isDarkColor, [nullable(text)], (value) => [value]),
  colorTints: adapt(colorTints, [nullable(text), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  colorHarmony: adapt(colorHarmony, [nullable(text), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  colorFromText: adapt(colorFromText, [nullable(text)], (value) => [value]),
  kelvinToColor: adapt(kelvinToColor, [nullable(number)], (value) => [value]),
} satisfies Readonly<Record<string, PipeAdapter>>;
