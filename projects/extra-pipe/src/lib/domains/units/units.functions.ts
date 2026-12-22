import {
  convert,
  convertWith,
  MaybeNumber,
  round,
} from '../../internal/transform';

// Length
/** Convert inches to centimeters. @example inchesToCentimeters(10, 2) // 25.4 */
export function inchesToCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.01, precision);
}
/** Convert centimeters to inches. @example centimetersToInches(25.4, 2) // 10 */
export function centimetersToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 0.0254, precision);
}
/** Convert inches to millimeters. @example inchesToMillimeters(1, 2) // 25.4 */
export function inchesToMillimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.001, precision);
}
/** Convert millimeters to inches. @example millimetersToInches(25.4, 2) // 1 */
export function millimetersToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0254, precision);
}
/** Convert inches to meters. @example inchesToMeters(100, 2) // 2.54 */
export function inchesToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 1, precision);
}
/** Convert meters to inches. @example metersToInches(2.54, 2) // 100 */
export function metersToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.0254, precision);
}
/** Convert feet to meters. @example feetToMeters(6, 4) // 1.8288 */
export function feetToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 1, precision);
}
/** Convert meters to feet. @example metersToFeet(1.8288, 2) // 6 */
export function metersToFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.3048, precision);
}
/** Convert feet to centimeters. @example feetToCentimeters(1, 2) // 30.48 */
export function feetToCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 0.01, precision);
}
/** Convert centimeters to feet. @example centimetersToFeet(30.48, 2) // 1 */
export function centimetersToFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 0.3048, precision);
}
/** Convert feet to inches. @example feetToInches(5, 2) // 60 */
export function feetToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 0.0254, precision);
}
/** Convert inches to feet. @example inchesToFeet(60, 2) // 5 */
export function inchesToFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.3048, precision);
}
/** Convert yards to meters. @example yardsToMeters(100, 2) // 91.44 */
export function yardsToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.9144, 1, precision);
}
/** Convert meters to yards. @example metersToYards(91.44, 2) // 100 */
export function metersToYards(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.9144, precision);
}
/** Convert yards to feet. @example yardsToFeet(3, 2) // 9 */
export function yardsToFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.9144, 0.3048, precision);
}
/** Convert feet to yards. @example feetToYards(9, 2) // 3 */
export function feetToYards(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 0.9144, precision);
}
/** Convert miles to kilometers. @example milesToKilometers(26.2, 4) // 42.1648 */
export function milesToKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1609.344, 1000, precision);
}
/** Convert kilometers to miles. @example kilometersToMiles(42.1648, 2) // 26.2 */
export function kilometersToMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1609.344, precision);
}
/** Convert miles to meters. @example milesToMeters(1, 3) // 1609.344 */
export function milesToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1609.344, 1, precision);
}
/** Convert meters to miles. @example metersToMiles(1609.344, 2) // 1 */
export function metersToMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1609.344, precision);
}
/** Convert miles to feet. @example milesToFeet(1, 2) // 5280 */
export function milesToFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1609.344, 0.3048, precision);
}
/** Convert feet to miles. @example feetToMiles(5280, 2) // 1 */
export function feetToMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 1609.344, precision);
}
/** Convert miles to yards. @example milesToYards(1, 2) // 1760 */
export function milesToYards(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1609.344, 0.9144, precision);
}
/** Convert yards to miles. @example yardsToMiles(1760, 2) // 1 */
export function yardsToMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.9144, 1609.344, precision);
}
/** Convert nautical miles to kilometers. @example nauticalMilesToKilometers(10, 2) // 18.52 */
export function nauticalMilesToKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1852, 1000, precision);
}
/** Convert kilometers to nautical miles. @example kilometersToNauticalMiles(18.52, 2) // 10 */
export function kilometersToNauticalMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1852, precision);
}
/** Convert nautical miles to miles. @example nauticalMilesToMiles(1, 4) // 1.1508 */
export function nauticalMilesToMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1852, 1609.344, precision);
}
/** Convert miles to nautical miles. @example milesToNauticalMiles(1.1508, 2) // 1 */
export function milesToNauticalMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1609.344, 1852, precision);
}
/** Convert kilometers to meters. @example kilometersToMeters(1.5, 2) // 1500 */
export function kilometersToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert meters to kilometers. @example metersToKilometers(1500, 2) // 1.5 */
export function metersToKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert meters to centimeters. @example metersToCentimeters(1.8, 2) // 180 */
export function metersToCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.01, precision);
}
/** Convert centimeters to meters. @example centimetersToMeters(180, 2) // 1.8 */
export function centimetersToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 1, precision);
}
/** Convert centimeters to millimeters. @example centimetersToMillimeters(2.5, 2) // 25 */
export function centimetersToMillimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 0.001, precision);
}
/** Convert millimeters to centimeters. @example millimetersToCentimeters(25, 2) // 2.5 */
export function millimetersToCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.01, precision);
}
/** Convert meters to millimeters. @example metersToMillimeters(1.2, 2) // 1200 */
export function metersToMillimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.001, precision);
}
/** Convert millimeters to meters. @example millimetersToMeters(1200, 2) // 1.2 */
export function millimetersToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 1, precision);
}
/** Convert millimeters to micrometers. @example millimetersToMicrometers(0.5, 2) // 500 */
export function millimetersToMicrometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.000001, precision);
}
/** Convert micrometers to millimeters. @example micrometersToMillimeters(500, 2) // 0.5 */
export function micrometersToMillimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 0.001, precision);
}
/** Convert micrometers to nanometers. @example micrometersToNanometers(0.7, 2) // 700 */
export function micrometersToNanometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 1e-9, precision);
}
/** Convert nanometers to micrometers. @example nanometersToMicrometers(700, 2) // 0.7 */
export function nanometersToMicrometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1e-9, 0.000001, precision);
}
/** Convert fathoms to meters. @example fathomsToMeters(10, 3) // 18.288 */
export function fathomsToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.8288, 1, precision);
}
/** Convert meters to fathoms. @example metersToFathoms(18.288, 2) // 10 */
export function metersToFathoms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1.8288, precision);
}
/** Convert fathoms to feet. @example fathomsToFeet(2, 2) // 12 */
export function fathomsToFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.8288, 0.3048, precision);
}
/** Convert feet to fathoms. @example feetToFathoms(12, 2) // 2 */
export function feetToFathoms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 1.8288, precision);
}
/** Convert furlongs to meters. @example furlongsToMeters(1, 3) // 201.168 */
export function furlongsToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 201.168, 1, precision);
}
/** Convert meters to furlongs. @example metersToFurlongs(201.168, 2) // 1 */
export function metersToFurlongs(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 201.168, precision);
}
/** Convert furlongs to miles. @example furlongsToMiles(8, 2) // 1 */
export function furlongsToMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 201.168, 1609.344, precision);
}
/** Convert miles to furlongs. @example milesToFurlongs(1, 2) // 8 */
export function milesToFurlongs(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1609.344, 201.168, precision);
}
/** Convert light years to kilometers. @example lightYearsToKilometers(1) // 9460730472580.8 */
export function lightYearsToKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9460730472580800, 1000, precision);
}
/** Convert kilometers to light years. @example kilometersToLightYears(9460730472580.8) // 1 */
export function kilometersToLightYears(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 9460730472580800, precision);
}
/** Convert parsecs to light years. @example parsecsToLightYears(1, 4) // 3.2616 */
export function parsecsToLightYears(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 30856775814913670, 9460730472580800, precision);
}
/** Convert light years to parsecs. @example lightYearsToParsecs(3.2616, 2) // 1 */
export function lightYearsToParsecs(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9460730472580800, 30856775814913670, precision);
}
/** Convert astronomical units to kilometers. @example astronomicalUnitsToKilometers(1, 2) // 149597870.7 */
export function astronomicalUnitsToKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 149597870700, 1000, precision);
}
/** Convert kilometers to astronomical units. @example kilometersToAstronomicalUnits(149597870.7, 2) // 1 */
export function kilometersToAstronomicalUnits(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 149597870700, precision);
}
/** Convert light years to astronomical units. @example lightYearsToAstronomicalUnits(1, 4) // 63241.0771 */
export function lightYearsToAstronomicalUnits(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9460730472580800, 149597870700, precision);
}
/** Convert astronomical units to light years. @example astronomicalUnitsToLightYears(63241.0771, 2) // 1 */
export function astronomicalUnitsToLightYears(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 149597870700, 9460730472580800, precision);
}
/** Convert angstroms to nanometers. @example angstromsToNanometers(10, 2) // 1 */
export function angstromsToNanometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1e-10, 1e-9, precision);
}
/** Convert nanometers to angstroms. @example nanometersToAngstroms(1, 2) // 10 */
export function nanometersToAngstroms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1e-9, 1e-10, precision);
}
/** Convert mils to millimeters. @example milsToMillimeters(100, 2) // 2.54 */
export function milsToMillimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0000254, 0.001, precision);
}
/** Convert millimeters to mils. @example millimetersToMils(2.54, 2) // 100 */
export function millimetersToMils(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0000254, precision);
}
/** Convert inches to mils. @example inchesToMils(0.5, 2) // 500 */
export function inchesToMils(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.0000254, precision);
}
/** Convert mils to inches. @example milsToInches(500, 2) // 0.5 */
export function milsToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0000254, 0.0254, precision);
}
/** Convert points (72 per inch) to millimeters. @example pointsToMillimeters(72, 2) // 25.4 */
export function pointsToMillimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 72, 0.001, precision);
}
/** Convert millimeters to points (72 per inch). @example millimetersToPoints(25.4, 2) // 72 */
export function millimetersToPoints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0254 / 72, precision);
}
/** Convert inches to points (72 per inch). @example inchesToPoints(2, 2) // 144 */
export function inchesToPoints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.0254 / 72, precision);
}
/** Convert points (72 per inch) to inches. @example pointsToInches(144, 2) // 2 */
export function pointsToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 72, 0.0254, precision);
}
/** Convert picas to points (72 per inch). @example picasToPoints(3, 2) // 36 */
export function picasToPoints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 6, 0.0254 / 72, precision);
}
/** Convert points (72 per inch) to picas. @example pointsToPicas(36, 2) // 3 */
export function pointsToPicas(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 72, 0.0254 / 6, precision);
}
/** Convert CSS pixels (96 per inch) to points (72 per inch). @example cssPixelsToPoints(16, 2) // 12 */
export function cssPixelsToPoints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 96, 0.0254 / 72, precision);
}
/** Convert points (72 per inch) to CSS pixels (96 per inch). @example pointsToCssPixels(12, 2) // 16 */
export function pointsToCssPixels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 72, 0.0254 / 96, precision);
}
/** Convert inches to CSS pixels (96 per inch). @example inchesToCssPixels(1, 2) // 96 */
export function inchesToCssPixels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.0254 / 96, precision);
}
/** Convert CSS pixels (96 per inch) to inches. @example cssPixelsToInches(96, 2) // 1 */
export function cssPixelsToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 96, 0.0254, precision);
}
/** Convert centimeters to CSS pixels (96 per inch). @example centimetersToCssPixels(2.54, 2) // 96 */
export function centimetersToCssPixels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 0.0254 / 96, precision);
}
/** Convert CSS pixels (96 per inch) to centimeters. @example cssPixelsToCentimeters(96, 2) // 2.54 */
export function cssPixelsToCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254 / 96, 0.01, precision);
}
/** Convert chains to meters. @example chainsToMeters(1, 4) // 20.1168 */
export function chainsToMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 20.1168, 1, precision);
}
/** Convert meters to chains. @example metersToChains(20.1168, 2) // 1 */
export function metersToChains(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 20.1168, precision);
}
/** Convert hands to centimeters. @example handsToCentimeters(15, 2) // 152.4 */
export function handsToCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.1016, 0.01, precision);
}
/** Convert centimeters to hands. @example centimetersToHands(152.4, 2) // 15 */
export function centimetersToHands(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 0.1016, precision);
}
/** Convert hands to inches. @example handsToInches(15, 2) // 60 */
export function handsToInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.1016, 0.0254, precision);
}
/** Convert inches to hands. @example inchesToHands(60, 2) // 15 */
export function inchesToHands(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0254, 0.1016, precision);
}
/** Convert leagues to kilometers. @example leaguesToKilometers(1, 6) // 4.828032 */
export function leaguesToKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4828.032, 1000, precision);
}
/** Convert kilometers to leagues. @example kilometersToLeagues(4.828032, 2) // 1 */
export function kilometersToLeagues(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 4828.032, precision);
}

// Mass
/** Convert kilograms to grams. @example kilogramsToGrams(1.25, 2) // 1250 */
export function kilogramsToGrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.001, precision);
}
/** Convert grams to kilograms. @example gramsToKilograms(1250, 2) // 1.25 */
export function gramsToKilograms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 1, precision);
}
/** Convert grams to milligrams. @example gramsToMilligrams(0.5, 2) // 500 */
export function gramsToMilligrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.000001, precision);
}
/** Convert milligrams to grams. @example milligramsToGrams(500, 2) // 0.5 */
export function milligramsToGrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 0.001, precision);
}
/** Convert milligrams to micrograms. @example milligramsToMicrograms(1.5, 2) // 1500 */
export function milligramsToMicrograms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 1e-9, precision);
}
/** Convert micrograms to milligrams. @example microgramsToMilligrams(1500, 2) // 1.5 */
export function microgramsToMilligrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1e-9, 0.000001, precision);
}
/** Convert kilograms to pounds. @example kilogramsToPounds(70, 4) // 154.3236 */
export function kilogramsToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.45359237, precision);
}
/** Convert pounds to kilograms. @example poundsToKilograms(154.3236, 2) // 70 */
export function poundsToKilograms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 1, precision);
}
/** Convert ounces to grams. @example ouncesToGrams(8, 4) // 226.7962 */
export function ouncesToGrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.028349523125, 0.001, precision);
}
/** Convert grams to ounces. @example gramsToOunces(226.7962, 2) // 8 */
export function gramsToOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.028349523125, precision);
}
/** Convert pounds to ounces. @example poundsToOunces(2, 2) // 32 */
export function poundsToOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 0.028349523125, precision);
}
/** Convert ounces to pounds. @example ouncesToPounds(32, 2) // 2 */
export function ouncesToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.028349523125, 0.45359237, precision);
}
/** Convert stones to kilograms. @example stonesToKilograms(11, 4) // 69.8532 */
export function stonesToKilograms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 6.35029318, 1, precision);
}
/** Convert kilograms to stones. @example kilogramsToStones(69.8532, 2) // 11 */
export function kilogramsToStones(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 6.35029318, precision);
}
/** Convert stones to pounds. @example stonesToPounds(10, 2) // 140 */
export function stonesToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 6.35029318, 0.45359237, precision);
}
/** Convert pounds to stones. @example poundsToStones(140, 2) // 10 */
export function poundsToStones(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 6.35029318, precision);
}
/** Convert tonnes to kilograms. @example tonnesToKilograms(2.5, 2) // 2500 */
export function tonnesToKilograms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert kilograms to tonnes. @example kilogramsToTonnes(2500, 2) // 2.5 */
export function kilogramsToTonnes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert tonnes to pounds. @example tonnesToPounds(1, 4) // 2204.6226 */
export function tonnesToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 0.45359237, precision);
}
/** Convert pounds to tonnes. @example poundsToTonnes(2204.6226, 2) // 1 */
export function poundsToTonnes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 1000, precision);
}
/** Convert short tons to pounds. @example shortTonsToPounds(1, 2) // 2000 */
export function shortTonsToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 907.18474, 0.45359237, precision);
}
/** Convert pounds to short tons. @example poundsToShortTons(2000, 2) // 1 */
export function poundsToShortTons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 907.18474, precision);
}
/** Convert short tons to tonnes. @example shortTonsToTonnes(10, 4) // 9.0718 */
export function shortTonsToTonnes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 907.18474, 1000, precision);
}
/** Convert tonnes to short tons. @example tonnesToShortTons(9.0718, 2) // 10 */
export function tonnesToShortTons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 907.18474, precision);
}
/** Convert long tons to tonnes. @example longTonsToTonnes(10, 4) // 10.1605 */
export function longTonsToTonnes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1016.0469088, 1000, precision);
}
/** Convert tonnes to long tons. @example tonnesToLongTons(10.1605, 2) // 10 */
export function tonnesToLongTons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1016.0469088, precision);
}
/** Convert long tons to pounds. @example longTonsToPounds(1, 2) // 2240 */
export function longTonsToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1016.0469088, 0.45359237, precision);
}
/** Convert pounds to long tons. @example poundsToLongTons(2240, 2) // 1 */
export function poundsToLongTons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 1016.0469088, precision);
}
/** Convert carats to grams. @example caratsToGrams(5, 2) // 1 */
export function caratsToGrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0002, 0.001, precision);
}
/** Convert grams to carats. @example gramsToCarats(1, 2) // 5 */
export function gramsToCarats(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0002, precision);
}
/** Convert grains to milligrams. @example grainsToMilligrams(1, 4) // 64.7989 */
export function grainsToMilligrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.00006479891, 0.000001, precision);
}
/** Convert milligrams to grains. @example milligramsToGrains(64.7989, 2) // 1 */
export function milligramsToGrains(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 0.00006479891, precision);
}
/** Convert troy ounces to grams. @example troyOuncesToGrams(1, 4) // 31.1035 */
export function troyOuncesToGrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0311034768, 0.001, precision);
}
/** Convert grams to troy ounces. @example gramsToTroyOunces(31.1035, 2) // 1 */
export function gramsToTroyOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0311034768, precision);
}
/** Convert troy ounces to ounces. @example troyOuncesToOunces(1, 4) // 1.0971 */
export function troyOuncesToOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0311034768, 0.028349523125, precision);
}
/** Convert ounces to troy ounces. @example ouncesToTroyOunces(1.0971, 2) // 1 */
export function ouncesToTroyOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.028349523125, 0.0311034768, precision);
}
/** Convert pounds to grams. @example poundsToGrams(1, 4) // 453.5924 */
export function poundsToGrams(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.45359237, 0.001, precision);
}
/** Convert grams to pounds. @example gramsToPounds(453.5924, 2) // 1 */
export function gramsToPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.45359237, precision);
}
/** Convert kilograms to ounces. @example kilogramsToOunces(1, 3) // 35.274 */
export function kilogramsToOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.028349523125, precision);
}
/** Convert ounces to kilograms. @example ouncesToKilograms(35.274, 2) // 1 */
export function ouncesToKilograms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.028349523125, 1, precision);
}

// Area
/** Convert square meters to square feet. @example squareMetersToSquareFeet(50, 4) // 538.1955 */
export function squareMetersToSquareFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.09290304, precision);
}
/** Convert square feet to square meters. @example squareFeetToSquareMeters(538.1955, 2) // 50 */
export function squareFeetToSquareMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.09290304, 1, precision);
}
/** Convert square miles to square kilometers. @example squareMilesToSquareKilometers(1, 2) // 2.59 */
export function squareMilesToSquareKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 2589988.110336, 1000000, precision);
}
/** Convert square kilometers to square miles. @example squareKilometersToSquareMiles(2.59, 2) // 1 */
export function squareKilometersToSquareMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 2589988.110336, precision);
}
/** Convert hectares to acres. @example hectaresToAcres(1, 4) // 2.4711 */
export function hectaresToAcres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10000, 4046.8564224, precision);
}
/** Convert acres to hectares. @example acresToHectares(2.4711, 2) // 1 */
export function acresToHectares(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4046.8564224, 10000, precision);
}
/** Convert hectares to square meters. @example hectaresToSquareMeters(2, 2) // 20000 */
export function hectaresToSquareMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10000, 1, precision);
}
/** Convert square meters to hectares. @example squareMetersToHectares(20000, 2) // 2 */
export function squareMetersToHectares(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 10000, precision);
}
/** Convert acres to square feet. @example acresToSquareFeet(1, 2) // 43560 */
export function acresToSquareFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4046.8564224, 0.09290304, precision);
}
/** Convert square feet to acres. @example squareFeetToAcres(43560, 2) // 1 */
export function squareFeetToAcres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.09290304, 4046.8564224, precision);
}
/** Convert acres to square meters. @example acresToSquareMeters(1, 4) // 4046.8564 */
export function acresToSquareMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4046.8564224, 1, precision);
}
/** Convert square meters to acres. @example squareMetersToAcres(4046.8564, 2) // 1 */
export function squareMetersToAcres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 4046.8564224, precision);
}
/** Convert square inches to square centimeters. @example squareInchesToSquareCentimeters(10, 3) // 64.516 */
export function squareInchesToSquareCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.00064516, 0.0001, precision);
}
/** Convert square centimeters to square inches. @example squareCentimetersToSquareInches(64.516, 2) // 10 */
export function squareCentimetersToSquareInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0001, 0.00064516, precision);
}
/** Convert square yards to square meters. @example squareYardsToSquareMeters(10, 4) // 8.3613 */
export function squareYardsToSquareMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.83612736, 1, precision);
}
/** Convert square meters to square yards. @example squareMetersToSquareYards(8.3613, 2) // 10 */
export function squareMetersToSquareYards(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.83612736, precision);
}
/** Convert square miles to acres. @example squareMilesToAcres(1, 2) // 640 */
export function squareMilesToAcres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 2589988.110336, 4046.8564224, precision);
}
/** Convert acres to square miles. @example acresToSquareMiles(640, 2) // 1 */
export function acresToSquareMiles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4046.8564224, 2589988.110336, precision);
}
/** Convert square kilometers to hectares. @example squareKilometersToHectares(3, 2) // 300 */
export function squareKilometersToHectares(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 10000, precision);
}
/** Convert hectares to square kilometers. @example hectaresToSquareKilometers(300, 2) // 3 */
export function hectaresToSquareKilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10000, 1000000, precision);
}
/** Convert square meters to square centimeters. @example squareMetersToSquareCentimeters(0.5, 2) // 5000 */
export function squareMetersToSquareCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.0001, precision);
}
/** Convert square centimeters to square meters. @example squareCentimetersToSquareMeters(5000, 2) // 0.5 */
export function squareCentimetersToSquareMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0001, 1, precision);
}
/** Convert square feet to square inches. @example squareFeetToSquareInches(2, 2) // 288 */
export function squareFeetToSquareInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.09290304, 0.00064516, precision);
}
/** Convert square inches to square feet. @example squareInchesToSquareFeet(288, 2) // 2 */
export function squareInchesToSquareFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.00064516, 0.09290304, precision);
}
/** Convert square yards to square feet. @example squareYardsToSquareFeet(4, 2) // 36 */
export function squareYardsToSquareFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.83612736, 0.09290304, precision);
}
/** Convert square feet to square yards. @example squareFeetToSquareYards(36, 2) // 4 */
export function squareFeetToSquareYards(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.09290304, 0.83612736, precision);
}

// Volume
/** Convert US gallons to liters. @example usGallonsToLiters(10, 4) // 37.8541 */
export function usGallonsToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.785411784, 1, precision);
}
/** Convert liters to US gallons. @example litersToUsGallons(37.8541, 2) // 10 */
export function litersToUsGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 3.785411784, precision);
}
/** Convert UK gallons to liters. @example ukGallonsToLiters(10, 4) // 45.4609 */
export function ukGallonsToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4.54609, 1, precision);
}
/** Convert liters to UK gallons. @example litersToUkGallons(45.4609, 2) // 10 */
export function litersToUkGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 4.54609, precision);
}
/** Convert liters to milliliters. @example litersToMilliliters(0.75, 2) // 750 */
export function litersToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.001, precision);
}
/** Convert milliliters to liters. @example millilitersToLiters(750, 2) // 0.75 */
export function millilitersToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 1, precision);
}
/** Convert US fluid ounces to milliliters. @example usFluidOuncesToMilliliters(12, 4) // 354.8824 */
export function usFluidOuncesToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0295735295625, 0.001, precision);
}
/** Convert milliliters to US fluid ounces. @example millilitersToUsFluidOunces(354.8824, 2) // 12 */
export function millilitersToUsFluidOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0295735295625, precision);
}
/** Convert liters to US pints. @example litersToUsPints(1, 4) // 2.1134 */
export function litersToUsPints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.473176473, precision);
}
/** Convert US pints to liters. @example usPintsToLiters(2.1134, 2) // 1 */
export function usPintsToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.473176473, 1, precision);
}
/** Convert liters to US quarts. @example litersToUsQuarts(1, 4) // 1.0567 */
export function litersToUsQuarts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.946352946, precision);
}
/** Convert US quarts to liters. @example usQuartsToLiters(1.0567, 2) // 1 */
export function usQuartsToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.946352946, 1, precision);
}
/** Convert US cups to milliliters. @example usCupsToMilliliters(2, 4) // 473.1765 */
export function usCupsToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.2365882365, 0.001, precision);
}
/** Convert milliliters to US cups. @example millilitersToUsCups(473.1765, 2) // 2 */
export function millilitersToUsCups(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.2365882365, precision);
}
/** Convert US tablespoons to milliliters. @example tablespoonsToMilliliters(1, 4) // 14.7868 */
export function tablespoonsToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01478676478125, 0.001, precision);
}
/** Convert milliliters to US tablespoons. @example millilitersToTablespoons(14.7868, 2) // 1 */
export function millilitersToTablespoons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.01478676478125, precision);
}
/** Convert US teaspoons to milliliters. @example teaspoonsToMilliliters(1, 4) // 4.9289 */
export function teaspoonsToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.00492892159375, 0.001, precision);
}
/** Convert milliliters to US teaspoons. @example millilitersToTeaspoons(4.9289, 2) // 1 */
export function millilitersToTeaspoons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.00492892159375, precision);
}
/** Convert US tablespoons to US teaspoons. @example tablespoonsToTeaspoons(2, 2) // 6 */
export function tablespoonsToTeaspoons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01478676478125, 0.00492892159375, precision);
}
/** Convert US teaspoons to US tablespoons. @example teaspoonsToTablespoons(6, 2) // 2 */
export function teaspoonsToTablespoons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.00492892159375, 0.01478676478125, precision);
}
/** Convert US cups to US tablespoons. @example usCupsToTablespoons(1, 2) // 16 */
export function usCupsToTablespoons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.2365882365, 0.01478676478125, precision);
}
/** Convert US tablespoons to US cups. @example tablespoonsToUsCups(16, 2) // 1 */
export function tablespoonsToUsCups(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01478676478125, 0.2365882365, precision);
}
/** Convert US cups to US fluid ounces. @example usCupsToUsFluidOunces(1, 2) // 8 */
export function usCupsToUsFluidOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.2365882365, 0.0295735295625, precision);
}
/** Convert US fluid ounces to US cups. @example usFluidOuncesToUsCups(8, 2) // 1 */
export function usFluidOuncesToUsCups(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0295735295625, 0.2365882365, precision);
}
/** Convert US gallons to US quarts. @example usGallonsToUsQuarts(1, 2) // 4 */
export function usGallonsToUsQuarts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.785411784, 0.946352946, precision);
}
/** Convert US quarts to US gallons. @example usQuartsToUsGallons(4, 2) // 1 */
export function usQuartsToUsGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.946352946, 3.785411784, precision);
}
/** Convert US quarts to US pints. @example usQuartsToUsPints(1, 2) // 2 */
export function usQuartsToUsPints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.946352946, 0.473176473, precision);
}
/** Convert US pints to US quarts. @example usPintsToUsQuarts(2, 2) // 1 */
export function usPintsToUsQuarts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.473176473, 0.946352946, precision);
}
/** Convert US pints to US cups. @example usPintsToUsCups(1, 2) // 2 */
export function usPintsToUsCups(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.473176473, 0.2365882365, precision);
}
/** Convert US cups to US pints. @example usCupsToUsPints(2, 2) // 1 */
export function usCupsToUsPints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.2365882365, 0.473176473, precision);
}
/** Convert cubic meters to liters. @example cubicMetersToLiters(1.5, 2) // 1500 */
export function cubicMetersToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert liters to cubic meters. @example litersToCubicMeters(1500, 2) // 1.5 */
export function litersToCubicMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert cubic meters to cubic feet. @example cubicMetersToCubicFeet(1, 4) // 35.3147 */
export function cubicMetersToCubicFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 28.316846592, precision);
}
/** Convert cubic feet to cubic meters. @example cubicFeetToCubicMeters(35.3147, 2) // 1 */
export function cubicFeetToCubicMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 28.316846592, 1000, precision);
}
/** Convert cubic inches to milliliters. @example cubicInchesToMilliliters(1, 4) // 16.3871 */
export function cubicInchesToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.016387064, 0.001, precision);
}
/** Convert milliliters to cubic inches. @example millilitersToCubicInches(16.3871, 2) // 1 */
export function millilitersToCubicInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.016387064, precision);
}
/** Convert cubic feet to liters. @example cubicFeetToLiters(1, 4) // 28.3168 */
export function cubicFeetToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 28.316846592, 1, precision);
}
/** Convert liters to cubic feet. @example litersToCubicFeet(28.3168, 2) // 1 */
export function litersToCubicFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 28.316846592, precision);
}
/** Convert cubic feet to US gallons. @example cubicFeetToUsGallons(1, 4) // 7.4805 */
export function cubicFeetToUsGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 28.316846592, 3.785411784, precision);
}
/** Convert US gallons to cubic feet. @example usGallonsToCubicFeet(7.4805, 2) // 1 */
export function usGallonsToCubicFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.785411784, 28.316846592, precision);
}
/** Convert cubic yards to cubic meters. @example cubicYardsToCubicMeters(10, 4) // 7.6455 */
export function cubicYardsToCubicMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 764.554857984, 1000, precision);
}
/** Convert cubic meters to cubic yards. @example cubicMetersToCubicYards(7.6455, 2) // 10 */
export function cubicMetersToCubicYards(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 764.554857984, precision);
}
/** Convert oil barrels to liters. @example oilBarrelsToLiters(1, 4) // 158.9873 */
export function oilBarrelsToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 158.987294928, 1, precision);
}
/** Convert liters to oil barrels. @example litersToOilBarrels(158.9873, 2) // 1 */
export function litersToOilBarrels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 158.987294928, precision);
}
/** Convert oil barrels to US gallons. @example oilBarrelsToUsGallons(1, 2) // 42 */
export function oilBarrelsToUsGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 158.987294928, 3.785411784, precision);
}
/** Convert US gallons to oil barrels. @example usGallonsToOilBarrels(42, 2) // 1 */
export function usGallonsToOilBarrels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.785411784, 158.987294928, precision);
}
/** Convert UK gallons to US gallons. @example ukGallonsToUsGallons(1, 4) // 1.2009 */
export function ukGallonsToUsGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4.54609, 3.785411784, precision);
}
/** Convert US gallons to UK gallons. @example usGallonsToUkGallons(1.2009, 2) // 1 */
export function usGallonsToUkGallons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.785411784, 4.54609, precision);
}
/** Convert UK pints to milliliters. @example ukPintsToMilliliters(1, 4) // 568.2613 */
export function ukPintsToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.56826125, 0.001, precision);
}
/** Convert milliliters to UK pints. @example millilitersToUkPints(568.2613, 2) // 1 */
export function millilitersToUkPints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.56826125, precision);
}
/** Convert US pints to milliliters. @example usPintsToMilliliters(1, 4) // 473.1765 */
export function usPintsToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.473176473, 0.001, precision);
}
/** Convert milliliters to US pints. @example millilitersToUsPints(473.1765, 2) // 1 */
export function millilitersToUsPints(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.473176473, precision);
}
/** Convert UK fluid ounces to milliliters. @example ukFluidOuncesToMilliliters(1, 4) // 28.4131 */
export function ukFluidOuncesToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0284130625, 0.001, precision);
}
/** Convert milliliters to UK fluid ounces. @example millilitersToUkFluidOunces(28.4131, 2) // 1 */
export function millilitersToUkFluidOunces(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.0284130625, precision);
}
/** Convert acre feet to cubic meters. @example acreFeetToCubicMeters(1, 4) // 1233.4818 */
export function acreFeetToCubicMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1233481.83754752, 1000, precision);
}
/** Convert cubic meters to acre feet. @example cubicMetersToAcreFeet(1233.4818, 2) // 1 */
export function cubicMetersToAcreFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1233481.83754752, precision);
}
/** Convert US bushels to liters. @example usBushelsToLiters(1, 4) // 35.2391 */
export function usBushelsToLiters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 35.23907016688, 1, precision);
}
/** Convert liters to US bushels. @example litersToUsBushels(35.2391, 2) // 1 */
export function litersToUsBushels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 35.23907016688, precision);
}
/** Convert deciliters to milliliters. @example decilitersToMilliliters(2, 2) // 200 */
export function decilitersToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.1, 0.001, precision);
}
/** Convert milliliters to deciliters. @example millilitersToDeciliters(200, 2) // 2 */
export function millilitersToDeciliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.1, precision);
}
/** Convert centiliters to milliliters. @example centilitersToMilliliters(75, 2) // 750 */
export function centilitersToMilliliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 0.001, precision);
}
/** Convert milliliters to centiliters. @example millilitersToCentiliters(750, 2) // 75 */
export function millilitersToCentiliters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.01, precision);
}

// Speed
/** Convert miles per hour to kilometers per hour. @example milesPerHourToKilometersPerHour(60, 4) // 96.5606 */
export function milesPerHourToKilometersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.609344, 1, precision);
}
/** Convert kilometers per hour to miles per hour. @example kilometersPerHourToMilesPerHour(96.5606, 2) // 60 */
export function kilometersPerHourToMilesPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1.609344, precision);
}
/** Convert meters per second to kilometers per hour. @example metersPerSecondToKilometersPerHour(10, 2) // 36 */
export function metersPerSecondToKilometersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.6, 1, precision);
}
/** Convert kilometers per hour to meters per second. @example kilometersPerHourToMetersPerSecond(36, 2) // 10 */
export function kilometersPerHourToMetersPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 3.6, precision);
}
/** Convert miles per hour to meters per second. @example milesPerHourToMetersPerSecond(100, 3) // 44.704 */
export function milesPerHourToMetersPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.609344, 3.6, precision);
}
/** Convert meters per second to miles per hour. @example metersPerSecondToMilesPerHour(44.704, 2) // 100 */
export function metersPerSecondToMilesPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.6, 1.609344, precision);
}
/** Convert knots to kilometers per hour. @example knotsToKilometersPerHour(20, 2) // 37.04 */
export function knotsToKilometersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.852, 1, precision);
}
/** Convert kilometers per hour to knots. @example kilometersPerHourToKnots(37.04, 2) // 20 */
export function kilometersPerHourToKnots(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1.852, precision);
}
/** Convert knots to miles per hour. @example knotsToMilesPerHour(100, 4) // 115.0779 */
export function knotsToMilesPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.852, 1.609344, precision);
}
/** Convert miles per hour to knots. @example milesPerHourToKnots(115.0779, 2) // 100 */
export function milesPerHourToKnots(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.609344, 1.852, precision);
}
/** Convert knots to meters per second. @example knotsToMetersPerSecond(10, 4) // 5.1444 */
export function knotsToMetersPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.852, 3.6, precision);
}
/** Convert meters per second to knots. @example metersPerSecondToKnots(5.1444, 2) // 10 */
export function metersPerSecondToKnots(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.6, 1.852, precision);
}
/** Convert feet per second to meters per second. @example feetPerSecondToMetersPerSecond(10, 3) // 3.048 */
export function feetPerSecondToMetersPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.09728, 3.6, precision);
}
/** Convert meters per second to feet per second. @example metersPerSecondToFeetPerSecond(3.048, 2) // 10 */
export function metersPerSecondToFeetPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3.6, 1.09728, precision);
}
/** Convert miles per hour to feet per second. @example milesPerHourToFeetPerSecond(60, 2) // 88 */
export function milesPerHourToFeetPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.609344, 1.09728, precision);
}
/** Convert feet per second to miles per hour. @example feetPerSecondToMilesPerHour(88, 2) // 60 */
export function feetPerSecondToMilesPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.09728, 1.609344, precision);
}
/** Convert Mach (340.29 m/s, sea level at 15 °C) to kilometers per hour. @example machToKilometersPerHour(1, 3) // 1225.044 */
export function machToKilometersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1225.044, 1, precision);
}
/** Convert kilometers per hour to Mach (340.29 m/s, sea level at 15 °C). @example kilometersPerHourToMach(1225.044, 2) // 1 */
export function kilometersPerHourToMach(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1225.044, precision);
}

// Time
/** Convert seconds to milliseconds. @example secondsToMilliseconds(1.5, 2) // 1500 */
export function secondsToMilliseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.001, precision);
}
/** Convert milliseconds to seconds. @example millisecondsToSeconds(1500, 2) // 1.5 */
export function millisecondsToSeconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 1, precision);
}
/** Convert minutes to seconds. @example minutesToSeconds(2.5, 2) // 150 */
export function minutesToSeconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 1, precision);
}
/** Convert seconds to minutes. @example secondsToMinutes(150, 2) // 2.5 */
export function secondsToMinutes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 60, precision);
}
/** Convert hours to minutes. @example hoursToMinutes(1.5, 2) // 90 */
export function hoursToMinutes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 60, precision);
}
/** Convert minutes to hours. @example minutesToHours(90, 2) // 1.5 */
export function minutesToHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 3600, precision);
}
/** Convert days to hours. @example daysToHours(2, 2) // 48 */
export function daysToHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 86400, 3600, precision);
}
/** Convert hours to days. @example hoursToDays(48, 2) // 2 */
export function hoursToDays(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 86400, precision);
}
/** Convert weeks to days. @example weeksToDays(2, 2) // 14 */
export function weeksToDays(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 604800, 86400, precision);
}
/** Convert days to weeks. @example daysToWeeks(14, 2) // 2 */
export function daysToWeeks(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 86400, 604800, precision);
}
/** Convert hours to seconds. @example hoursToSeconds(1, 2) // 3600 */
export function hoursToSeconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 1, precision);
}
/** Convert seconds to hours. @example secondsToHours(3600, 2) // 1 */
export function secondsToHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 3600, precision);
}
/** Convert days to seconds. @example daysToSeconds(1, 2) // 86400 */
export function daysToSeconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 86400, 1, precision);
}
/** Convert seconds to days. @example secondsToDays(86400, 2) // 1 */
export function secondsToDays(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 86400, precision);
}
/** Convert days to minutes. @example daysToMinutes(1, 2) // 1440 */
export function daysToMinutes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 86400, 60, precision);
}
/** Convert minutes to days. @example minutesToDays(1440, 2) // 1 */
export function minutesToDays(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 86400, precision);
}
/** Convert weeks to hours. @example weeksToHours(1, 2) // 168 */
export function weeksToHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 604800, 3600, precision);
}
/** Convert hours to weeks. @example hoursToWeeks(168, 2) // 1 */
export function hoursToWeeks(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 604800, precision);
}
/** Convert average years (365.25 days) to days. @example averageYearsToDays(1, 2) // 365.25 */
export function averageYearsToDays(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 31557600, 86400, precision);
}
/** Convert days to average years (365.25 days). @example daysToAverageYears(365.25, 2) // 1 */
export function daysToAverageYears(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 86400, 31557600, precision);
}
/** Convert average years (365.25 days) to weeks. @example averageYearsToWeeks(1, 4) // 52.1786 */
export function averageYearsToWeeks(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 31557600, 604800, precision);
}
/** Convert weeks to average years (365.25 days). @example weeksToAverageYears(52.1786, 2) // 1 */
export function weeksToAverageYears(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 604800, 31557600, precision);
}
/** Convert average months (30.4375 days) to days. @example averageMonthsToDays(1, 4) // 30.4375 */
export function averageMonthsToDays(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 2629800, 86400, precision);
}
/** Convert days to average months (30.4375 days). @example daysToAverageMonths(30.4375, 2) // 1 */
export function daysToAverageMonths(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 86400, 2629800, precision);
}
/** Convert milliseconds to microseconds. @example millisecondsToMicroseconds(0.25, 2) // 250 */
export function millisecondsToMicroseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 0.000001, precision);
}
/** Convert microseconds to milliseconds. @example microsecondsToMilliseconds(250, 2) // 0.25 */
export function microsecondsToMilliseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 0.001, precision);
}
/** Convert microseconds to nanoseconds. @example microsecondsToNanoseconds(0.5, 2) // 500 */
export function microsecondsToNanoseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.000001, 1e-9, precision);
}
/** Convert nanoseconds to microseconds. @example nanosecondsToMicroseconds(500, 2) // 0.5 */
export function nanosecondsToMicroseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1e-9, 0.000001, precision);
}
/** Convert minutes to milliseconds. @example minutesToMilliseconds(1, 2) // 60000 */
export function minutesToMilliseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 0.001, precision);
}
/** Convert milliseconds to minutes. @example millisecondsToMinutes(60000, 2) // 1 */
export function millisecondsToMinutes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 60, precision);
}
/** Convert hours to milliseconds. @example hoursToMilliseconds(1, 2) // 3600000 */
export function hoursToMilliseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 0.001, precision);
}
/** Convert milliseconds to hours. @example millisecondsToHours(3600000, 2) // 1 */
export function millisecondsToHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 3600, precision);
}

// Data size
/** Convert bytes to bits. @example bytesToBits(2, 2) // 16 */
export function bytesToBits(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.125, precision);
}
/** Convert bits to bytes. @example bitsToBytes(16, 2) // 2 */
export function bitsToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.125, 1, precision);
}
/** Convert kilobytes (1000 bytes) to bytes. @example kilobytesToBytes(1.5, 2) // 1500 */
export function kilobytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert bytes to kilobytes (1000 bytes). @example bytesToKilobytes(1500, 2) // 1.5 */
export function bytesToKilobytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert megabytes (1000² bytes) to bytes. @example megabytesToBytes(1.5, 2) // 1500000 */
export function megabytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1, precision);
}
/** Convert bytes to megabytes (1000² bytes). @example bytesToMegabytes(1500000, 2) // 1.5 */
export function bytesToMegabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000000, precision);
}
/** Convert gigabytes (1000³ bytes) to bytes. @example gigabytesToBytes(1) // 1000000000 */
export function gigabytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000, 1, precision);
}
/** Convert bytes to gigabytes (1000³ bytes). @example bytesToGigabytes(1000000000) // 1 */
export function bytesToGigabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000000000, precision);
}
/** Convert terabytes (1000⁴ bytes) to bytes. @example terabytesToBytes(1) // 1000000000000 */
export function terabytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000000, 1, precision);
}
/** Convert bytes to terabytes (1000⁴ bytes). @example bytesToTerabytes(1000000000000) // 1 */
export function bytesToTerabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000000000000, precision);
}
/** Convert megabytes (1000² bytes) to kilobytes (1000 bytes). @example megabytesToKilobytes(2, 2) // 2000 */
export function megabytesToKilobytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000, precision);
}
/** Convert kilobytes (1000 bytes) to megabytes (1000² bytes). @example kilobytesToMegabytes(2000, 2) // 2 */
export function kilobytesToMegabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1000000, precision);
}
/** Convert gigabytes (1000³ bytes) to megabytes (1000² bytes). @example gigabytesToMegabytes(1.5, 2) // 1500 */
export function gigabytesToMegabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000, 1000000, precision);
}
/** Convert megabytes (1000² bytes) to gigabytes (1000³ bytes). @example megabytesToGigabytes(1500, 2) // 1.5 */
export function megabytesToGigabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000000000, precision);
}
/** Convert terabytes (1000⁴ bytes) to gigabytes (1000³ bytes). @example terabytesToGigabytes(2, 2) // 2000 */
export function terabytesToGigabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000000, 1000000000, precision);
}
/** Convert gigabytes (1000³ bytes) to terabytes (1000⁴ bytes). @example gigabytesToTerabytes(2000, 2) // 2 */
export function gigabytesToTerabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000, 1000000000000, precision);
}
/** Convert petabytes to terabytes (1000⁴ bytes). @example petabytesToTerabytes(1, 2) // 1000 */
export function petabytesToTerabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000000000, 1000000000000, precision);
}
/** Convert terabytes (1000⁴ bytes) to petabytes. @example terabytesToPetabytes(1000, 2) // 1 */
export function terabytesToPetabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000000, 1000000000000000, precision);
}
/** Convert kibibytes (1024 bytes) to bytes. @example kibibytesToBytes(1, 2) // 1024 */
export function kibibytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1024, 1, precision);
}
/** Convert bytes to kibibytes (1024 bytes). @example bytesToKibibytes(1024, 2) // 1 */
export function bytesToKibibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1024, precision);
}
/** Convert mebibytes (1024² bytes) to bytes. @example mebibytesToBytes(1, 2) // 1048576 */
export function mebibytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1048576, 1, precision);
}
/** Convert bytes to mebibytes (1024² bytes). @example bytesToMebibytes(1048576, 2) // 1 */
export function bytesToMebibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1048576, precision);
}
/** Convert gibibytes (1024³ bytes) to bytes. @example gibibytesToBytes(1) // 1073741824 */
export function gibibytesToBytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1073741824, 1, precision);
}
/** Convert bytes to gibibytes (1024³ bytes). @example bytesToGibibytes(1073741824) // 1 */
export function bytesToGibibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1073741824, precision);
}
/** Convert mebibytes (1024² bytes) to kibibytes (1024 bytes). @example mebibytesToKibibytes(1, 2) // 1024 */
export function mebibytesToKibibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1048576, 1024, precision);
}
/** Convert kibibytes (1024 bytes) to mebibytes (1024² bytes). @example kibibytesToMebibytes(1024, 2) // 1 */
export function kibibytesToMebibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1024, 1048576, precision);
}
/** Convert gibibytes (1024³ bytes) to mebibytes (1024² bytes). @example gibibytesToMebibytes(2, 2) // 2048 */
export function gibibytesToMebibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1073741824, 1048576, precision);
}
/** Convert mebibytes (1024² bytes) to gibibytes (1024³ bytes). @example mebibytesToGibibytes(2048, 2) // 2 */
export function mebibytesToGibibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1048576, 1073741824, precision);
}
/** Convert tebibytes (1024⁴ bytes) to gibibytes (1024³ bytes). @example tebibytesToGibibytes(1, 2) // 1024 */
export function tebibytesToGibibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1099511627776, 1073741824, precision);
}
/** Convert gibibytes (1024³ bytes) to tebibytes (1024⁴ bytes). @example gibibytesToTebibytes(1024, 2) // 1 */
export function gibibytesToTebibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1073741824, 1099511627776, precision);
}
/** Convert mebibytes (1024² bytes) to megabytes (1000² bytes). @example mebibytesToMegabytes(100, 4) // 104.8576 */
export function mebibytesToMegabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1048576, 1000000, precision);
}
/** Convert megabytes (1000² bytes) to mebibytes (1024² bytes). @example megabytesToMebibytes(104.8576, 2) // 100 */
export function megabytesToMebibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1048576, precision);
}
/** Convert gibibytes (1024³ bytes) to gigabytes (1000³ bytes). @example gibibytesToGigabytes(100, 4) // 107.3742 */
export function gibibytesToGigabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1073741824, 1000000000, precision);
}
/** Convert gigabytes (1000³ bytes) to gibibytes (1024³ bytes). @example gigabytesToGibibytes(107.3742, 2) // 100 */
export function gigabytesToGibibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000, 1073741824, precision);
}
/** Convert tebibytes (1024⁴ bytes) to terabytes (1000⁴ bytes). @example tebibytesToTerabytes(10, 4) // 10.9951 */
export function tebibytesToTerabytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1099511627776, 1000000000000, precision);
}
/** Convert terabytes (1000⁴ bytes) to tebibytes (1024⁴ bytes). @example terabytesToTebibytes(10.9951, 2) // 10 */
export function terabytesToTebibytes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000000, 1099511627776, precision);
}

// Data rate
/** Convert megabytes per second to megabits per second. @example megabytesPerSecondToMegabitsPerSecond(12.5, 2) // 100 */
export function megabytesPerSecondToMegabitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 8000000, 1000000, precision);
}
/** Convert megabits per second to megabytes per second. @example megabitsPerSecondToMegabytesPerSecond(100, 2) // 12.5 */
export function megabitsPerSecondToMegabytesPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 8000000, precision);
}
/** Convert megabits per second to kilobits per second. @example megabitsPerSecondToKilobitsPerSecond(1.5, 2) // 1500 */
export function megabitsPerSecondToKilobitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000, precision);
}
/** Convert kilobits per second to megabits per second. @example kilobitsPerSecondToMegabitsPerSecond(1500, 2) // 1.5 */
export function kilobitsPerSecondToMegabitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1000000, precision);
}
/** Convert gigabits per second to megabits per second. @example gigabitsPerSecondToMegabitsPerSecond(2.5, 2) // 2500 */
export function gigabitsPerSecondToMegabitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000, 1000000, precision);
}
/** Convert megabits per second to gigabits per second. @example megabitsPerSecondToGigabitsPerSecond(2500, 2) // 2.5 */
export function megabitsPerSecondToGigabitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000000000, precision);
}
/** Convert megabits per second to bits per second. @example megabitsPerSecondToBitsPerSecond(1, 2) // 1000000 */
export function megabitsPerSecondToBitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1, precision);
}
/** Convert bits per second to megabits per second. @example bitsPerSecondToMegabitsPerSecond(1000000, 2) // 1 */
export function bitsPerSecondToMegabitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000000, precision);
}
/** Convert mebibytes per second to megabits per second. @example mebibytesPerSecondToMegabitsPerSecond(10, 4) // 83.8861 */
export function mebibytesPerSecondToMegabitsPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 8388608, 1000000, precision);
}
/** Convert megabits per second to mebibytes per second. @example megabitsPerSecondToMebibytesPerSecond(83.8861, 2) // 10 */
export function megabitsPerSecondToMebibytesPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 8388608, precision);
}

// Energy
/** Convert calories to joules. @example caloriesToJoules(10, 2) // 41.84 */
export function caloriesToJoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4.184, 1, precision);
}
/** Convert joules to calories. @example joulesToCalories(41.84, 2) // 10 */
export function joulesToCalories(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 4.184, precision);
}
/** Convert kilocalories to kilojoules. @example kilocaloriesToKilojoules(250, 2) // 1046 */
export function kilocaloriesToKilojoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4184, 1000, precision);
}
/** Convert kilojoules to kilocalories. @example kilojoulesToKilocalories(1046, 2) // 250 */
export function kilojoulesToKilocalories(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 4184, precision);
}
/** Convert kilojoules to joules. @example kilojoulesToJoules(2, 2) // 2000 */
export function kilojoulesToJoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert joules to kilojoules. @example joulesToKilojoules(2000, 2) // 2 */
export function joulesToKilojoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert kilowatt hours to megajoules. @example kilowattHoursToMegajoules(1, 2) // 3.6 */
export function kilowattHoursToMegajoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600000, 1000000, precision);
}
/** Convert megajoules to kilowatt hours. @example megajoulesToKilowattHours(3.6, 2) // 1 */
export function megajoulesToKilowattHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 3600000, precision);
}
/** Convert watt hours to joules. @example wattHoursToJoules(1, 2) // 3600 */
export function wattHoursToJoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 1, precision);
}
/** Convert joules to watt hours. @example joulesToWattHours(3600, 2) // 1 */
export function joulesToWattHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 3600, precision);
}
/** Convert BTU to joules. @example btusToJoules(1, 4) // 1055.0559 */
export function btusToJoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1055.05585262, 1, precision);
}
/** Convert joules to BTU. @example joulesToBtus(1055.0559, 2) // 1 */
export function joulesToBtus(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1055.05585262, precision);
}
/** Convert kilowatt hours to BTU. @example kilowattHoursToBtus(1, 4) // 3412.1416 */
export function kilowattHoursToBtus(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600000, 1055.05585262, precision);
}
/** Convert BTU to kilowatt hours. @example btusToKilowattHours(3412.1416, 2) // 1 */
export function btusToKilowattHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1055.05585262, 3600000, precision);
}
/** Convert electronvolts to joules. @example electronvoltsToJoules(1) // 1.602176634e-19 */
export function electronvoltsToJoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.602176634e-19, 1, precision);
}
/** Convert joules to electronvolts. @example joulesToElectronvolts(1.602176634e-19) // 1 */
export function joulesToElectronvolts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1.602176634e-19, precision);
}
/** Convert foot pounds to joules. @example footPoundsToJoules(1, 4) // 1.3558 */
export function footPoundsToJoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.3558179483314003, 1, precision);
}
/** Convert joules to foot pounds. @example joulesToFootPounds(1.3558, 2) // 1 */
export function joulesToFootPounds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1.3558179483314003, precision);
}
/** Convert therms to kilowatt hours. @example thermsToKilowattHours(1, 4) // 29.3071 */
export function thermsToKilowattHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 105505585.262, 3600000, precision);
}
/** Convert kilowatt hours to therms. @example kilowattHoursToTherms(29.3071, 2) // 1 */
export function kilowattHoursToTherms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600000, 105505585.262, precision);
}
/** Convert kilowatt hours to kilocalories. @example kilowattHoursToKilocalories(1, 4) // 860.4207 */
export function kilowattHoursToKilocalories(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600000, 4184, precision);
}
/** Convert kilocalories to kilowatt hours. @example kilocaloriesToKilowattHours(860.4207, 2) // 1 */
export function kilocaloriesToKilowattHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4184, 3600000, precision);
}
/** Convert tons of TNT to gigajoules. @example tonsOfTntToGigajoules(1, 3) // 4.184 */
export function tonsOfTntToGigajoules(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4184000000, 1000000000, precision);
}
/** Convert gigajoules to tons of TNT. @example gigajoulesToTonsOfTnt(4.184, 2) // 1 */
export function gigajoulesToTonsOfTnt(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000000, 4184000000, precision);
}

// Power
/** Convert kilowatts to watts. @example kilowattsToWatts(1.2, 2) // 1200 */
export function kilowattsToWatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert watts to kilowatts. @example wattsToKilowatts(1200, 2) // 1.2 */
export function wattsToKilowatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert kilowatts to mechanical horsepower. @example kilowattsToHorsepower(100, 4) // 134.1022 */
export function kilowattsToHorsepower(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 745.6998715822702, precision);
}
/** Convert mechanical horsepower to kilowatts. @example horsepowerToKilowatts(134.1022, 2) // 100 */
export function horsepowerToKilowatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 745.6998715822702, 1000, precision);
}
/** Convert mechanical horsepower to watts. @example horsepowerToWatts(1, 4) // 745.6999 */
export function horsepowerToWatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 745.6998715822702, 1, precision);
}
/** Convert watts to mechanical horsepower. @example wattsToHorsepower(745.6999, 2) // 1 */
export function wattsToHorsepower(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 745.6998715822702, precision);
}
/** Convert megawatts to kilowatts. @example megawattsToKilowatts(1.5, 2) // 1500 */
export function megawattsToKilowatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000, precision);
}
/** Convert kilowatts to megawatts. @example kilowattsToMegawatts(1500, 2) // 1.5 */
export function kilowattsToMegawatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1000000, precision);
}
/** Convert metric horsepower to kilowatts. @example metricHorsepowerToKilowatts(100, 4) // 73.5499 */
export function metricHorsepowerToKilowatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 735.49875, 1000, precision);
}
/** Convert kilowatts to metric horsepower. @example kilowattsToMetricHorsepower(73.5499, 2) // 100 */
export function kilowattsToMetricHorsepower(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 735.49875, precision);
}
/** Convert mechanical horsepower to metric horsepower. @example horsepowerToMetricHorsepower(100, 3) // 101.387 */
export function horsepowerToMetricHorsepower(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 745.6998715822702, 735.49875, precision);
}
/** Convert metric horsepower to mechanical horsepower. @example metricHorsepowerToHorsepower(101.387, 2) // 100 */
export function metricHorsepowerToHorsepower(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 735.49875, 745.6998715822702, precision);
}
/** Convert watts to BTU per hour. @example wattsToBtusPerHour(100, 4) // 341.2142 */
export function wattsToBtusPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.2930710701722222, precision);
}
/** Convert BTU per hour to watts. @example btusPerHourToWatts(341.2142, 2) // 100 */
export function btusPerHourToWatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.2930710701722222, 1, precision);
}
/** Convert refrigeration tons to kilowatts. @example refrigerationTonsToKilowatts(1, 4) // 3.5169 */
export function refrigerationTonsToKilowatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3516.8528420667, 1000, precision);
}
/** Convert kilowatts to refrigeration tons. @example kilowattsToRefrigerationTons(3.5169, 2) // 1 */
export function kilowattsToRefrigerationTons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 3516.8528420667, precision);
}
/** Convert kilowatts to BTU per hour. @example kilowattsToBtusPerHour(1, 4) // 3412.1416 */
export function kilowattsToBtusPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 0.2930710701722222, precision);
}
/** Convert BTU per hour to kilowatts. @example btusPerHourToKilowatts(3412.1416, 2) // 1 */
export function btusPerHourToKilowatts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.2930710701722222, 1000, precision);
}

// Pressure
/** Convert kilopascals to pascals. @example kilopascalsToPascals(1.5, 2) // 1500 */
export function kilopascalsToPascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert pascals to kilopascals. @example pascalsToKilopascals(1500, 2) // 1.5 */
export function pascalsToKilopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert psi to kilopascals. @example psiToKilopascals(32, 4) // 220.6322 */
export function psiToKilopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 6894.757293168361, 1000, precision);
}
/** Convert kilopascals to psi. @example kilopascalsToPsi(220.6322, 2) // 32 */
export function kilopascalsToPsi(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 6894.757293168361, precision);
}
/** Convert bars to psi. @example barsToPsi(2, 4) // 29.0075 */
export function barsToPsi(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 100000, 6894.757293168361, precision);
}
/** Convert psi to bars. @example psiToBars(29.0075, 2) // 2 */
export function psiToBars(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 6894.757293168361, 100000, precision);
}
/** Convert bars to kilopascals. @example barsToKilopascals(2.5, 2) // 250 */
export function barsToKilopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 100000, 1000, precision);
}
/** Convert kilopascals to bars. @example kilopascalsToBars(250, 2) // 2.5 */
export function kilopascalsToBars(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 100000, precision);
}
/** Convert atmospheres to kilopascals. @example atmospheresToKilopascals(1, 3) // 101.325 */
export function atmospheresToKilopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 101325, 1000, precision);
}
/** Convert kilopascals to atmospheres. @example kilopascalsToAtmospheres(101.325, 2) // 1 */
export function kilopascalsToAtmospheres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 101325, precision);
}
/** Convert atmospheres to psi. @example atmospheresToPsi(1, 4) // 14.6959 */
export function atmospheresToPsi(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 101325, 6894.757293168361, precision);
}
/** Convert psi to atmospheres. @example psiToAtmospheres(14.6959, 2) // 1 */
export function psiToAtmospheres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 6894.757293168361, 101325, precision);
}
/** Convert atmospheres to bars. @example atmospheresToBars(1, 4) // 1.0133 */
export function atmospheresToBars(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 101325, 100000, precision);
}
/** Convert bars to atmospheres. @example barsToAtmospheres(1.0133, 2) // 1 */
export function barsToAtmospheres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 100000, 101325, precision);
}
/** Convert millimeters of mercury to kilopascals. @example millimetersOfMercuryToKilopascals(120, 4) // 15.9987 */
export function millimetersOfMercuryToKilopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 133.322387415, 1000, precision);
}
/** Convert kilopascals to millimeters of mercury. @example kilopascalsToMillimetersOfMercury(15.9987, 2) // 120 */
export function kilopascalsToMillimetersOfMercury(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 133.322387415, precision);
}
/** Convert inches of mercury to hectopascals. @example inchesOfMercuryToHectopascals(29.92, 4) // 1013.2075 */
export function inchesOfMercuryToHectopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3386.388640341, 100, precision);
}
/** Convert hectopascals to inches of mercury. @example hectopascalsToInchesOfMercury(1013.2075, 2) // 29.92 */
export function hectopascalsToInchesOfMercury(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 100, 3386.388640341, precision);
}
/** Convert hectopascals to millimeters of mercury. @example hectopascalsToMillimetersOfMercury(1013.25, 2) // 760 */
export function hectopascalsToMillimetersOfMercury(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 100, 133.322387415, precision);
}
/** Convert millimeters of mercury to hectopascals. @example millimetersOfMercuryToHectopascals(760, 2) // 1013.25 */
export function millimetersOfMercuryToHectopascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 133.322387415, 100, precision);
}
/** Convert torr to pascals. @example torrToPascals(1, 4) // 133.3224 */
export function torrToPascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 101325 / 760, 1, precision);
}
/** Convert pascals to torr. @example pascalsToTorr(133.3224, 2) // 1 */
export function pascalsToTorr(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 101325 / 760, precision);
}
/** Convert megapascals to psi. @example megapascalsToPsi(1, 4) // 145.0377 */
export function megapascalsToPsi(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 6894.757293168361, precision);
}
/** Convert psi to megapascals. @example psiToMegapascals(145.0377, 2) // 1 */
export function psiToMegapascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 6894.757293168361, 1000000, precision);
}
/** Convert megapascals to bars. @example megapascalsToBars(1, 2) // 10 */
export function megapascalsToBars(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 100000, precision);
}
/** Convert bars to megapascals. @example barsToMegapascals(10, 2) // 1 */
export function barsToMegapascals(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 100000, 1000000, precision);
}
/** Convert atmospheres to torr. @example atmospheresToTorr(1, 2) // 760 */
export function atmospheresToTorr(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 101325, 101325 / 760, precision);
}
/** Convert torr to atmospheres. @example torrToAtmospheres(760, 2) // 1 */
export function torrToAtmospheres(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 101325 / 760, 101325, precision);
}

// Angle
/** Convert degrees to radians. @example degreesToRadians(180, 4) // 3.1416 */
export function degreesToRadians(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 206264.80624709636, precision);
}
/** Convert radians to degrees. @example radiansToDegrees(3.1416, 2) // 180 */
export function radiansToDegrees(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 206264.80624709636, 3600, precision);
}
/** Convert degrees to gradians. @example degreesToGradians(90, 2) // 100 */
export function degreesToGradians(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 3240, precision);
}
/** Convert gradians to degrees. @example gradiansToDegrees(100, 2) // 90 */
export function gradiansToDegrees(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3240, 3600, precision);
}
/** Convert radians to gradians. @example radiansToGradians(1, 3) // 63.662 */
export function radiansToGradians(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 206264.80624709636, 3240, precision);
}
/** Convert gradians to radians. @example gradiansToRadians(63.662, 2) // 1 */
export function gradiansToRadians(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3240, 206264.80624709636, precision);
}
/** Convert turns to degrees. @example turnsToDegrees(0.5, 2) // 180 */
export function turnsToDegrees(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1296000, 3600, precision);
}
/** Convert degrees to turns. @example degreesToTurns(180, 2) // 0.5 */
export function degreesToTurns(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 1296000, precision);
}
/** Convert degrees to arcminutes. @example degreesToArcminutes(1, 2) // 60 */
export function degreesToArcminutes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 60, precision);
}
/** Convert arcminutes to degrees. @example arcminutesToDegrees(60, 2) // 1 */
export function arcminutesToDegrees(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 3600, precision);
}
/** Convert degrees to arcseconds. @example degreesToArcseconds(1, 2) // 3600 */
export function degreesToArcseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 1, precision);
}
/** Convert arcseconds to degrees. @example arcsecondsToDegrees(3600, 2) // 1 */
export function arcsecondsToDegrees(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 3600, precision);
}
/** Convert arcminutes to arcseconds. @example arcminutesToArcseconds(2, 2) // 120 */
export function arcminutesToArcseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 1, precision);
}
/** Convert arcseconds to arcminutes. @example arcsecondsToArcminutes(120, 2) // 2 */
export function arcsecondsToArcminutes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 60, precision);
}
/** Convert degrees to milliradians. @example degreesToMilliradians(1, 4) // 17.4533 */
export function degreesToMilliradians(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 206.26480624709637, precision);
}
/** Convert milliradians to degrees. @example milliradiansToDegrees(17.4533, 2) // 1 */
export function milliradiansToDegrees(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 206.26480624709637, 3600, precision);
}
/** Convert turns to radians. @example turnsToRadians(1, 4) // 6.2832 */
export function turnsToRadians(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1296000, 206264.80624709636, precision);
}
/** Convert radians to turns. @example radiansToTurns(6.2832, 2) // 1 */
export function radiansToTurns(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 206264.80624709636, 1296000, precision);
}

// Frequency
/** Convert kilohertz to hertz. @example kilohertzToHertz(44.1, 2) // 44100 */
export function kilohertzToHertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60000, 60, precision);
}
/** Convert hertz to kilohertz. @example hertzToKilohertz(44100, 2) // 44.1 */
export function hertzToKilohertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 60000, precision);
}
/** Convert megahertz to kilohertz. @example megahertzToKilohertz(1.5, 2) // 1500 */
export function megahertzToKilohertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60000000, 60000, precision);
}
/** Convert kilohertz to megahertz. @example kilohertzToMegahertz(1500, 2) // 1.5 */
export function kilohertzToMegahertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60000, 60000000, precision);
}
/** Convert gigahertz to megahertz. @example gigahertzToMegahertz(3.2, 2) // 3200 */
export function gigahertzToMegahertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60000000000, 60000000, precision);
}
/** Convert megahertz to gigahertz. @example megahertzToGigahertz(3200, 2) // 3.2 */
export function megahertzToGigahertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60000000, 60000000000, precision);
}
/** Convert hertz to revolutions per minute. @example hertzToRevolutionsPerMinute(50, 2) // 3000 */
export function hertzToRevolutionsPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 1, precision);
}
/** Convert revolutions per minute to hertz. @example revolutionsPerMinuteToHertz(3000, 2) // 50 */
export function revolutionsPerMinuteToHertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 60, precision);
}
/** Convert radians per second to revolutions per minute. @example radiansPerSecondToRevolutionsPerMinute(10, 3) // 95.493 */
export function radiansPerSecondToRevolutionsPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9.549296585513721, 1, precision);
}
/** Convert revolutions per minute to radians per second. @example revolutionsPerMinuteToRadiansPerSecond(95.493, 2) // 10 */
export function revolutionsPerMinuteToRadiansPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 9.549296585513721, precision);
}
/** Convert hertz to radians per second. @example hertzToRadiansPerSecond(1, 4) // 6.2832 */
export function hertzToRadiansPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 9.549296585513721, precision);
}
/** Convert radians per second to hertz. @example radiansPerSecondToHertz(6.2832, 2) // 1 */
export function radiansPerSecondToHertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9.549296585513721, 60, precision);
}
/** Convert hertz to beats per minute. @example hertzToBeatsPerMinute(2, 2) // 120 */
export function hertzToBeatsPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 1, precision);
}
/** Convert beats per minute to hertz. @example beatsPerMinuteToHertz(120, 2) // 2 */
export function beatsPerMinuteToHertz(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 60, precision);
}

// Force
/** Convert pounds force to newtons. @example poundsForceToNewtons(10, 4) // 44.4822 */
export function poundsForceToNewtons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4.4482216152605, 1, precision);
}
/** Convert newtons to pounds force. @example newtonsToPoundsForce(44.4822, 2) // 10 */
export function newtonsToPoundsForce(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 4.4482216152605, precision);
}
/** Convert kilograms force to newtons. @example kilogramsForceToNewtons(1, 4) // 9.8067 */
export function kilogramsForceToNewtons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9.80665, 1, precision);
}
/** Convert newtons to kilograms force. @example newtonsToKilogramsForce(9.8067, 2) // 1 */
export function newtonsToKilogramsForce(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 9.80665, precision);
}
/** Convert kilonewtons to newtons. @example kilonewtonsToNewtons(1.5, 2) // 1500 */
export function kilonewtonsToNewtons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert newtons to kilonewtons. @example newtonsToKilonewtons(1500, 2) // 1.5 */
export function newtonsToKilonewtons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert newtons to dynes. @example newtonsToDynes(1, 2) // 100000 */
export function newtonsToDynes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.00001, precision);
}
/** Convert dynes to newtons. @example dynesToNewtons(100000, 2) // 1 */
export function dynesToNewtons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.00001, 1, precision);
}
/** Convert kilograms force to pounds force. @example kilogramsForceToPoundsForce(1, 4) // 2.2046 */
export function kilogramsForceToPoundsForce(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9.80665, 4.4482216152605, precision);
}
/** Convert pounds force to kilograms force. @example poundsForceToKilogramsForce(2.2046, 2) // 1 */
export function poundsForceToKilogramsForce(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4.4482216152605, 9.80665, precision);
}
/** Convert kilonewtons to pounds force. @example kilonewtonsToPoundsForce(1, 4) // 224.8089 */
export function kilonewtonsToPoundsForce(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 4.4482216152605, precision);
}
/** Convert pounds force to kilonewtons. @example poundsForceToKilonewtons(224.8089, 2) // 1 */
export function poundsForceToKilonewtons(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 4.4482216152605, 1000, precision);
}

// Torque
/** Convert pound feet to newton meters. @example poundFeetToNewtonMeters(100, 4) // 135.5818 */
export function poundFeetToNewtonMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.3558179483314003, 1, precision);
}
/** Convert newton meters to pound feet. @example newtonMetersToPoundFeet(135.5818, 2) // 100 */
export function newtonMetersToPoundFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1.3558179483314003, precision);
}
/** Convert newton meters to pound inches. @example newtonMetersToPoundInches(1, 4) // 8.8507 */
export function newtonMetersToPoundInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.1129848290276167, precision);
}
/** Convert pound inches to newton meters. @example poundInchesToNewtonMeters(8.8507, 2) // 1 */
export function poundInchesToNewtonMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.1129848290276167, 1, precision);
}
/** Convert newton meters to kilogram force centimeters. @example newtonMetersToKilogramForceCentimeters(1, 4) // 10.1972 */
export function newtonMetersToKilogramForceCentimeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.0980665, precision);
}
/** Convert kilogram force centimeters to newton meters. @example kilogramForceCentimetersToNewtonMeters(10.1972, 2) // 1 */
export function kilogramForceCentimetersToNewtonMeters(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.0980665, 1, precision);
}
/** Convert pound feet to pound inches. @example poundFeetToPoundInches(2, 2) // 24 */
export function poundFeetToPoundInches(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1.3558179483314003, 0.1129848290276167, precision);
}
/** Convert pound inches to pound feet. @example poundInchesToPoundFeet(24, 2) // 2 */
export function poundInchesToPoundFeet(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.1129848290276167, 1.3558179483314003, precision);
}

// Density
/** Convert grams per cubic centimeter to kilograms per cubic meter. @example gramsPerCubicCentimeterToKilogramsPerCubicMeter(1.025, 2) // 1025 */
export function gramsPerCubicCentimeterToKilogramsPerCubicMeter(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert kilograms per cubic meter to grams per cubic centimeter. @example kilogramsPerCubicMeterToGramsPerCubicCentimeter(1025, 3) // 1.025 */
export function kilogramsPerCubicMeterToGramsPerCubicCentimeter(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert pounds per cubic foot to kilograms per cubic meter. @example poundsPerCubicFootToKilogramsPerCubicMeter(1, 4) // 16.0185 */
export function poundsPerCubicFootToKilogramsPerCubicMeter(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 16.01846337396014, 1, precision);
}
/** Convert kilograms per cubic meter to pounds per cubic foot. @example kilogramsPerCubicMeterToPoundsPerCubicFoot(16.0185, 2) // 1 */
export function kilogramsPerCubicMeterToPoundsPerCubicFoot(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 16.01846337396014, precision);
}
/** Convert grams per cubic centimeter to pounds per cubic foot. @example gramsPerCubicCentimeterToPoundsPerCubicFoot(1, 3) // 62.428 */
export function gramsPerCubicCentimeterToPoundsPerCubicFoot(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 16.01846337396014, precision);
}
/** Convert pounds per cubic foot to grams per cubic centimeter. @example poundsPerCubicFootToGramsPerCubicCentimeter(62.428, 2) // 1 */
export function poundsPerCubicFootToGramsPerCubicCentimeter(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 16.01846337396014, 1000, precision);
}

// Flow rate
/** Convert US gallons per minute to liters per minute. @example usGallonsPerMinuteToLitersPerMinute(10, 4) // 37.8541 */
export function usGallonsPerMinuteToLitersPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 227.12470704, 60, precision);
}
/** Convert liters per minute to US gallons per minute. @example litersPerMinuteToUsGallonsPerMinute(37.8541, 2) // 10 */
export function litersPerMinuteToUsGallonsPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 227.12470704, precision);
}
/** Convert cubic meters per hour to liters per minute. @example cubicMetersPerHourToLitersPerMinute(6, 2) // 100 */
export function cubicMetersPerHourToLitersPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 60, precision);
}
/** Convert liters per minute to cubic meters per hour. @example litersPerMinuteToCubicMetersPerHour(100, 2) // 6 */
export function litersPerMinuteToCubicMetersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 1000, precision);
}
/** Convert cubic meters per hour to cubic feet per minute. @example cubicMetersPerHourToCubicFeetPerMinute(100, 4) // 58.8578 */
export function cubicMetersPerHourToCubicFeetPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1699.01079552, precision);
}
/** Convert cubic feet per minute to cubic meters per hour. @example cubicFeetPerMinuteToCubicMetersPerHour(58.8578, 2) // 100 */
export function cubicFeetPerMinuteToCubicMetersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1699.01079552, 1000, precision);
}
/** Convert liters per second to liters per minute. @example litersPerSecondToLitersPerMinute(2, 2) // 120 */
export function litersPerSecondToLitersPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 60, precision);
}
/** Convert liters per minute to liters per second. @example litersPerMinuteToLitersPerSecond(120, 2) // 2 */
export function litersPerMinuteToLitersPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 60, 3600, precision);
}
/** Convert liters per second to cubic feet per minute. @example litersPerSecondToCubicFeetPerMinute(100, 3) // 211.888 */
export function litersPerSecondToCubicFeetPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 3600, 1699.01079552, precision);
}
/** Convert cubic feet per minute to liters per second. @example cubicFeetPerMinuteToLitersPerSecond(211.888, 2) // 100 */
export function cubicFeetPerMinuteToLitersPerSecond(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1699.01079552, 3600, precision);
}

// Electrical
/** Convert amperes to milliamperes. @example amperesToMilliamperes(1.5, 2) // 1500 */
export function amperesToMilliamperes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.001, precision);
}
/** Convert milliamperes to amperes. @example milliamperesToAmperes(1500, 2) // 1.5 */
export function milliamperesToAmperes(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 1, precision);
}

// Voltage
/** Convert volts to millivolts. @example voltsToMillivolts(3.3, 2) // 3300 */
export function voltsToMillivolts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.001, precision);
}
/** Convert millivolts to volts. @example millivoltsToVolts(3300, 2) // 3.3 */
export function millivoltsToVolts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.001, 1, precision);
}
/** Convert kilovolts to volts. @example kilovoltsToVolts(11, 2) // 11000 */
export function kilovoltsToVolts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert volts to kilovolts. @example voltsToKilovolts(11000, 2) // 11 */
export function voltsToKilovolts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}

// Resistance
/** Convert kiloohms to ohms. @example kiloohmsToOhms(4.7, 2) // 4700 */
export function kiloohmsToOhms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert ohms to kiloohms. @example ohmsToKiloohms(4700, 2) // 4.7 */
export function ohmsToKiloohms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert megaohms to kiloohms. @example megaohmsToKiloohms(2.2, 2) // 2200 */
export function megaohmsToKiloohms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000, precision);
}
/** Convert kiloohms to megaohms. @example kiloohmsToMegaohms(2200, 2) // 2.2 */
export function kiloohmsToMegaohms(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1000000, precision);
}

// Capacitance
/** Convert microfarads to nanofarads. @example microfaradsToNanofarads(0.1, 2) // 100 */
export function microfaradsToNanofarads(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 1000, precision);
}
/** Convert nanofarads to microfarads. @example nanofaradsToMicrofarads(100, 2) // 0.1 */
export function nanofaradsToMicrofarads(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1000000, precision);
}
/** Convert nanofarads to picofarads. @example nanofaradsToPicofarads(4.7, 2) // 4700 */
export function nanofaradsToPicofarads(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert picofarads to nanofarads. @example picofaradsToNanofarads(4700, 2) // 4.7 */
export function picofaradsToNanofarads(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}

// Inductance
/** Convert millihenries to microhenries. @example millihenriesToMicrohenries(2.2, 2) // 2200 */
export function millihenriesToMicrohenries(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert microhenries to millihenries. @example microhenriesToMillihenries(2200, 2) // 2.2 */
export function microhenriesToMillihenries(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}

// Charge
/** Convert ampere hours to milliampere hours. @example ampereHoursToMilliampereHours(5, 2) // 5000 */
export function ampereHoursToMilliampereHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert milliampere hours to ampere hours. @example milliampereHoursToAmpereHours(5000, 2) // 5 */
export function milliampereHoursToAmpereHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert ampere hours to coulombs. @example ampereHoursToCoulombs(1, 2) // 3600 */
export function ampereHoursToCoulombs(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1 / 3.6, precision);
}
/** Convert coulombs to ampere hours. @example coulombsToAmpereHours(3600, 2) // 1 */
export function coulombsToAmpereHours(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1 / 3.6, 1000, precision);
}

// Illuminance
/** Convert foot candles to lux. @example footCandlesToLux(50, 4) // 538.1955 */
export function footCandlesToLux(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10.763910416709722, 1, precision);
}
/** Convert lux to foot candles. @example luxToFootCandles(538.1955, 2) // 50 */
export function luxToFootCandles(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 10.763910416709722, precision);
}

// Magnetic field
/** Convert tesla to gauss. @example teslaToGauss(1.5, 2) // 15000 */
export function teslaToGauss(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10000, 1, precision);
}
/** Convert gauss to tesla. @example gaussToTesla(15000, 2) // 1.5 */
export function gaussToTesla(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 10000, precision);
}
/** Convert gauss to microtesla. @example gaussToMicrotesla(0.5, 2) // 50 */
export function gaussToMicrotesla(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.01, precision);
}
/** Convert microtesla to gauss. @example microteslaToGauss(50, 2) // 0.5 */
export function microteslaToGauss(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.01, 1, precision);
}

// Radiation
/** Convert sieverts to rem. @example sievertsToRem(1, 2) // 100 */
export function sievertsToRem(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000000, 10000, precision);
}
/** Convert rem to sieverts. @example remToSieverts(100, 2) // 1 */
export function remToSieverts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10000, 1000000, precision);
}
/** Convert millisieverts to microsieverts. @example millisievertsToMicrosieverts(2.4, 2) // 2400 */
export function millisievertsToMicrosieverts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1000, 1, precision);
}
/** Convert microsieverts to millisieverts. @example microsievertsToMillisieverts(2400, 2) // 2.4 */
export function microsievertsToMillisieverts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 1000, precision);
}
/** Convert millirem to microsieverts. @example milliremToMicrosieverts(10, 2) // 100 */
export function milliremToMicrosieverts(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 10, 1, precision);
}
/** Convert microsieverts to millirem. @example microsievertsToMillirem(100, 2) // 10 */
export function microsievertsToMillirem(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 10, precision);
}

// Radioactivity
/** Convert curies to becquerels. @example curiesToBecquerels(1) // 37000000000 */
export function curiesToBecquerels(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 37000000000, 1, precision);
}
/** Convert becquerels to curies. @example becquerelsToCuries(37000000000) // 1 */
export function becquerelsToCuries(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 37000000000, precision);
}

// Acceleration
/** Convert standard gravities to meters per second squared. @example standardGravitiesToMetersPerSecondSquared(2, 4) // 19.6133 */
export function standardGravitiesToMetersPerSecondSquared(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 9.80665, 1, precision);
}
/** Convert meters per second squared to standard gravities. @example metersPerSecondSquaredToStandardGravities(19.6133, 2) // 2 */
export function metersPerSecondSquaredToStandardGravities(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 9.80665, precision);
}
/** Convert feet per second squared to meters per second squared. @example feetPerSecondSquaredToMetersPerSecondSquared(100, 2) // 30.48 */
export function feetPerSecondSquaredToMetersPerSecondSquared(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 0.3048, 1, precision);
}
/** Convert meters per second squared to feet per second squared. @example metersPerSecondSquaredToFeetPerSecondSquared(30.48, 2) // 100 */
export function metersPerSecondSquaredToFeetPerSecondSquared(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convert(value, 1, 0.3048, precision);
}

// Temperature, pace, fuel economy and clinical units are not simple ratios.
/** Convert degrees Celsius to Fahrenheit. @example celsiusToFahrenheit(21.5, 1) // 70.7 */
export function celsiusToFahrenheit(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v * 1.8 + 32, 10), precision);
}
/** Convert degrees Fahrenheit to Celsius. @example fahrenheitToCelsius(98.6, 1) // 37 */
export function fahrenheitToCelsius(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round((v - 32) / 1.8, 10), precision);
}
/** Convert degrees Celsius to kelvin. @example celsiusToKelvin(25) // 298.15 */
export function celsiusToKelvin(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v + 273.15, 10), precision);
}
/** Convert kelvin to degrees Celsius. @example kelvinToCelsius(300) // 26.85 */
export function kelvinToCelsius(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v - 273.15, 10), precision);
}
/** Convert degrees Fahrenheit to kelvin. @example fahrenheitToKelvin(212) // 373.15 */
export function fahrenheitToKelvin(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round((v + 459.67) / 1.8, 10), precision);
}
/** Convert kelvin to degrees Fahrenheit. @example kelvinToFahrenheit(273.15) // 32 */
export function kelvinToFahrenheit(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v * 1.8 - 459.67, 10), precision);
}
/** Convert degrees Celsius to Rankine. @example celsiusToRankine(0) // 491.67 */
export function celsiusToRankine(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round((v + 273.15) * 1.8, 10), precision);
}
/** Convert degrees Rankine to Celsius. @example rankineToCelsius(671.67) // 100 */
export function rankineToCelsius(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v / 1.8 - 273.15, 10), precision);
}
/** Convert degrees Fahrenheit to Rankine. @example fahrenheitToRankine(32) // 491.67 */
export function fahrenheitToRankine(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v + 459.67, 10), precision);
}
/** Convert degrees Rankine to Fahrenheit. @example rankineToFahrenheit(671.67) // 212 */
export function rankineToFahrenheit(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => round(v - 459.67, 10), precision);
}
/** Convert degrees Celsius to Réaumur. @example celsiusToReaumur(100) // 80 */
export function celsiusToReaumur(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v * 0.8, precision);
}
/** Convert degrees Réaumur to Celsius. @example reaumurToCelsius(80) // 100 */
export function reaumurToCelsius(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v / 0.8, precision);
}
/** Convert a pace in minutes per kilometer to minutes per mile. @example minutesPerKilometerToMinutesPerMile(5, 2) // 8.05 */
export function minutesPerKilometerToMinutesPerMile(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v * 1.609344, precision);
}
/** Convert a pace in minutes per mile to minutes per kilometer. @example minutesPerMileToMinutesPerKilometer(8, 2) // 4.97 */
export function minutesPerMileToMinutesPerKilometer(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v / 1.609344, precision);
}
/** Convert a pace in minutes per kilometer to kilometers per hour. @example paceToKilometersPerHour(5) // 12 @example paceToKilometersPerHour(0) // null */
export function paceToKilometersPerHour(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v > 0 ? 60 / v : null), precision);
}
/** Convert kilometers per hour to a pace in minutes per kilometer. @example kilometersPerHourToPace(12) // 5 @example kilometersPerHourToPace(0) // null */
export function kilometersPerHourToPace(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v > 0 ? 60 / v : null), precision);
}
/** Convert US miles per gallon to liters per 100 km. @example usMpgToLitersPer100Kilometers(30, 2) // 7.84 @example usMpgToLitersPer100Kilometers(0) // null */
export function usMpgToLitersPer100Kilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(
    value,
    v => (v > 0 ? 235.214583333333 / v : null),
    precision
  );
}
/** Convert liters per 100 km to US miles per gallon. @example litersPer100KilometersToUsMpg(8, 2) // 29.4 @example litersPer100KilometersToUsMpg(0) // null */
export function litersPer100KilometersToUsMpg(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(
    value,
    v => (v > 0 ? 235.214583333333 / v : null),
    precision
  );
}
/** Convert UK miles per gallon to liters per 100 km. @example ukMpgToLitersPer100Kilometers(40, 2) // 7.06 @example ukMpgToLitersPer100Kilometers(0) // null */
export function ukMpgToLitersPer100Kilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(
    value,
    v => (v > 0 ? 282.480936331822 / v : null),
    precision
  );
}
/** Convert liters per 100 km to UK miles per gallon. @example litersPer100KilometersToUkMpg(5, 1) // 56.5 @example litersPer100KilometersToUkMpg(0) // null */
export function litersPer100KilometersToUkMpg(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(
    value,
    v => (v > 0 ? 282.480936331822 / v : null),
    precision
  );
}
/** Convert kilometers per liter to liters per 100 km. @example kilometersPerLiterToLitersPer100Kilometers(20) // 5 @example kilometersPerLiterToLitersPer100Kilometers(0) // null */
export function kilometersPerLiterToLitersPer100Kilometers(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v > 0 ? 100 / v : null), precision);
}
/** Convert liters per 100 km to kilometers per liter. @example litersPer100KilometersToKilometersPerLiter(5) // 20 @example litersPer100KilometersToKilometersPerLiter(0) // null */
export function litersPer100KilometersToKilometersPerLiter(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v > 0 ? 100 / v : null), precision);
}
/** Convert a tempo in beats per minute to milliseconds per beat. @example beatsPerMinuteToMilliseconds(120) // 500 @example beatsPerMinuteToMilliseconds(0) // null */
export function beatsPerMinuteToMilliseconds(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v > 0 ? 60000 / v : null), precision);
}
/** Convert milliseconds per beat to a tempo in beats per minute. @example millisecondsToBeatsPerMinute(500) // 120 @example millisecondsToBeatsPerMinute(0) // null */
export function millisecondsToBeatsPerMinute(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v > 0 ? 60000 / v : null), precision);
}
/** Convert blood glucose from mg/dL to mmol/L (display only, not medical advice). @example glucoseMgDlToMmolL(100, 2) // 5.55 */
export function glucoseMgDlToMmolL(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v / 18.0182, precision);
}
/** Convert blood glucose from mmol/L to mg/dL (display only, not medical advice). @example glucoseMmolLToMgDl(5.5, 0) // 99 */
export function glucoseMmolLToMgDl(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v * 18.0182, precision);
}
/** Convert cholesterol from mg/dL to mmol/L (display only, not medical advice). @example cholesterolMgDlToMmolL(200, 2) // 5.17 */
export function cholesterolMgDlToMmolL(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v / 38.67, precision);
}
/** Convert cholesterol from mmol/L to mg/dL (display only, not medical advice). @example cholesterolMmolLToMgDl(5, 0) // 193 */
export function cholesterolMmolLToMgDl(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v * 38.67, precision);
}
/** Convert HbA1c from NGSP percent to IFCC mmol/mol (display only, not medical advice). @example hba1cPercentToMmolMol(7, 0) // 53 */
export function hba1cPercentToMmolMol(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => (v - 2.152) / 0.09148, precision);
}
/** Convert HbA1c from IFCC mmol/mol to NGSP percent (display only, not medical advice). @example hba1cMmolMolToPercent(48, 1) // 6.5 */
export function hba1cMmolMolToPercent(
  value: MaybeNumber,
  precision?: number
): number | null {
  return convertWith(value, v => v * 0.09148 + 2.152, precision);
}
