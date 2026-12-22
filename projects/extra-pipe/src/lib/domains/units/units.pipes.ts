// Generated from units.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumber } from '../../internal/transform';
import {
  inchesToCentimeters,
  centimetersToInches,
  inchesToMillimeters,
  millimetersToInches,
  inchesToMeters,
  metersToInches,
  feetToMeters,
  metersToFeet,
  feetToCentimeters,
  centimetersToFeet,
  feetToInches,
  inchesToFeet,
  yardsToMeters,
  metersToYards,
  yardsToFeet,
  feetToYards,
  milesToKilometers,
  kilometersToMiles,
  milesToMeters,
  metersToMiles,
  milesToFeet,
  feetToMiles,
  milesToYards,
  yardsToMiles,
  nauticalMilesToKilometers,
  kilometersToNauticalMiles,
  nauticalMilesToMiles,
  milesToNauticalMiles,
  kilometersToMeters,
  metersToKilometers,
  metersToCentimeters,
  centimetersToMeters,
  centimetersToMillimeters,
  millimetersToCentimeters,
  metersToMillimeters,
  millimetersToMeters,
  millimetersToMicrometers,
  micrometersToMillimeters,
  micrometersToNanometers,
  nanometersToMicrometers,
  fathomsToMeters,
  metersToFathoms,
  fathomsToFeet,
  feetToFathoms,
  furlongsToMeters,
  metersToFurlongs,
  furlongsToMiles,
  milesToFurlongs,
  lightYearsToKilometers,
  kilometersToLightYears,
  parsecsToLightYears,
  lightYearsToParsecs,
  astronomicalUnitsToKilometers,
  kilometersToAstronomicalUnits,
  lightYearsToAstronomicalUnits,
  astronomicalUnitsToLightYears,
  angstromsToNanometers,
  nanometersToAngstroms,
  milsToMillimeters,
  millimetersToMils,
  inchesToMils,
  milsToInches,
  pointsToMillimeters,
  millimetersToPoints,
  inchesToPoints,
  pointsToInches,
  picasToPoints,
  pointsToPicas,
  cssPixelsToPoints,
  pointsToCssPixels,
  inchesToCssPixels,
  cssPixelsToInches,
  centimetersToCssPixels,
  cssPixelsToCentimeters,
  chainsToMeters,
  metersToChains,
  handsToCentimeters,
  centimetersToHands,
  handsToInches,
  inchesToHands,
  leaguesToKilometers,
  kilometersToLeagues,
  kilogramsToGrams,
  gramsToKilograms,
  gramsToMilligrams,
  milligramsToGrams,
  milligramsToMicrograms,
  microgramsToMilligrams,
  kilogramsToPounds,
  poundsToKilograms,
  ouncesToGrams,
  gramsToOunces,
  poundsToOunces,
  ouncesToPounds,
  stonesToKilograms,
  kilogramsToStones,
  stonesToPounds,
  poundsToStones,
  tonnesToKilograms,
  kilogramsToTonnes,
  tonnesToPounds,
  poundsToTonnes,
  shortTonsToPounds,
  poundsToShortTons,
  shortTonsToTonnes,
  tonnesToShortTons,
  longTonsToTonnes,
  tonnesToLongTons,
  longTonsToPounds,
  poundsToLongTons,
  caratsToGrams,
  gramsToCarats,
  grainsToMilligrams,
  milligramsToGrains,
  troyOuncesToGrams,
  gramsToTroyOunces,
  troyOuncesToOunces,
  ouncesToTroyOunces,
  poundsToGrams,
  gramsToPounds,
  kilogramsToOunces,
  ouncesToKilograms,
  squareMetersToSquareFeet,
  squareFeetToSquareMeters,
  squareMilesToSquareKilometers,
  squareKilometersToSquareMiles,
  hectaresToAcres,
  acresToHectares,
  hectaresToSquareMeters,
  squareMetersToHectares,
  acresToSquareFeet,
  squareFeetToAcres,
  acresToSquareMeters,
  squareMetersToAcres,
  squareInchesToSquareCentimeters,
  squareCentimetersToSquareInches,
  squareYardsToSquareMeters,
  squareMetersToSquareYards,
  squareMilesToAcres,
  acresToSquareMiles,
  squareKilometersToHectares,
  hectaresToSquareKilometers,
  squareMetersToSquareCentimeters,
  squareCentimetersToSquareMeters,
  squareFeetToSquareInches,
  squareInchesToSquareFeet,
  squareYardsToSquareFeet,
  squareFeetToSquareYards,
  usGallonsToLiters,
  litersToUsGallons,
  ukGallonsToLiters,
  litersToUkGallons,
  litersToMilliliters,
  millilitersToLiters,
  usFluidOuncesToMilliliters,
  millilitersToUsFluidOunces,
  litersToUsPints,
  usPintsToLiters,
  litersToUsQuarts,
  usQuartsToLiters,
  usCupsToMilliliters,
  millilitersToUsCups,
  tablespoonsToMilliliters,
  millilitersToTablespoons,
  teaspoonsToMilliliters,
  millilitersToTeaspoons,
  tablespoonsToTeaspoons,
  teaspoonsToTablespoons,
  usCupsToTablespoons,
  tablespoonsToUsCups,
  usCupsToUsFluidOunces,
  usFluidOuncesToUsCups,
  usGallonsToUsQuarts,
  usQuartsToUsGallons,
  usQuartsToUsPints,
  usPintsToUsQuarts,
  usPintsToUsCups,
  usCupsToUsPints,
  cubicMetersToLiters,
  litersToCubicMeters,
  cubicMetersToCubicFeet,
  cubicFeetToCubicMeters,
  cubicInchesToMilliliters,
  millilitersToCubicInches,
  cubicFeetToLiters,
  litersToCubicFeet,
  cubicFeetToUsGallons,
  usGallonsToCubicFeet,
  cubicYardsToCubicMeters,
  cubicMetersToCubicYards,
  oilBarrelsToLiters,
  litersToOilBarrels,
  oilBarrelsToUsGallons,
  usGallonsToOilBarrels,
  ukGallonsToUsGallons,
  usGallonsToUkGallons,
  ukPintsToMilliliters,
  millilitersToUkPints,
  usPintsToMilliliters,
  millilitersToUsPints,
  ukFluidOuncesToMilliliters,
  millilitersToUkFluidOunces,
  acreFeetToCubicMeters,
  cubicMetersToAcreFeet,
  usBushelsToLiters,
  litersToUsBushels,
  decilitersToMilliliters,
  millilitersToDeciliters,
  centilitersToMilliliters,
  millilitersToCentiliters,
  milesPerHourToKilometersPerHour,
  kilometersPerHourToMilesPerHour,
  metersPerSecondToKilometersPerHour,
  kilometersPerHourToMetersPerSecond,
  milesPerHourToMetersPerSecond,
  metersPerSecondToMilesPerHour,
  knotsToKilometersPerHour,
  kilometersPerHourToKnots,
  knotsToMilesPerHour,
  milesPerHourToKnots,
  knotsToMetersPerSecond,
  metersPerSecondToKnots,
  feetPerSecondToMetersPerSecond,
  metersPerSecondToFeetPerSecond,
  milesPerHourToFeetPerSecond,
  feetPerSecondToMilesPerHour,
  machToKilometersPerHour,
  kilometersPerHourToMach,
  secondsToMilliseconds,
  millisecondsToSeconds,
  minutesToSeconds,
  secondsToMinutes,
  hoursToMinutes,
  minutesToHours,
  daysToHours,
  hoursToDays,
  weeksToDays,
  daysToWeeks,
  hoursToSeconds,
  secondsToHours,
  daysToSeconds,
  secondsToDays,
  daysToMinutes,
  minutesToDays,
  weeksToHours,
  hoursToWeeks,
  averageYearsToDays,
  daysToAverageYears,
  averageYearsToWeeks,
  weeksToAverageYears,
  averageMonthsToDays,
  daysToAverageMonths,
  millisecondsToMicroseconds,
  microsecondsToMilliseconds,
  microsecondsToNanoseconds,
  nanosecondsToMicroseconds,
  minutesToMilliseconds,
  millisecondsToMinutes,
  hoursToMilliseconds,
  millisecondsToHours,
  bytesToBits,
  bitsToBytes,
  kilobytesToBytes,
  bytesToKilobytes,
  megabytesToBytes,
  bytesToMegabytes,
  gigabytesToBytes,
  bytesToGigabytes,
  terabytesToBytes,
  bytesToTerabytes,
  megabytesToKilobytes,
  kilobytesToMegabytes,
  gigabytesToMegabytes,
  megabytesToGigabytes,
  terabytesToGigabytes,
  gigabytesToTerabytes,
  petabytesToTerabytes,
  terabytesToPetabytes,
  kibibytesToBytes,
  bytesToKibibytes,
  mebibytesToBytes,
  bytesToMebibytes,
  gibibytesToBytes,
  bytesToGibibytes,
  mebibytesToKibibytes,
  kibibytesToMebibytes,
  gibibytesToMebibytes,
  mebibytesToGibibytes,
  tebibytesToGibibytes,
  gibibytesToTebibytes,
  mebibytesToMegabytes,
  megabytesToMebibytes,
  gibibytesToGigabytes,
  gigabytesToGibibytes,
  tebibytesToTerabytes,
  terabytesToTebibytes,
  megabytesPerSecondToMegabitsPerSecond,
  megabitsPerSecondToMegabytesPerSecond,
  megabitsPerSecondToKilobitsPerSecond,
  kilobitsPerSecondToMegabitsPerSecond,
  gigabitsPerSecondToMegabitsPerSecond,
  megabitsPerSecondToGigabitsPerSecond,
  megabitsPerSecondToBitsPerSecond,
  bitsPerSecondToMegabitsPerSecond,
  mebibytesPerSecondToMegabitsPerSecond,
  megabitsPerSecondToMebibytesPerSecond,
  caloriesToJoules,
  joulesToCalories,
  kilocaloriesToKilojoules,
  kilojoulesToKilocalories,
  kilojoulesToJoules,
  joulesToKilojoules,
  kilowattHoursToMegajoules,
  megajoulesToKilowattHours,
  wattHoursToJoules,
  joulesToWattHours,
  btusToJoules,
  joulesToBtus,
  kilowattHoursToBtus,
  btusToKilowattHours,
  electronvoltsToJoules,
  joulesToElectronvolts,
  footPoundsToJoules,
  joulesToFootPounds,
  thermsToKilowattHours,
  kilowattHoursToTherms,
  kilowattHoursToKilocalories,
  kilocaloriesToKilowattHours,
  tonsOfTntToGigajoules,
  gigajoulesToTonsOfTnt,
  kilowattsToWatts,
  wattsToKilowatts,
  kilowattsToHorsepower,
  horsepowerToKilowatts,
  horsepowerToWatts,
  wattsToHorsepower,
  megawattsToKilowatts,
  kilowattsToMegawatts,
  metricHorsepowerToKilowatts,
  kilowattsToMetricHorsepower,
  horsepowerToMetricHorsepower,
  metricHorsepowerToHorsepower,
  wattsToBtusPerHour,
  btusPerHourToWatts,
  refrigerationTonsToKilowatts,
  kilowattsToRefrigerationTons,
  kilowattsToBtusPerHour,
  btusPerHourToKilowatts,
  kilopascalsToPascals,
  pascalsToKilopascals,
  psiToKilopascals,
  kilopascalsToPsi,
  barsToPsi,
  psiToBars,
  barsToKilopascals,
  kilopascalsToBars,
  atmospheresToKilopascals,
  kilopascalsToAtmospheres,
  atmospheresToPsi,
  psiToAtmospheres,
  atmospheresToBars,
  barsToAtmospheres,
  millimetersOfMercuryToKilopascals,
  kilopascalsToMillimetersOfMercury,
  inchesOfMercuryToHectopascals,
  hectopascalsToInchesOfMercury,
  hectopascalsToMillimetersOfMercury,
  millimetersOfMercuryToHectopascals,
  torrToPascals,
  pascalsToTorr,
  megapascalsToPsi,
  psiToMegapascals,
  megapascalsToBars,
  barsToMegapascals,
  atmospheresToTorr,
  torrToAtmospheres,
  degreesToRadians,
  radiansToDegrees,
  degreesToGradians,
  gradiansToDegrees,
  radiansToGradians,
  gradiansToRadians,
  turnsToDegrees,
  degreesToTurns,
  degreesToArcminutes,
  arcminutesToDegrees,
  degreesToArcseconds,
  arcsecondsToDegrees,
  arcminutesToArcseconds,
  arcsecondsToArcminutes,
  degreesToMilliradians,
  milliradiansToDegrees,
  turnsToRadians,
  radiansToTurns,
  kilohertzToHertz,
  hertzToKilohertz,
  megahertzToKilohertz,
  kilohertzToMegahertz,
  gigahertzToMegahertz,
  megahertzToGigahertz,
  hertzToRevolutionsPerMinute,
  revolutionsPerMinuteToHertz,
  radiansPerSecondToRevolutionsPerMinute,
  revolutionsPerMinuteToRadiansPerSecond,
  hertzToRadiansPerSecond,
  radiansPerSecondToHertz,
  hertzToBeatsPerMinute,
  beatsPerMinuteToHertz,
  poundsForceToNewtons,
  newtonsToPoundsForce,
  kilogramsForceToNewtons,
  newtonsToKilogramsForce,
  kilonewtonsToNewtons,
  newtonsToKilonewtons,
  newtonsToDynes,
  dynesToNewtons,
  kilogramsForceToPoundsForce,
  poundsForceToKilogramsForce,
  kilonewtonsToPoundsForce,
  poundsForceToKilonewtons,
  poundFeetToNewtonMeters,
  newtonMetersToPoundFeet,
  newtonMetersToPoundInches,
  poundInchesToNewtonMeters,
  newtonMetersToKilogramForceCentimeters,
  kilogramForceCentimetersToNewtonMeters,
  poundFeetToPoundInches,
  poundInchesToPoundFeet,
  gramsPerCubicCentimeterToKilogramsPerCubicMeter,
  kilogramsPerCubicMeterToGramsPerCubicCentimeter,
  poundsPerCubicFootToKilogramsPerCubicMeter,
  kilogramsPerCubicMeterToPoundsPerCubicFoot,
  gramsPerCubicCentimeterToPoundsPerCubicFoot,
  poundsPerCubicFootToGramsPerCubicCentimeter,
  usGallonsPerMinuteToLitersPerMinute,
  litersPerMinuteToUsGallonsPerMinute,
  cubicMetersPerHourToLitersPerMinute,
  litersPerMinuteToCubicMetersPerHour,
  cubicMetersPerHourToCubicFeetPerMinute,
  cubicFeetPerMinuteToCubicMetersPerHour,
  litersPerSecondToLitersPerMinute,
  litersPerMinuteToLitersPerSecond,
  litersPerSecondToCubicFeetPerMinute,
  cubicFeetPerMinuteToLitersPerSecond,
  amperesToMilliamperes,
  milliamperesToAmperes,
  voltsToMillivolts,
  millivoltsToVolts,
  kilovoltsToVolts,
  voltsToKilovolts,
  kiloohmsToOhms,
  ohmsToKiloohms,
  megaohmsToKiloohms,
  kiloohmsToMegaohms,
  microfaradsToNanofarads,
  nanofaradsToMicrofarads,
  nanofaradsToPicofarads,
  picofaradsToNanofarads,
  millihenriesToMicrohenries,
  microhenriesToMillihenries,
  ampereHoursToMilliampereHours,
  milliampereHoursToAmpereHours,
  ampereHoursToCoulombs,
  coulombsToAmpereHours,
  footCandlesToLux,
  luxToFootCandles,
  teslaToGauss,
  gaussToTesla,
  gaussToMicrotesla,
  microteslaToGauss,
  sievertsToRem,
  remToSieverts,
  millisievertsToMicrosieverts,
  microsievertsToMillisieverts,
  milliremToMicrosieverts,
  microsievertsToMillirem,
  curiesToBecquerels,
  becquerelsToCuries,
  standardGravitiesToMetersPerSecondSquared,
  metersPerSecondSquaredToStandardGravities,
  feetPerSecondSquaredToMetersPerSecondSquared,
  metersPerSecondSquaredToFeetPerSecondSquared,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  kelvinToCelsius,
  fahrenheitToKelvin,
  kelvinToFahrenheit,
  celsiusToRankine,
  rankineToCelsius,
  fahrenheitToRankine,
  rankineToFahrenheit,
  celsiusToReaumur,
  reaumurToCelsius,
  minutesPerKilometerToMinutesPerMile,
  minutesPerMileToMinutesPerKilometer,
  paceToKilometersPerHour,
  kilometersPerHourToPace,
  usMpgToLitersPer100Kilometers,
  litersPer100KilometersToUsMpg,
  ukMpgToLitersPer100Kilometers,
  litersPer100KilometersToUkMpg,
  kilometersPerLiterToLitersPer100Kilometers,
  litersPer100KilometersToKilometersPerLiter,
  beatsPerMinuteToMilliseconds,
  millisecondsToBeatsPerMinute,
  glucoseMgDlToMmolL,
  glucoseMmolLToMgDl,
  cholesterolMgDlToMmolL,
  cholesterolMmolLToMgDl,
  hba1cPercentToMmolMol,
  hba1cMmolMolToPercent,
} from './units.functions';
/** Convert inches to centimeters. */
@Pipe({ name: 'inchesToCentimeters', standalone: true, pure: true })
export class InchesToCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToCentimeters(value, precision);
  }
}
/** Convert centimeters to inches. */
@Pipe({ name: 'centimetersToInches', standalone: true, pure: true })
export class CentimetersToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centimetersToInches(value, precision);
  }
}
/** Convert inches to millimeters. */
@Pipe({ name: 'inchesToMillimeters', standalone: true, pure: true })
export class InchesToMillimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToMillimeters(value, precision);
  }
}
/** Convert millimeters to inches. */
@Pipe({ name: 'millimetersToInches', standalone: true, pure: true })
export class MillimetersToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersToInches(value, precision);
  }
}
/** Convert inches to meters. */
@Pipe({ name: 'inchesToMeters', standalone: true, pure: true })
export class InchesToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToMeters(value, precision);
  }
}
/** Convert meters to inches. */
@Pipe({ name: 'metersToInches', standalone: true, pure: true })
export class MetersToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToInches(value, precision);
  }
}
/** Convert feet to meters. */
@Pipe({ name: 'feetToMeters', standalone: true, pure: true })
export class FeetToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetToMeters(value, precision);
  }
}
/** Convert meters to feet. */
@Pipe({ name: 'metersToFeet', standalone: true, pure: true })
export class MetersToFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToFeet(value, precision);
  }
}
/** Convert feet to centimeters. */
@Pipe({ name: 'feetToCentimeters', standalone: true, pure: true })
export class FeetToCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetToCentimeters(value, precision);
  }
}
/** Convert centimeters to feet. */
@Pipe({ name: 'centimetersToFeet', standalone: true, pure: true })
export class CentimetersToFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centimetersToFeet(value, precision);
  }
}
/** Convert feet to inches. */
@Pipe({ name: 'feetToInches', standalone: true, pure: true })
export class FeetToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetToInches(value, precision);
  }
}
/** Convert inches to feet. */
@Pipe({ name: 'inchesToFeet', standalone: true, pure: true })
export class InchesToFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToFeet(value, precision);
  }
}
/** Convert yards to meters. */
@Pipe({ name: 'yardsToMeters', standalone: true, pure: true })
export class YardsToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return yardsToMeters(value, precision);
  }
}
/** Convert meters to yards. */
@Pipe({ name: 'metersToYards', standalone: true, pure: true })
export class MetersToYardsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToYards(value, precision);
  }
}
/** Convert yards to feet. */
@Pipe({ name: 'yardsToFeet', standalone: true, pure: true })
export class YardsToFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return yardsToFeet(value, precision);
  }
}
/** Convert feet to yards. */
@Pipe({ name: 'feetToYards', standalone: true, pure: true })
export class FeetToYardsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetToYards(value, precision);
  }
}
/** Convert miles to kilometers. */
@Pipe({ name: 'milesToKilometers', standalone: true, pure: true })
export class MilesToKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesToKilometers(value, precision);
  }
}
/** Convert kilometers to miles. */
@Pipe({ name: 'kilometersToMiles', standalone: true, pure: true })
export class KilometersToMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersToMiles(value, precision);
  }
}
/** Convert miles to meters. */
@Pipe({ name: 'milesToMeters', standalone: true, pure: true })
export class MilesToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesToMeters(value, precision);
  }
}
/** Convert meters to miles. */
@Pipe({ name: 'metersToMiles', standalone: true, pure: true })
export class MetersToMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToMiles(value, precision);
  }
}
/** Convert miles to feet. */
@Pipe({ name: 'milesToFeet', standalone: true, pure: true })
export class MilesToFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesToFeet(value, precision);
  }
}
/** Convert feet to miles. */
@Pipe({ name: 'feetToMiles', standalone: true, pure: true })
export class FeetToMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetToMiles(value, precision);
  }
}
/** Convert miles to yards. */
@Pipe({ name: 'milesToYards', standalone: true, pure: true })
export class MilesToYardsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesToYards(value, precision);
  }
}
/** Convert yards to miles. */
@Pipe({ name: 'yardsToMiles', standalone: true, pure: true })
export class YardsToMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return yardsToMiles(value, precision);
  }
}
/** Convert nautical miles to kilometers. */
@Pipe({ name: 'nauticalMilesToKilometers', standalone: true, pure: true })
export class NauticalMilesToKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nauticalMilesToKilometers(value, precision);
  }
}
/** Convert kilometers to nautical miles. */
@Pipe({ name: 'kilometersToNauticalMiles', standalone: true, pure: true })
export class KilometersToNauticalMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersToNauticalMiles(value, precision);
  }
}
/** Convert nautical miles to miles. */
@Pipe({ name: 'nauticalMilesToMiles', standalone: true, pure: true })
export class NauticalMilesToMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nauticalMilesToMiles(value, precision);
  }
}
/** Convert miles to nautical miles. */
@Pipe({ name: 'milesToNauticalMiles', standalone: true, pure: true })
export class MilesToNauticalMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesToNauticalMiles(value, precision);
  }
}
/** Convert kilometers to meters. */
@Pipe({ name: 'kilometersToMeters', standalone: true, pure: true })
export class KilometersToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersToMeters(value, precision);
  }
}
/** Convert meters to kilometers. */
@Pipe({ name: 'metersToKilometers', standalone: true, pure: true })
export class MetersToKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToKilometers(value, precision);
  }
}
/** Convert meters to centimeters. */
@Pipe({ name: 'metersToCentimeters', standalone: true, pure: true })
export class MetersToCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToCentimeters(value, precision);
  }
}
/** Convert centimeters to meters. */
@Pipe({ name: 'centimetersToMeters', standalone: true, pure: true })
export class CentimetersToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centimetersToMeters(value, precision);
  }
}
/** Convert centimeters to millimeters. */
@Pipe({ name: 'centimetersToMillimeters', standalone: true, pure: true })
export class CentimetersToMillimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centimetersToMillimeters(value, precision);
  }
}
/** Convert millimeters to centimeters. */
@Pipe({ name: 'millimetersToCentimeters', standalone: true, pure: true })
export class MillimetersToCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersToCentimeters(value, precision);
  }
}
/** Convert meters to millimeters. */
@Pipe({ name: 'metersToMillimeters', standalone: true, pure: true })
export class MetersToMillimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToMillimeters(value, precision);
  }
}
/** Convert millimeters to meters. */
@Pipe({ name: 'millimetersToMeters', standalone: true, pure: true })
export class MillimetersToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersToMeters(value, precision);
  }
}
/** Convert millimeters to micrometers. */
@Pipe({ name: 'millimetersToMicrometers', standalone: true, pure: true })
export class MillimetersToMicrometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersToMicrometers(value, precision);
  }
}
/** Convert micrometers to millimeters. */
@Pipe({ name: 'micrometersToMillimeters', standalone: true, pure: true })
export class MicrometersToMillimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return micrometersToMillimeters(value, precision);
  }
}
/** Convert micrometers to nanometers. */
@Pipe({ name: 'micrometersToNanometers', standalone: true, pure: true })
export class MicrometersToNanometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return micrometersToNanometers(value, precision);
  }
}
/** Convert nanometers to micrometers. */
@Pipe({ name: 'nanometersToMicrometers', standalone: true, pure: true })
export class NanometersToMicrometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nanometersToMicrometers(value, precision);
  }
}
/** Convert fathoms to meters. */
@Pipe({ name: 'fathomsToMeters', standalone: true, pure: true })
export class FathomsToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return fathomsToMeters(value, precision);
  }
}
/** Convert meters to fathoms. */
@Pipe({ name: 'metersToFathoms', standalone: true, pure: true })
export class MetersToFathomsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToFathoms(value, precision);
  }
}
/** Convert fathoms to feet. */
@Pipe({ name: 'fathomsToFeet', standalone: true, pure: true })
export class FathomsToFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return fathomsToFeet(value, precision);
  }
}
/** Convert feet to fathoms. */
@Pipe({ name: 'feetToFathoms', standalone: true, pure: true })
export class FeetToFathomsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetToFathoms(value, precision);
  }
}
/** Convert furlongs to meters. */
@Pipe({ name: 'furlongsToMeters', standalone: true, pure: true })
export class FurlongsToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return furlongsToMeters(value, precision);
  }
}
/** Convert meters to furlongs. */
@Pipe({ name: 'metersToFurlongs', standalone: true, pure: true })
export class MetersToFurlongsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToFurlongs(value, precision);
  }
}
/** Convert furlongs to miles. */
@Pipe({ name: 'furlongsToMiles', standalone: true, pure: true })
export class FurlongsToMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return furlongsToMiles(value, precision);
  }
}
/** Convert miles to furlongs. */
@Pipe({ name: 'milesToFurlongs', standalone: true, pure: true })
export class MilesToFurlongsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesToFurlongs(value, precision);
  }
}
/** Convert light years to kilometers. */
@Pipe({ name: 'lightYearsToKilometers', standalone: true, pure: true })
export class LightYearsToKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return lightYearsToKilometers(value, precision);
  }
}
/** Convert kilometers to light years. */
@Pipe({ name: 'kilometersToLightYears', standalone: true, pure: true })
export class KilometersToLightYearsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersToLightYears(value, precision);
  }
}
/** Convert parsecs to light years. */
@Pipe({ name: 'parsecsToLightYears', standalone: true, pure: true })
export class ParsecsToLightYearsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return parsecsToLightYears(value, precision);
  }
}
/** Convert light years to parsecs. */
@Pipe({ name: 'lightYearsToParsecs', standalone: true, pure: true })
export class LightYearsToParsecsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return lightYearsToParsecs(value, precision);
  }
}
/** Convert astronomical units to kilometers. */
@Pipe({ name: 'astronomicalUnitsToKilometers', standalone: true, pure: true })
export class AstronomicalUnitsToKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return astronomicalUnitsToKilometers(value, precision);
  }
}
/** Convert kilometers to astronomical units. */
@Pipe({ name: 'kilometersToAstronomicalUnits', standalone: true, pure: true })
export class KilometersToAstronomicalUnitsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersToAstronomicalUnits(value, precision);
  }
}
/** Convert light years to astronomical units. */
@Pipe({ name: 'lightYearsToAstronomicalUnits', standalone: true, pure: true })
export class LightYearsToAstronomicalUnitsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return lightYearsToAstronomicalUnits(value, precision);
  }
}
/** Convert astronomical units to light years. */
@Pipe({ name: 'astronomicalUnitsToLightYears', standalone: true, pure: true })
export class AstronomicalUnitsToLightYearsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return astronomicalUnitsToLightYears(value, precision);
  }
}
/** Convert angstroms to nanometers. */
@Pipe({ name: 'angstromsToNanometers', standalone: true, pure: true })
export class AngstromsToNanometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return angstromsToNanometers(value, precision);
  }
}
/** Convert nanometers to angstroms. */
@Pipe({ name: 'nanometersToAngstroms', standalone: true, pure: true })
export class NanometersToAngstromsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nanometersToAngstroms(value, precision);
  }
}
/** Convert mils to millimeters. */
@Pipe({ name: 'milsToMillimeters', standalone: true, pure: true })
export class MilsToMillimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milsToMillimeters(value, precision);
  }
}
/** Convert millimeters to mils. */
@Pipe({ name: 'millimetersToMils', standalone: true, pure: true })
export class MillimetersToMilsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersToMils(value, precision);
  }
}
/** Convert inches to mils. */
@Pipe({ name: 'inchesToMils', standalone: true, pure: true })
export class InchesToMilsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToMils(value, precision);
  }
}
/** Convert mils to inches. */
@Pipe({ name: 'milsToInches', standalone: true, pure: true })
export class MilsToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milsToInches(value, precision);
  }
}
/** Convert points (72 per inch) to millimeters. */
@Pipe({ name: 'pointsToMillimeters', standalone: true, pure: true })
export class PointsToMillimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return pointsToMillimeters(value, precision);
  }
}
/** Convert millimeters to points (72 per inch). */
@Pipe({ name: 'millimetersToPoints', standalone: true, pure: true })
export class MillimetersToPointsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersToPoints(value, precision);
  }
}
/** Convert inches to points (72 per inch). */
@Pipe({ name: 'inchesToPoints', standalone: true, pure: true })
export class InchesToPointsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToPoints(value, precision);
  }
}
/** Convert points (72 per inch) to inches. */
@Pipe({ name: 'pointsToInches', standalone: true, pure: true })
export class PointsToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return pointsToInches(value, precision);
  }
}
/** Convert picas to points (72 per inch). */
@Pipe({ name: 'picasToPoints', standalone: true, pure: true })
export class PicasToPointsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return picasToPoints(value, precision);
  }
}
/** Convert points (72 per inch) to picas. */
@Pipe({ name: 'pointsToPicas', standalone: true, pure: true })
export class PointsToPicasPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return pointsToPicas(value, precision);
  }
}
/** Convert CSS pixels (96 per inch) to points (72 per inch). */
@Pipe({ name: 'cssPixelsToPoints', standalone: true, pure: true })
export class CssPixelsToPointsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cssPixelsToPoints(value, precision);
  }
}
/** Convert points (72 per inch) to CSS pixels (96 per inch). */
@Pipe({ name: 'pointsToCssPixels', standalone: true, pure: true })
export class PointsToCssPixelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return pointsToCssPixels(value, precision);
  }
}
/** Convert inches to CSS pixels (96 per inch). */
@Pipe({ name: 'inchesToCssPixels', standalone: true, pure: true })
export class InchesToCssPixelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToCssPixels(value, precision);
  }
}
/** Convert CSS pixels (96 per inch) to inches. */
@Pipe({ name: 'cssPixelsToInches', standalone: true, pure: true })
export class CssPixelsToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cssPixelsToInches(value, precision);
  }
}
/** Convert centimeters to CSS pixels (96 per inch). */
@Pipe({ name: 'centimetersToCssPixels', standalone: true, pure: true })
export class CentimetersToCssPixelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centimetersToCssPixels(value, precision);
  }
}
/** Convert CSS pixels (96 per inch) to centimeters. */
@Pipe({ name: 'cssPixelsToCentimeters', standalone: true, pure: true })
export class CssPixelsToCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cssPixelsToCentimeters(value, precision);
  }
}
/** Convert chains to meters. */
@Pipe({ name: 'chainsToMeters', standalone: true, pure: true })
export class ChainsToMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return chainsToMeters(value, precision);
  }
}
/** Convert meters to chains. */
@Pipe({ name: 'metersToChains', standalone: true, pure: true })
export class MetersToChainsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersToChains(value, precision);
  }
}
/** Convert hands to centimeters. */
@Pipe({ name: 'handsToCentimeters', standalone: true, pure: true })
export class HandsToCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return handsToCentimeters(value, precision);
  }
}
/** Convert centimeters to hands. */
@Pipe({ name: 'centimetersToHands', standalone: true, pure: true })
export class CentimetersToHandsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centimetersToHands(value, precision);
  }
}
/** Convert hands to inches. */
@Pipe({ name: 'handsToInches', standalone: true, pure: true })
export class HandsToInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return handsToInches(value, precision);
  }
}
/** Convert inches to hands. */
@Pipe({ name: 'inchesToHands', standalone: true, pure: true })
export class InchesToHandsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesToHands(value, precision);
  }
}
/** Convert leagues to kilometers. */
@Pipe({ name: 'leaguesToKilometers', standalone: true, pure: true })
export class LeaguesToKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return leaguesToKilometers(value, precision);
  }
}
/** Convert kilometers to leagues. */
@Pipe({ name: 'kilometersToLeagues', standalone: true, pure: true })
export class KilometersToLeaguesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersToLeagues(value, precision);
  }
}
/** Convert kilograms to grams. */
@Pipe({ name: 'kilogramsToGrams', standalone: true, pure: true })
export class KilogramsToGramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsToGrams(value, precision);
  }
}
/** Convert grams to kilograms. */
@Pipe({ name: 'gramsToKilograms', standalone: true, pure: true })
export class GramsToKilogramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsToKilograms(value, precision);
  }
}
/** Convert grams to milligrams. */
@Pipe({ name: 'gramsToMilligrams', standalone: true, pure: true })
export class GramsToMilligramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsToMilligrams(value, precision);
  }
}
/** Convert milligrams to grams. */
@Pipe({ name: 'milligramsToGrams', standalone: true, pure: true })
export class MilligramsToGramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milligramsToGrams(value, precision);
  }
}
/** Convert milligrams to micrograms. */
@Pipe({ name: 'milligramsToMicrograms', standalone: true, pure: true })
export class MilligramsToMicrogramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milligramsToMicrograms(value, precision);
  }
}
/** Convert micrograms to milligrams. */
@Pipe({ name: 'microgramsToMilligrams', standalone: true, pure: true })
export class MicrogramsToMilligramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microgramsToMilligrams(value, precision);
  }
}
/** Convert kilograms to pounds. */
@Pipe({ name: 'kilogramsToPounds', standalone: true, pure: true })
export class KilogramsToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsToPounds(value, precision);
  }
}
/** Convert pounds to kilograms. */
@Pipe({ name: 'poundsToKilograms', standalone: true, pure: true })
export class PoundsToKilogramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToKilograms(value, precision);
  }
}
/** Convert ounces to grams. */
@Pipe({ name: 'ouncesToGrams', standalone: true, pure: true })
export class OuncesToGramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ouncesToGrams(value, precision);
  }
}
/** Convert grams to ounces. */
@Pipe({ name: 'gramsToOunces', standalone: true, pure: true })
export class GramsToOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsToOunces(value, precision);
  }
}
/** Convert pounds to ounces. */
@Pipe({ name: 'poundsToOunces', standalone: true, pure: true })
export class PoundsToOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToOunces(value, precision);
  }
}
/** Convert ounces to pounds. */
@Pipe({ name: 'ouncesToPounds', standalone: true, pure: true })
export class OuncesToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ouncesToPounds(value, precision);
  }
}
/** Convert stones to kilograms. */
@Pipe({ name: 'stonesToKilograms', standalone: true, pure: true })
export class StonesToKilogramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return stonesToKilograms(value, precision);
  }
}
/** Convert kilograms to stones. */
@Pipe({ name: 'kilogramsToStones', standalone: true, pure: true })
export class KilogramsToStonesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsToStones(value, precision);
  }
}
/** Convert stones to pounds. */
@Pipe({ name: 'stonesToPounds', standalone: true, pure: true })
export class StonesToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return stonesToPounds(value, precision);
  }
}
/** Convert pounds to stones. */
@Pipe({ name: 'poundsToStones', standalone: true, pure: true })
export class PoundsToStonesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToStones(value, precision);
  }
}
/** Convert tonnes to kilograms. */
@Pipe({ name: 'tonnesToKilograms', standalone: true, pure: true })
export class TonnesToKilogramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tonnesToKilograms(value, precision);
  }
}
/** Convert kilograms to tonnes. */
@Pipe({ name: 'kilogramsToTonnes', standalone: true, pure: true })
export class KilogramsToTonnesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsToTonnes(value, precision);
  }
}
/** Convert tonnes to pounds. */
@Pipe({ name: 'tonnesToPounds', standalone: true, pure: true })
export class TonnesToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tonnesToPounds(value, precision);
  }
}
/** Convert pounds to tonnes. */
@Pipe({ name: 'poundsToTonnes', standalone: true, pure: true })
export class PoundsToTonnesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToTonnes(value, precision);
  }
}
/** Convert short tons to pounds. */
@Pipe({ name: 'shortTonsToPounds', standalone: true, pure: true })
export class ShortTonsToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return shortTonsToPounds(value, precision);
  }
}
/** Convert pounds to short tons. */
@Pipe({ name: 'poundsToShortTons', standalone: true, pure: true })
export class PoundsToShortTonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToShortTons(value, precision);
  }
}
/** Convert short tons to tonnes. */
@Pipe({ name: 'shortTonsToTonnes', standalone: true, pure: true })
export class ShortTonsToTonnesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return shortTonsToTonnes(value, precision);
  }
}
/** Convert tonnes to short tons. */
@Pipe({ name: 'tonnesToShortTons', standalone: true, pure: true })
export class TonnesToShortTonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tonnesToShortTons(value, precision);
  }
}
/** Convert long tons to tonnes. */
@Pipe({ name: 'longTonsToTonnes', standalone: true, pure: true })
export class LongTonsToTonnesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return longTonsToTonnes(value, precision);
  }
}
/** Convert tonnes to long tons. */
@Pipe({ name: 'tonnesToLongTons', standalone: true, pure: true })
export class TonnesToLongTonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tonnesToLongTons(value, precision);
  }
}
/** Convert long tons to pounds. */
@Pipe({ name: 'longTonsToPounds', standalone: true, pure: true })
export class LongTonsToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return longTonsToPounds(value, precision);
  }
}
/** Convert pounds to long tons. */
@Pipe({ name: 'poundsToLongTons', standalone: true, pure: true })
export class PoundsToLongTonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToLongTons(value, precision);
  }
}
/** Convert carats to grams. */
@Pipe({ name: 'caratsToGrams', standalone: true, pure: true })
export class CaratsToGramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return caratsToGrams(value, precision);
  }
}
/** Convert grams to carats. */
@Pipe({ name: 'gramsToCarats', standalone: true, pure: true })
export class GramsToCaratsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsToCarats(value, precision);
  }
}
/** Convert grains to milligrams. */
@Pipe({ name: 'grainsToMilligrams', standalone: true, pure: true })
export class GrainsToMilligramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return grainsToMilligrams(value, precision);
  }
}
/** Convert milligrams to grains. */
@Pipe({ name: 'milligramsToGrains', standalone: true, pure: true })
export class MilligramsToGrainsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milligramsToGrains(value, precision);
  }
}
/** Convert troy ounces to grams. */
@Pipe({ name: 'troyOuncesToGrams', standalone: true, pure: true })
export class TroyOuncesToGramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return troyOuncesToGrams(value, precision);
  }
}
/** Convert grams to troy ounces. */
@Pipe({ name: 'gramsToTroyOunces', standalone: true, pure: true })
export class GramsToTroyOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsToTroyOunces(value, precision);
  }
}
/** Convert troy ounces to ounces. */
@Pipe({ name: 'troyOuncesToOunces', standalone: true, pure: true })
export class TroyOuncesToOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return troyOuncesToOunces(value, precision);
  }
}
/** Convert ounces to troy ounces. */
@Pipe({ name: 'ouncesToTroyOunces', standalone: true, pure: true })
export class OuncesToTroyOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ouncesToTroyOunces(value, precision);
  }
}
/** Convert pounds to grams. */
@Pipe({ name: 'poundsToGrams', standalone: true, pure: true })
export class PoundsToGramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsToGrams(value, precision);
  }
}
/** Convert grams to pounds. */
@Pipe({ name: 'gramsToPounds', standalone: true, pure: true })
export class GramsToPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsToPounds(value, precision);
  }
}
/** Convert kilograms to ounces. */
@Pipe({ name: 'kilogramsToOunces', standalone: true, pure: true })
export class KilogramsToOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsToOunces(value, precision);
  }
}
/** Convert ounces to kilograms. */
@Pipe({ name: 'ouncesToKilograms', standalone: true, pure: true })
export class OuncesToKilogramsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ouncesToKilograms(value, precision);
  }
}
/** Convert square meters to square feet. */
@Pipe({ name: 'squareMetersToSquareFeet', standalone: true, pure: true })
export class SquareMetersToSquareFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMetersToSquareFeet(value, precision);
  }
}
/** Convert square feet to square meters. */
@Pipe({ name: 'squareFeetToSquareMeters', standalone: true, pure: true })
export class SquareFeetToSquareMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareFeetToSquareMeters(value, precision);
  }
}
/** Convert square miles to square kilometers. */
@Pipe({ name: 'squareMilesToSquareKilometers', standalone: true, pure: true })
export class SquareMilesToSquareKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMilesToSquareKilometers(value, precision);
  }
}
/** Convert square kilometers to square miles. */
@Pipe({ name: 'squareKilometersToSquareMiles', standalone: true, pure: true })
export class SquareKilometersToSquareMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareKilometersToSquareMiles(value, precision);
  }
}
/** Convert hectares to acres. */
@Pipe({ name: 'hectaresToAcres', standalone: true, pure: true })
export class HectaresToAcresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hectaresToAcres(value, precision);
  }
}
/** Convert acres to hectares. */
@Pipe({ name: 'acresToHectares', standalone: true, pure: true })
export class AcresToHectaresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return acresToHectares(value, precision);
  }
}
/** Convert hectares to square meters. */
@Pipe({ name: 'hectaresToSquareMeters', standalone: true, pure: true })
export class HectaresToSquareMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hectaresToSquareMeters(value, precision);
  }
}
/** Convert square meters to hectares. */
@Pipe({ name: 'squareMetersToHectares', standalone: true, pure: true })
export class SquareMetersToHectaresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMetersToHectares(value, precision);
  }
}
/** Convert acres to square feet. */
@Pipe({ name: 'acresToSquareFeet', standalone: true, pure: true })
export class AcresToSquareFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return acresToSquareFeet(value, precision);
  }
}
/** Convert square feet to acres. */
@Pipe({ name: 'squareFeetToAcres', standalone: true, pure: true })
export class SquareFeetToAcresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareFeetToAcres(value, precision);
  }
}
/** Convert acres to square meters. */
@Pipe({ name: 'acresToSquareMeters', standalone: true, pure: true })
export class AcresToSquareMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return acresToSquareMeters(value, precision);
  }
}
/** Convert square meters to acres. */
@Pipe({ name: 'squareMetersToAcres', standalone: true, pure: true })
export class SquareMetersToAcresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMetersToAcres(value, precision);
  }
}
/** Convert square inches to square centimeters. */
@Pipe({ name: 'squareInchesToSquareCentimeters', standalone: true, pure: true })
export class SquareInchesToSquareCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareInchesToSquareCentimeters(value, precision);
  }
}
/** Convert square centimeters to square inches. */
@Pipe({ name: 'squareCentimetersToSquareInches', standalone: true, pure: true })
export class SquareCentimetersToSquareInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareCentimetersToSquareInches(value, precision);
  }
}
/** Convert square yards to square meters. */
@Pipe({ name: 'squareYardsToSquareMeters', standalone: true, pure: true })
export class SquareYardsToSquareMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareYardsToSquareMeters(value, precision);
  }
}
/** Convert square meters to square yards. */
@Pipe({ name: 'squareMetersToSquareYards', standalone: true, pure: true })
export class SquareMetersToSquareYardsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMetersToSquareYards(value, precision);
  }
}
/** Convert square miles to acres. */
@Pipe({ name: 'squareMilesToAcres', standalone: true, pure: true })
export class SquareMilesToAcresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMilesToAcres(value, precision);
  }
}
/** Convert acres to square miles. */
@Pipe({ name: 'acresToSquareMiles', standalone: true, pure: true })
export class AcresToSquareMilesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return acresToSquareMiles(value, precision);
  }
}
/** Convert square kilometers to hectares. */
@Pipe({ name: 'squareKilometersToHectares', standalone: true, pure: true })
export class SquareKilometersToHectaresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareKilometersToHectares(value, precision);
  }
}
/** Convert hectares to square kilometers. */
@Pipe({ name: 'hectaresToSquareKilometers', standalone: true, pure: true })
export class HectaresToSquareKilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hectaresToSquareKilometers(value, precision);
  }
}
/** Convert square meters to square centimeters. */
@Pipe({ name: 'squareMetersToSquareCentimeters', standalone: true, pure: true })
export class SquareMetersToSquareCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareMetersToSquareCentimeters(value, precision);
  }
}
/** Convert square centimeters to square meters. */
@Pipe({ name: 'squareCentimetersToSquareMeters', standalone: true, pure: true })
export class SquareCentimetersToSquareMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareCentimetersToSquareMeters(value, precision);
  }
}
/** Convert square feet to square inches. */
@Pipe({ name: 'squareFeetToSquareInches', standalone: true, pure: true })
export class SquareFeetToSquareInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareFeetToSquareInches(value, precision);
  }
}
/** Convert square inches to square feet. */
@Pipe({ name: 'squareInchesToSquareFeet', standalone: true, pure: true })
export class SquareInchesToSquareFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareInchesToSquareFeet(value, precision);
  }
}
/** Convert square yards to square feet. */
@Pipe({ name: 'squareYardsToSquareFeet', standalone: true, pure: true })
export class SquareYardsToSquareFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareYardsToSquareFeet(value, precision);
  }
}
/** Convert square feet to square yards. */
@Pipe({ name: 'squareFeetToSquareYards', standalone: true, pure: true })
export class SquareFeetToSquareYardsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return squareFeetToSquareYards(value, precision);
  }
}
/** Convert US gallons to liters. */
@Pipe({ name: 'usGallonsToLiters', standalone: true, pure: true })
export class UsGallonsToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usGallonsToLiters(value, precision);
  }
}
/** Convert liters to US gallons. */
@Pipe({ name: 'litersToUsGallons', standalone: true, pure: true })
export class LitersToUsGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToUsGallons(value, precision);
  }
}
/** Convert UK gallons to liters. */
@Pipe({ name: 'ukGallonsToLiters', standalone: true, pure: true })
export class UkGallonsToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ukGallonsToLiters(value, precision);
  }
}
/** Convert liters to UK gallons. */
@Pipe({ name: 'litersToUkGallons', standalone: true, pure: true })
export class LitersToUkGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToUkGallons(value, precision);
  }
}
/** Convert liters to milliliters. */
@Pipe({ name: 'litersToMilliliters', standalone: true, pure: true })
export class LitersToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToMilliliters(value, precision);
  }
}
/** Convert milliliters to liters. */
@Pipe({ name: 'millilitersToLiters', standalone: true, pure: true })
export class MillilitersToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToLiters(value, precision);
  }
}
/** Convert US fluid ounces to milliliters. */
@Pipe({ name: 'usFluidOuncesToMilliliters', standalone: true, pure: true })
export class UsFluidOuncesToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usFluidOuncesToMilliliters(value, precision);
  }
}
/** Convert milliliters to US fluid ounces. */
@Pipe({ name: 'millilitersToUsFluidOunces', standalone: true, pure: true })
export class MillilitersToUsFluidOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToUsFluidOunces(value, precision);
  }
}
/** Convert liters to US pints. */
@Pipe({ name: 'litersToUsPints', standalone: true, pure: true })
export class LitersToUsPintsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToUsPints(value, precision);
  }
}
/** Convert US pints to liters. */
@Pipe({ name: 'usPintsToLiters', standalone: true, pure: true })
export class UsPintsToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usPintsToLiters(value, precision);
  }
}
/** Convert liters to US quarts. */
@Pipe({ name: 'litersToUsQuarts', standalone: true, pure: true })
export class LitersToUsQuartsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToUsQuarts(value, precision);
  }
}
/** Convert US quarts to liters. */
@Pipe({ name: 'usQuartsToLiters', standalone: true, pure: true })
export class UsQuartsToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usQuartsToLiters(value, precision);
  }
}
/** Convert US cups to milliliters. */
@Pipe({ name: 'usCupsToMilliliters', standalone: true, pure: true })
export class UsCupsToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usCupsToMilliliters(value, precision);
  }
}
/** Convert milliliters to US cups. */
@Pipe({ name: 'millilitersToUsCups', standalone: true, pure: true })
export class MillilitersToUsCupsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToUsCups(value, precision);
  }
}
/** Convert US tablespoons to milliliters. */
@Pipe({ name: 'tablespoonsToMilliliters', standalone: true, pure: true })
export class TablespoonsToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tablespoonsToMilliliters(value, precision);
  }
}
/** Convert milliliters to US tablespoons. */
@Pipe({ name: 'millilitersToTablespoons', standalone: true, pure: true })
export class MillilitersToTablespoonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToTablespoons(value, precision);
  }
}
/** Convert US teaspoons to milliliters. */
@Pipe({ name: 'teaspoonsToMilliliters', standalone: true, pure: true })
export class TeaspoonsToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return teaspoonsToMilliliters(value, precision);
  }
}
/** Convert milliliters to US teaspoons. */
@Pipe({ name: 'millilitersToTeaspoons', standalone: true, pure: true })
export class MillilitersToTeaspoonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToTeaspoons(value, precision);
  }
}
/** Convert US tablespoons to US teaspoons. */
@Pipe({ name: 'tablespoonsToTeaspoons', standalone: true, pure: true })
export class TablespoonsToTeaspoonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tablespoonsToTeaspoons(value, precision);
  }
}
/** Convert US teaspoons to US tablespoons. */
@Pipe({ name: 'teaspoonsToTablespoons', standalone: true, pure: true })
export class TeaspoonsToTablespoonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return teaspoonsToTablespoons(value, precision);
  }
}
/** Convert US cups to US tablespoons. */
@Pipe({ name: 'usCupsToTablespoons', standalone: true, pure: true })
export class UsCupsToTablespoonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usCupsToTablespoons(value, precision);
  }
}
/** Convert US tablespoons to US cups. */
@Pipe({ name: 'tablespoonsToUsCups', standalone: true, pure: true })
export class TablespoonsToUsCupsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tablespoonsToUsCups(value, precision);
  }
}
/** Convert US cups to US fluid ounces. */
@Pipe({ name: 'usCupsToUsFluidOunces', standalone: true, pure: true })
export class UsCupsToUsFluidOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usCupsToUsFluidOunces(value, precision);
  }
}
/** Convert US fluid ounces to US cups. */
@Pipe({ name: 'usFluidOuncesToUsCups', standalone: true, pure: true })
export class UsFluidOuncesToUsCupsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usFluidOuncesToUsCups(value, precision);
  }
}
/** Convert US gallons to US quarts. */
@Pipe({ name: 'usGallonsToUsQuarts', standalone: true, pure: true })
export class UsGallonsToUsQuartsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usGallonsToUsQuarts(value, precision);
  }
}
/** Convert US quarts to US gallons. */
@Pipe({ name: 'usQuartsToUsGallons', standalone: true, pure: true })
export class UsQuartsToUsGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usQuartsToUsGallons(value, precision);
  }
}
/** Convert US quarts to US pints. */
@Pipe({ name: 'usQuartsToUsPints', standalone: true, pure: true })
export class UsQuartsToUsPintsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usQuartsToUsPints(value, precision);
  }
}
/** Convert US pints to US quarts. */
@Pipe({ name: 'usPintsToUsQuarts', standalone: true, pure: true })
export class UsPintsToUsQuartsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usPintsToUsQuarts(value, precision);
  }
}
/** Convert US pints to US cups. */
@Pipe({ name: 'usPintsToUsCups', standalone: true, pure: true })
export class UsPintsToUsCupsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usPintsToUsCups(value, precision);
  }
}
/** Convert US cups to US pints. */
@Pipe({ name: 'usCupsToUsPints', standalone: true, pure: true })
export class UsCupsToUsPintsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usCupsToUsPints(value, precision);
  }
}
/** Convert cubic meters to liters. */
@Pipe({ name: 'cubicMetersToLiters', standalone: true, pure: true })
export class CubicMetersToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicMetersToLiters(value, precision);
  }
}
/** Convert liters to cubic meters. */
@Pipe({ name: 'litersToCubicMeters', standalone: true, pure: true })
export class LitersToCubicMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToCubicMeters(value, precision);
  }
}
/** Convert cubic meters to cubic feet. */
@Pipe({ name: 'cubicMetersToCubicFeet', standalone: true, pure: true })
export class CubicMetersToCubicFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicMetersToCubicFeet(value, precision);
  }
}
/** Convert cubic feet to cubic meters. */
@Pipe({ name: 'cubicFeetToCubicMeters', standalone: true, pure: true })
export class CubicFeetToCubicMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicFeetToCubicMeters(value, precision);
  }
}
/** Convert cubic inches to milliliters. */
@Pipe({ name: 'cubicInchesToMilliliters', standalone: true, pure: true })
export class CubicInchesToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicInchesToMilliliters(value, precision);
  }
}
/** Convert milliliters to cubic inches. */
@Pipe({ name: 'millilitersToCubicInches', standalone: true, pure: true })
export class MillilitersToCubicInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToCubicInches(value, precision);
  }
}
/** Convert cubic feet to liters. */
@Pipe({ name: 'cubicFeetToLiters', standalone: true, pure: true })
export class CubicFeetToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicFeetToLiters(value, precision);
  }
}
/** Convert liters to cubic feet. */
@Pipe({ name: 'litersToCubicFeet', standalone: true, pure: true })
export class LitersToCubicFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToCubicFeet(value, precision);
  }
}
/** Convert cubic feet to US gallons. */
@Pipe({ name: 'cubicFeetToUsGallons', standalone: true, pure: true })
export class CubicFeetToUsGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicFeetToUsGallons(value, precision);
  }
}
/** Convert US gallons to cubic feet. */
@Pipe({ name: 'usGallonsToCubicFeet', standalone: true, pure: true })
export class UsGallonsToCubicFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usGallonsToCubicFeet(value, precision);
  }
}
/** Convert cubic yards to cubic meters. */
@Pipe({ name: 'cubicYardsToCubicMeters', standalone: true, pure: true })
export class CubicYardsToCubicMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicYardsToCubicMeters(value, precision);
  }
}
/** Convert cubic meters to cubic yards. */
@Pipe({ name: 'cubicMetersToCubicYards', standalone: true, pure: true })
export class CubicMetersToCubicYardsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicMetersToCubicYards(value, precision);
  }
}
/** Convert oil barrels to liters. */
@Pipe({ name: 'oilBarrelsToLiters', standalone: true, pure: true })
export class OilBarrelsToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return oilBarrelsToLiters(value, precision);
  }
}
/** Convert liters to oil barrels. */
@Pipe({ name: 'litersToOilBarrels', standalone: true, pure: true })
export class LitersToOilBarrelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToOilBarrels(value, precision);
  }
}
/** Convert oil barrels to US gallons. */
@Pipe({ name: 'oilBarrelsToUsGallons', standalone: true, pure: true })
export class OilBarrelsToUsGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return oilBarrelsToUsGallons(value, precision);
  }
}
/** Convert US gallons to oil barrels. */
@Pipe({ name: 'usGallonsToOilBarrels', standalone: true, pure: true })
export class UsGallonsToOilBarrelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usGallonsToOilBarrels(value, precision);
  }
}
/** Convert UK gallons to US gallons. */
@Pipe({ name: 'ukGallonsToUsGallons', standalone: true, pure: true })
export class UkGallonsToUsGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ukGallonsToUsGallons(value, precision);
  }
}
/** Convert US gallons to UK gallons. */
@Pipe({ name: 'usGallonsToUkGallons', standalone: true, pure: true })
export class UsGallonsToUkGallonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usGallonsToUkGallons(value, precision);
  }
}
/** Convert UK pints to milliliters. */
@Pipe({ name: 'ukPintsToMilliliters', standalone: true, pure: true })
export class UkPintsToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ukPintsToMilliliters(value, precision);
  }
}
/** Convert milliliters to UK pints. */
@Pipe({ name: 'millilitersToUkPints', standalone: true, pure: true })
export class MillilitersToUkPintsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToUkPints(value, precision);
  }
}
/** Convert US pints to milliliters. */
@Pipe({ name: 'usPintsToMilliliters', standalone: true, pure: true })
export class UsPintsToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usPintsToMilliliters(value, precision);
  }
}
/** Convert milliliters to US pints. */
@Pipe({ name: 'millilitersToUsPints', standalone: true, pure: true })
export class MillilitersToUsPintsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToUsPints(value, precision);
  }
}
/** Convert UK fluid ounces to milliliters. */
@Pipe({ name: 'ukFluidOuncesToMilliliters', standalone: true, pure: true })
export class UkFluidOuncesToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ukFluidOuncesToMilliliters(value, precision);
  }
}
/** Convert milliliters to UK fluid ounces. */
@Pipe({ name: 'millilitersToUkFluidOunces', standalone: true, pure: true })
export class MillilitersToUkFluidOuncesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToUkFluidOunces(value, precision);
  }
}
/** Convert acre feet to cubic meters. */
@Pipe({ name: 'acreFeetToCubicMeters', standalone: true, pure: true })
export class AcreFeetToCubicMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return acreFeetToCubicMeters(value, precision);
  }
}
/** Convert cubic meters to acre feet. */
@Pipe({ name: 'cubicMetersToAcreFeet', standalone: true, pure: true })
export class CubicMetersToAcreFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicMetersToAcreFeet(value, precision);
  }
}
/** Convert US bushels to liters. */
@Pipe({ name: 'usBushelsToLiters', standalone: true, pure: true })
export class UsBushelsToLitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usBushelsToLiters(value, precision);
  }
}
/** Convert liters to US bushels. */
@Pipe({ name: 'litersToUsBushels', standalone: true, pure: true })
export class LitersToUsBushelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersToUsBushels(value, precision);
  }
}
/** Convert deciliters to milliliters. */
@Pipe({ name: 'decilitersToMilliliters', standalone: true, pure: true })
export class DecilitersToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return decilitersToMilliliters(value, precision);
  }
}
/** Convert milliliters to deciliters. */
@Pipe({ name: 'millilitersToDeciliters', standalone: true, pure: true })
export class MillilitersToDecilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToDeciliters(value, precision);
  }
}
/** Convert centiliters to milliliters. */
@Pipe({ name: 'centilitersToMilliliters', standalone: true, pure: true })
export class CentilitersToMillilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return centilitersToMilliliters(value, precision);
  }
}
/** Convert milliliters to centiliters. */
@Pipe({ name: 'millilitersToCentiliters', standalone: true, pure: true })
export class MillilitersToCentilitersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millilitersToCentiliters(value, precision);
  }
}
/** Convert miles per hour to kilometers per hour. */
@Pipe({ name: 'milesPerHourToKilometersPerHour', standalone: true, pure: true })
export class MilesPerHourToKilometersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesPerHourToKilometersPerHour(value, precision);
  }
}
/** Convert kilometers per hour to miles per hour. */
@Pipe({ name: 'kilometersPerHourToMilesPerHour', standalone: true, pure: true })
export class KilometersPerHourToMilesPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersPerHourToMilesPerHour(value, precision);
  }
}
/** Convert meters per second to kilometers per hour. */
@Pipe({
  name: 'metersPerSecondToKilometersPerHour',
  standalone: true,
  pure: true,
})
export class MetersPerSecondToKilometersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersPerSecondToKilometersPerHour(value, precision);
  }
}
/** Convert kilometers per hour to meters per second. */
@Pipe({
  name: 'kilometersPerHourToMetersPerSecond',
  standalone: true,
  pure: true,
})
export class KilometersPerHourToMetersPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersPerHourToMetersPerSecond(value, precision);
  }
}
/** Convert miles per hour to meters per second. */
@Pipe({ name: 'milesPerHourToMetersPerSecond', standalone: true, pure: true })
export class MilesPerHourToMetersPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesPerHourToMetersPerSecond(value, precision);
  }
}
/** Convert meters per second to miles per hour. */
@Pipe({ name: 'metersPerSecondToMilesPerHour', standalone: true, pure: true })
export class MetersPerSecondToMilesPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersPerSecondToMilesPerHour(value, precision);
  }
}
/** Convert knots to kilometers per hour. */
@Pipe({ name: 'knotsToKilometersPerHour', standalone: true, pure: true })
export class KnotsToKilometersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return knotsToKilometersPerHour(value, precision);
  }
}
/** Convert kilometers per hour to knots. */
@Pipe({ name: 'kilometersPerHourToKnots', standalone: true, pure: true })
export class KilometersPerHourToKnotsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersPerHourToKnots(value, precision);
  }
}
/** Convert knots to miles per hour. */
@Pipe({ name: 'knotsToMilesPerHour', standalone: true, pure: true })
export class KnotsToMilesPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return knotsToMilesPerHour(value, precision);
  }
}
/** Convert miles per hour to knots. */
@Pipe({ name: 'milesPerHourToKnots', standalone: true, pure: true })
export class MilesPerHourToKnotsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesPerHourToKnots(value, precision);
  }
}
/** Convert knots to meters per second. */
@Pipe({ name: 'knotsToMetersPerSecond', standalone: true, pure: true })
export class KnotsToMetersPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return knotsToMetersPerSecond(value, precision);
  }
}
/** Convert meters per second to knots. */
@Pipe({ name: 'metersPerSecondToKnots', standalone: true, pure: true })
export class MetersPerSecondToKnotsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersPerSecondToKnots(value, precision);
  }
}
/** Convert feet per second to meters per second. */
@Pipe({ name: 'feetPerSecondToMetersPerSecond', standalone: true, pure: true })
export class FeetPerSecondToMetersPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetPerSecondToMetersPerSecond(value, precision);
  }
}
/** Convert meters per second to feet per second. */
@Pipe({ name: 'metersPerSecondToFeetPerSecond', standalone: true, pure: true })
export class MetersPerSecondToFeetPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersPerSecondToFeetPerSecond(value, precision);
  }
}
/** Convert miles per hour to feet per second. */
@Pipe({ name: 'milesPerHourToFeetPerSecond', standalone: true, pure: true })
export class MilesPerHourToFeetPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milesPerHourToFeetPerSecond(value, precision);
  }
}
/** Convert feet per second to miles per hour. */
@Pipe({ name: 'feetPerSecondToMilesPerHour', standalone: true, pure: true })
export class FeetPerSecondToMilesPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetPerSecondToMilesPerHour(value, precision);
  }
}
/** Convert Mach (340.29 m/s, sea level at 15 °C) to kilometers per hour. */
@Pipe({ name: 'machToKilometersPerHour', standalone: true, pure: true })
export class MachToKilometersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return machToKilometersPerHour(value, precision);
  }
}
/** Convert kilometers per hour to Mach (340.29 m/s, sea level at 15 °C). */
@Pipe({ name: 'kilometersPerHourToMach', standalone: true, pure: true })
export class KilometersPerHourToMachPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersPerHourToMach(value, precision);
  }
}
/** Convert seconds to milliseconds. */
@Pipe({ name: 'secondsToMilliseconds', standalone: true, pure: true })
export class SecondsToMillisecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return secondsToMilliseconds(value, precision);
  }
}
/** Convert milliseconds to seconds. */
@Pipe({ name: 'millisecondsToSeconds', standalone: true, pure: true })
export class MillisecondsToSecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millisecondsToSeconds(value, precision);
  }
}
/** Convert minutes to seconds. */
@Pipe({ name: 'minutesToSeconds', standalone: true, pure: true })
export class MinutesToSecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return minutesToSeconds(value, precision);
  }
}
/** Convert seconds to minutes. */
@Pipe({ name: 'secondsToMinutes', standalone: true, pure: true })
export class SecondsToMinutesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return secondsToMinutes(value, precision);
  }
}
/** Convert hours to minutes. */
@Pipe({ name: 'hoursToMinutes', standalone: true, pure: true })
export class HoursToMinutesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hoursToMinutes(value, precision);
  }
}
/** Convert minutes to hours. */
@Pipe({ name: 'minutesToHours', standalone: true, pure: true })
export class MinutesToHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return minutesToHours(value, precision);
  }
}
/** Convert days to hours. */
@Pipe({ name: 'daysToHours', standalone: true, pure: true })
export class DaysToHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return daysToHours(value, precision);
  }
}
/** Convert hours to days. */
@Pipe({ name: 'hoursToDays', standalone: true, pure: true })
export class HoursToDaysPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hoursToDays(value, precision);
  }
}
/** Convert weeks to days. */
@Pipe({ name: 'weeksToDays', standalone: true, pure: true })
export class WeeksToDaysPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return weeksToDays(value, precision);
  }
}
/** Convert days to weeks. */
@Pipe({ name: 'daysToWeeks', standalone: true, pure: true })
export class DaysToWeeksPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return daysToWeeks(value, precision);
  }
}
/** Convert hours to seconds. */
@Pipe({ name: 'hoursToSeconds', standalone: true, pure: true })
export class HoursToSecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hoursToSeconds(value, precision);
  }
}
/** Convert seconds to hours. */
@Pipe({ name: 'secondsToHours', standalone: true, pure: true })
export class SecondsToHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return secondsToHours(value, precision);
  }
}
/** Convert days to seconds. */
@Pipe({ name: 'daysToSeconds', standalone: true, pure: true })
export class DaysToSecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return daysToSeconds(value, precision);
  }
}
/** Convert seconds to days. */
@Pipe({ name: 'secondsToDays', standalone: true, pure: true })
export class SecondsToDaysPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return secondsToDays(value, precision);
  }
}
/** Convert days to minutes. */
@Pipe({ name: 'daysToMinutes', standalone: true, pure: true })
export class DaysToMinutesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return daysToMinutes(value, precision);
  }
}
/** Convert minutes to days. */
@Pipe({ name: 'minutesToDays', standalone: true, pure: true })
export class MinutesToDaysPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return minutesToDays(value, precision);
  }
}
/** Convert weeks to hours. */
@Pipe({ name: 'weeksToHours', standalone: true, pure: true })
export class WeeksToHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return weeksToHours(value, precision);
  }
}
/** Convert hours to weeks. */
@Pipe({ name: 'hoursToWeeks', standalone: true, pure: true })
export class HoursToWeeksPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hoursToWeeks(value, precision);
  }
}
/** Convert average years (365.25 days) to days. */
@Pipe({ name: 'averageYearsToDays', standalone: true, pure: true })
export class AverageYearsToDaysPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return averageYearsToDays(value, precision);
  }
}
/** Convert days to average years (365.25 days). */
@Pipe({ name: 'daysToAverageYears', standalone: true, pure: true })
export class DaysToAverageYearsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return daysToAverageYears(value, precision);
  }
}
/** Convert average years (365.25 days) to weeks. */
@Pipe({ name: 'averageYearsToWeeks', standalone: true, pure: true })
export class AverageYearsToWeeksPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return averageYearsToWeeks(value, precision);
  }
}
/** Convert weeks to average years (365.25 days). */
@Pipe({ name: 'weeksToAverageYears', standalone: true, pure: true })
export class WeeksToAverageYearsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return weeksToAverageYears(value, precision);
  }
}
/** Convert average months (30.4375 days) to days. */
@Pipe({ name: 'averageMonthsToDays', standalone: true, pure: true })
export class AverageMonthsToDaysPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return averageMonthsToDays(value, precision);
  }
}
/** Convert days to average months (30.4375 days). */
@Pipe({ name: 'daysToAverageMonths', standalone: true, pure: true })
export class DaysToAverageMonthsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return daysToAverageMonths(value, precision);
  }
}
/** Convert milliseconds to microseconds. */
@Pipe({ name: 'millisecondsToMicroseconds', standalone: true, pure: true })
export class MillisecondsToMicrosecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millisecondsToMicroseconds(value, precision);
  }
}
/** Convert microseconds to milliseconds. */
@Pipe({ name: 'microsecondsToMilliseconds', standalone: true, pure: true })
export class MicrosecondsToMillisecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microsecondsToMilliseconds(value, precision);
  }
}
/** Convert microseconds to nanoseconds. */
@Pipe({ name: 'microsecondsToNanoseconds', standalone: true, pure: true })
export class MicrosecondsToNanosecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microsecondsToNanoseconds(value, precision);
  }
}
/** Convert nanoseconds to microseconds. */
@Pipe({ name: 'nanosecondsToMicroseconds', standalone: true, pure: true })
export class NanosecondsToMicrosecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nanosecondsToMicroseconds(value, precision);
  }
}
/** Convert minutes to milliseconds. */
@Pipe({ name: 'minutesToMilliseconds', standalone: true, pure: true })
export class MinutesToMillisecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return minutesToMilliseconds(value, precision);
  }
}
/** Convert milliseconds to minutes. */
@Pipe({ name: 'millisecondsToMinutes', standalone: true, pure: true })
export class MillisecondsToMinutesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millisecondsToMinutes(value, precision);
  }
}
/** Convert hours to milliseconds. */
@Pipe({ name: 'hoursToMilliseconds', standalone: true, pure: true })
export class HoursToMillisecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hoursToMilliseconds(value, precision);
  }
}
/** Convert milliseconds to hours. */
@Pipe({ name: 'millisecondsToHours', standalone: true, pure: true })
export class MillisecondsToHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millisecondsToHours(value, precision);
  }
}
/** Convert bytes to bits. */
@Pipe({ name: 'bytesToBits', standalone: true, pure: true })
export class BytesToBitsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToBits(value, precision);
  }
}
/** Convert bits to bytes. */
@Pipe({ name: 'bitsToBytes', standalone: true, pure: true })
export class BitsToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bitsToBytes(value, precision);
  }
}
/** Convert kilobytes (1000 bytes) to bytes. */
@Pipe({ name: 'kilobytesToBytes', standalone: true, pure: true })
export class KilobytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilobytesToBytes(value, precision);
  }
}
/** Convert bytes to kilobytes (1000 bytes). */
@Pipe({ name: 'bytesToKilobytes', standalone: true, pure: true })
export class BytesToKilobytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToKilobytes(value, precision);
  }
}
/** Convert megabytes (1000² bytes) to bytes. */
@Pipe({ name: 'megabytesToBytes', standalone: true, pure: true })
export class MegabytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabytesToBytes(value, precision);
  }
}
/** Convert bytes to megabytes (1000² bytes). */
@Pipe({ name: 'bytesToMegabytes', standalone: true, pure: true })
export class BytesToMegabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToMegabytes(value, precision);
  }
}
/** Convert gigabytes (1000³ bytes) to bytes. */
@Pipe({ name: 'gigabytesToBytes', standalone: true, pure: true })
export class GigabytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigabytesToBytes(value, precision);
  }
}
/** Convert bytes to gigabytes (1000³ bytes). */
@Pipe({ name: 'bytesToGigabytes', standalone: true, pure: true })
export class BytesToGigabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToGigabytes(value, precision);
  }
}
/** Convert terabytes (1000⁴ bytes) to bytes. */
@Pipe({ name: 'terabytesToBytes', standalone: true, pure: true })
export class TerabytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return terabytesToBytes(value, precision);
  }
}
/** Convert bytes to terabytes (1000⁴ bytes). */
@Pipe({ name: 'bytesToTerabytes', standalone: true, pure: true })
export class BytesToTerabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToTerabytes(value, precision);
  }
}
/** Convert megabytes (1000² bytes) to kilobytes (1000 bytes). */
@Pipe({ name: 'megabytesToKilobytes', standalone: true, pure: true })
export class MegabytesToKilobytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabytesToKilobytes(value, precision);
  }
}
/** Convert kilobytes (1000 bytes) to megabytes (1000² bytes). */
@Pipe({ name: 'kilobytesToMegabytes', standalone: true, pure: true })
export class KilobytesToMegabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilobytesToMegabytes(value, precision);
  }
}
/** Convert gigabytes (1000³ bytes) to megabytes (1000² bytes). */
@Pipe({ name: 'gigabytesToMegabytes', standalone: true, pure: true })
export class GigabytesToMegabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigabytesToMegabytes(value, precision);
  }
}
/** Convert megabytes (1000² bytes) to gigabytes (1000³ bytes). */
@Pipe({ name: 'megabytesToGigabytes', standalone: true, pure: true })
export class MegabytesToGigabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabytesToGigabytes(value, precision);
  }
}
/** Convert terabytes (1000⁴ bytes) to gigabytes (1000³ bytes). */
@Pipe({ name: 'terabytesToGigabytes', standalone: true, pure: true })
export class TerabytesToGigabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return terabytesToGigabytes(value, precision);
  }
}
/** Convert gigabytes (1000³ bytes) to terabytes (1000⁴ bytes). */
@Pipe({ name: 'gigabytesToTerabytes', standalone: true, pure: true })
export class GigabytesToTerabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigabytesToTerabytes(value, precision);
  }
}
/** Convert petabytes to terabytes (1000⁴ bytes). */
@Pipe({ name: 'petabytesToTerabytes', standalone: true, pure: true })
export class PetabytesToTerabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return petabytesToTerabytes(value, precision);
  }
}
/** Convert terabytes (1000⁴ bytes) to petabytes. */
@Pipe({ name: 'terabytesToPetabytes', standalone: true, pure: true })
export class TerabytesToPetabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return terabytesToPetabytes(value, precision);
  }
}
/** Convert kibibytes (1024 bytes) to bytes. */
@Pipe({ name: 'kibibytesToBytes', standalone: true, pure: true })
export class KibibytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kibibytesToBytes(value, precision);
  }
}
/** Convert bytes to kibibytes (1024 bytes). */
@Pipe({ name: 'bytesToKibibytes', standalone: true, pure: true })
export class BytesToKibibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToKibibytes(value, precision);
  }
}
/** Convert mebibytes (1024² bytes) to bytes. */
@Pipe({ name: 'mebibytesToBytes', standalone: true, pure: true })
export class MebibytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return mebibytesToBytes(value, precision);
  }
}
/** Convert bytes to mebibytes (1024² bytes). */
@Pipe({ name: 'bytesToMebibytes', standalone: true, pure: true })
export class BytesToMebibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToMebibytes(value, precision);
  }
}
/** Convert gibibytes (1024³ bytes) to bytes. */
@Pipe({ name: 'gibibytesToBytes', standalone: true, pure: true })
export class GibibytesToBytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gibibytesToBytes(value, precision);
  }
}
/** Convert bytes to gibibytes (1024³ bytes). */
@Pipe({ name: 'bytesToGibibytes', standalone: true, pure: true })
export class BytesToGibibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bytesToGibibytes(value, precision);
  }
}
/** Convert mebibytes (1024² bytes) to kibibytes (1024 bytes). */
@Pipe({ name: 'mebibytesToKibibytes', standalone: true, pure: true })
export class MebibytesToKibibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return mebibytesToKibibytes(value, precision);
  }
}
/** Convert kibibytes (1024 bytes) to mebibytes (1024² bytes). */
@Pipe({ name: 'kibibytesToMebibytes', standalone: true, pure: true })
export class KibibytesToMebibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kibibytesToMebibytes(value, precision);
  }
}
/** Convert gibibytes (1024³ bytes) to mebibytes (1024² bytes). */
@Pipe({ name: 'gibibytesToMebibytes', standalone: true, pure: true })
export class GibibytesToMebibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gibibytesToMebibytes(value, precision);
  }
}
/** Convert mebibytes (1024² bytes) to gibibytes (1024³ bytes). */
@Pipe({ name: 'mebibytesToGibibytes', standalone: true, pure: true })
export class MebibytesToGibibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return mebibytesToGibibytes(value, precision);
  }
}
/** Convert tebibytes (1024⁴ bytes) to gibibytes (1024³ bytes). */
@Pipe({ name: 'tebibytesToGibibytes', standalone: true, pure: true })
export class TebibytesToGibibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tebibytesToGibibytes(value, precision);
  }
}
/** Convert gibibytes (1024³ bytes) to tebibytes (1024⁴ bytes). */
@Pipe({ name: 'gibibytesToTebibytes', standalone: true, pure: true })
export class GibibytesToTebibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gibibytesToTebibytes(value, precision);
  }
}
/** Convert mebibytes (1024² bytes) to megabytes (1000² bytes). */
@Pipe({ name: 'mebibytesToMegabytes', standalone: true, pure: true })
export class MebibytesToMegabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return mebibytesToMegabytes(value, precision);
  }
}
/** Convert megabytes (1000² bytes) to mebibytes (1024² bytes). */
@Pipe({ name: 'megabytesToMebibytes', standalone: true, pure: true })
export class MegabytesToMebibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabytesToMebibytes(value, precision);
  }
}
/** Convert gibibytes (1024³ bytes) to gigabytes (1000³ bytes). */
@Pipe({ name: 'gibibytesToGigabytes', standalone: true, pure: true })
export class GibibytesToGigabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gibibytesToGigabytes(value, precision);
  }
}
/** Convert gigabytes (1000³ bytes) to gibibytes (1024³ bytes). */
@Pipe({ name: 'gigabytesToGibibytes', standalone: true, pure: true })
export class GigabytesToGibibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigabytesToGibibytes(value, precision);
  }
}
/** Convert tebibytes (1024⁴ bytes) to terabytes (1000⁴ bytes). */
@Pipe({ name: 'tebibytesToTerabytes', standalone: true, pure: true })
export class TebibytesToTerabytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tebibytesToTerabytes(value, precision);
  }
}
/** Convert terabytes (1000⁴ bytes) to tebibytes (1024⁴ bytes). */
@Pipe({ name: 'terabytesToTebibytes', standalone: true, pure: true })
export class TerabytesToTebibytesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return terabytesToTebibytes(value, precision);
  }
}
/** Convert megabytes per second to megabits per second. */
@Pipe({
  name: 'megabytesPerSecondToMegabitsPerSecond',
  standalone: true,
  pure: true,
})
export class MegabytesPerSecondToMegabitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabytesPerSecondToMegabitsPerSecond(value, precision);
  }
}
/** Convert megabits per second to megabytes per second. */
@Pipe({
  name: 'megabitsPerSecondToMegabytesPerSecond',
  standalone: true,
  pure: true,
})
export class MegabitsPerSecondToMegabytesPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabitsPerSecondToMegabytesPerSecond(value, precision);
  }
}
/** Convert megabits per second to kilobits per second. */
@Pipe({
  name: 'megabitsPerSecondToKilobitsPerSecond',
  standalone: true,
  pure: true,
})
export class MegabitsPerSecondToKilobitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabitsPerSecondToKilobitsPerSecond(value, precision);
  }
}
/** Convert kilobits per second to megabits per second. */
@Pipe({
  name: 'kilobitsPerSecondToMegabitsPerSecond',
  standalone: true,
  pure: true,
})
export class KilobitsPerSecondToMegabitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilobitsPerSecondToMegabitsPerSecond(value, precision);
  }
}
/** Convert gigabits per second to megabits per second. */
@Pipe({
  name: 'gigabitsPerSecondToMegabitsPerSecond',
  standalone: true,
  pure: true,
})
export class GigabitsPerSecondToMegabitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigabitsPerSecondToMegabitsPerSecond(value, precision);
  }
}
/** Convert megabits per second to gigabits per second. */
@Pipe({
  name: 'megabitsPerSecondToGigabitsPerSecond',
  standalone: true,
  pure: true,
})
export class MegabitsPerSecondToGigabitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabitsPerSecondToGigabitsPerSecond(value, precision);
  }
}
/** Convert megabits per second to bits per second. */
@Pipe({
  name: 'megabitsPerSecondToBitsPerSecond',
  standalone: true,
  pure: true,
})
export class MegabitsPerSecondToBitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabitsPerSecondToBitsPerSecond(value, precision);
  }
}
/** Convert bits per second to megabits per second. */
@Pipe({
  name: 'bitsPerSecondToMegabitsPerSecond',
  standalone: true,
  pure: true,
})
export class BitsPerSecondToMegabitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return bitsPerSecondToMegabitsPerSecond(value, precision);
  }
}
/** Convert mebibytes per second to megabits per second. */
@Pipe({
  name: 'mebibytesPerSecondToMegabitsPerSecond',
  standalone: true,
  pure: true,
})
export class MebibytesPerSecondToMegabitsPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return mebibytesPerSecondToMegabitsPerSecond(value, precision);
  }
}
/** Convert megabits per second to mebibytes per second. */
@Pipe({
  name: 'megabitsPerSecondToMebibytesPerSecond',
  standalone: true,
  pure: true,
})
export class MegabitsPerSecondToMebibytesPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megabitsPerSecondToMebibytesPerSecond(value, precision);
  }
}
/** Convert calories to joules. */
@Pipe({ name: 'caloriesToJoules', standalone: true, pure: true })
export class CaloriesToJoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return caloriesToJoules(value, precision);
  }
}
/** Convert joules to calories. */
@Pipe({ name: 'joulesToCalories', standalone: true, pure: true })
export class JoulesToCaloriesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return joulesToCalories(value, precision);
  }
}
/** Convert kilocalories to kilojoules. */
@Pipe({ name: 'kilocaloriesToKilojoules', standalone: true, pure: true })
export class KilocaloriesToKilojoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilocaloriesToKilojoules(value, precision);
  }
}
/** Convert kilojoules to kilocalories. */
@Pipe({ name: 'kilojoulesToKilocalories', standalone: true, pure: true })
export class KilojoulesToKilocaloriesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilojoulesToKilocalories(value, precision);
  }
}
/** Convert kilojoules to joules. */
@Pipe({ name: 'kilojoulesToJoules', standalone: true, pure: true })
export class KilojoulesToJoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilojoulesToJoules(value, precision);
  }
}
/** Convert joules to kilojoules. */
@Pipe({ name: 'joulesToKilojoules', standalone: true, pure: true })
export class JoulesToKilojoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return joulesToKilojoules(value, precision);
  }
}
/** Convert kilowatt hours to megajoules. */
@Pipe({ name: 'kilowattHoursToMegajoules', standalone: true, pure: true })
export class KilowattHoursToMegajoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattHoursToMegajoules(value, precision);
  }
}
/** Convert megajoules to kilowatt hours. */
@Pipe({ name: 'megajoulesToKilowattHours', standalone: true, pure: true })
export class MegajoulesToKilowattHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megajoulesToKilowattHours(value, precision);
  }
}
/** Convert watt hours to joules. */
@Pipe({ name: 'wattHoursToJoules', standalone: true, pure: true })
export class WattHoursToJoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return wattHoursToJoules(value, precision);
  }
}
/** Convert joules to watt hours. */
@Pipe({ name: 'joulesToWattHours', standalone: true, pure: true })
export class JoulesToWattHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return joulesToWattHours(value, precision);
  }
}
/** Convert BTU to joules. */
@Pipe({ name: 'btusToJoules', standalone: true, pure: true })
export class BtusToJoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return btusToJoules(value, precision);
  }
}
/** Convert joules to BTU. */
@Pipe({ name: 'joulesToBtus', standalone: true, pure: true })
export class JoulesToBtusPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return joulesToBtus(value, precision);
  }
}
/** Convert kilowatt hours to BTU. */
@Pipe({ name: 'kilowattHoursToBtus', standalone: true, pure: true })
export class KilowattHoursToBtusPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattHoursToBtus(value, precision);
  }
}
/** Convert BTU to kilowatt hours. */
@Pipe({ name: 'btusToKilowattHours', standalone: true, pure: true })
export class BtusToKilowattHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return btusToKilowattHours(value, precision);
  }
}
/** Convert electronvolts to joules. */
@Pipe({ name: 'electronvoltsToJoules', standalone: true, pure: true })
export class ElectronvoltsToJoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return electronvoltsToJoules(value, precision);
  }
}
/** Convert joules to electronvolts. */
@Pipe({ name: 'joulesToElectronvolts', standalone: true, pure: true })
export class JoulesToElectronvoltsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return joulesToElectronvolts(value, precision);
  }
}
/** Convert foot pounds to joules. */
@Pipe({ name: 'footPoundsToJoules', standalone: true, pure: true })
export class FootPoundsToJoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return footPoundsToJoules(value, precision);
  }
}
/** Convert joules to foot pounds. */
@Pipe({ name: 'joulesToFootPounds', standalone: true, pure: true })
export class JoulesToFootPoundsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return joulesToFootPounds(value, precision);
  }
}
/** Convert therms to kilowatt hours. */
@Pipe({ name: 'thermsToKilowattHours', standalone: true, pure: true })
export class ThermsToKilowattHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return thermsToKilowattHours(value, precision);
  }
}
/** Convert kilowatt hours to therms. */
@Pipe({ name: 'kilowattHoursToTherms', standalone: true, pure: true })
export class KilowattHoursToThermsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattHoursToTherms(value, precision);
  }
}
/** Convert kilowatt hours to kilocalories. */
@Pipe({ name: 'kilowattHoursToKilocalories', standalone: true, pure: true })
export class KilowattHoursToKilocaloriesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattHoursToKilocalories(value, precision);
  }
}
/** Convert kilocalories to kilowatt hours. */
@Pipe({ name: 'kilocaloriesToKilowattHours', standalone: true, pure: true })
export class KilocaloriesToKilowattHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilocaloriesToKilowattHours(value, precision);
  }
}
/** Convert tons of TNT to gigajoules. */
@Pipe({ name: 'tonsOfTntToGigajoules', standalone: true, pure: true })
export class TonsOfTntToGigajoulesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return tonsOfTntToGigajoules(value, precision);
  }
}
/** Convert gigajoules to tons of TNT. */
@Pipe({ name: 'gigajoulesToTonsOfTnt', standalone: true, pure: true })
export class GigajoulesToTonsOfTntPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigajoulesToTonsOfTnt(value, precision);
  }
}
/** Convert kilowatts to watts. */
@Pipe({ name: 'kilowattsToWatts', standalone: true, pure: true })
export class KilowattsToWattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattsToWatts(value, precision);
  }
}
/** Convert watts to kilowatts. */
@Pipe({ name: 'wattsToKilowatts', standalone: true, pure: true })
export class WattsToKilowattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return wattsToKilowatts(value, precision);
  }
}
/** Convert kilowatts to mechanical horsepower. */
@Pipe({ name: 'kilowattsToHorsepower', standalone: true, pure: true })
export class KilowattsToHorsepowerPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattsToHorsepower(value, precision);
  }
}
/** Convert mechanical horsepower to kilowatts. */
@Pipe({ name: 'horsepowerToKilowatts', standalone: true, pure: true })
export class HorsepowerToKilowattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return horsepowerToKilowatts(value, precision);
  }
}
/** Convert mechanical horsepower to watts. */
@Pipe({ name: 'horsepowerToWatts', standalone: true, pure: true })
export class HorsepowerToWattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return horsepowerToWatts(value, precision);
  }
}
/** Convert watts to mechanical horsepower. */
@Pipe({ name: 'wattsToHorsepower', standalone: true, pure: true })
export class WattsToHorsepowerPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return wattsToHorsepower(value, precision);
  }
}
/** Convert megawatts to kilowatts. */
@Pipe({ name: 'megawattsToKilowatts', standalone: true, pure: true })
export class MegawattsToKilowattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megawattsToKilowatts(value, precision);
  }
}
/** Convert kilowatts to megawatts. */
@Pipe({ name: 'kilowattsToMegawatts', standalone: true, pure: true })
export class KilowattsToMegawattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattsToMegawatts(value, precision);
  }
}
/** Convert metric horsepower to kilowatts. */
@Pipe({ name: 'metricHorsepowerToKilowatts', standalone: true, pure: true })
export class MetricHorsepowerToKilowattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metricHorsepowerToKilowatts(value, precision);
  }
}
/** Convert kilowatts to metric horsepower. */
@Pipe({ name: 'kilowattsToMetricHorsepower', standalone: true, pure: true })
export class KilowattsToMetricHorsepowerPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattsToMetricHorsepower(value, precision);
  }
}
/** Convert mechanical horsepower to metric horsepower. */
@Pipe({ name: 'horsepowerToMetricHorsepower', standalone: true, pure: true })
export class HorsepowerToMetricHorsepowerPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return horsepowerToMetricHorsepower(value, precision);
  }
}
/** Convert metric horsepower to mechanical horsepower. */
@Pipe({ name: 'metricHorsepowerToHorsepower', standalone: true, pure: true })
export class MetricHorsepowerToHorsepowerPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metricHorsepowerToHorsepower(value, precision);
  }
}
/** Convert watts to BTU per hour. */
@Pipe({ name: 'wattsToBtusPerHour', standalone: true, pure: true })
export class WattsToBtusPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return wattsToBtusPerHour(value, precision);
  }
}
/** Convert BTU per hour to watts. */
@Pipe({ name: 'btusPerHourToWatts', standalone: true, pure: true })
export class BtusPerHourToWattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return btusPerHourToWatts(value, precision);
  }
}
/** Convert refrigeration tons to kilowatts. */
@Pipe({ name: 'refrigerationTonsToKilowatts', standalone: true, pure: true })
export class RefrigerationTonsToKilowattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return refrigerationTonsToKilowatts(value, precision);
  }
}
/** Convert kilowatts to refrigeration tons. */
@Pipe({ name: 'kilowattsToRefrigerationTons', standalone: true, pure: true })
export class KilowattsToRefrigerationTonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattsToRefrigerationTons(value, precision);
  }
}
/** Convert kilowatts to BTU per hour. */
@Pipe({ name: 'kilowattsToBtusPerHour', standalone: true, pure: true })
export class KilowattsToBtusPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilowattsToBtusPerHour(value, precision);
  }
}
/** Convert BTU per hour to kilowatts. */
@Pipe({ name: 'btusPerHourToKilowatts', standalone: true, pure: true })
export class BtusPerHourToKilowattsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return btusPerHourToKilowatts(value, precision);
  }
}
/** Convert kilopascals to pascals. */
@Pipe({ name: 'kilopascalsToPascals', standalone: true, pure: true })
export class KilopascalsToPascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilopascalsToPascals(value, precision);
  }
}
/** Convert pascals to kilopascals. */
@Pipe({ name: 'pascalsToKilopascals', standalone: true, pure: true })
export class PascalsToKilopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return pascalsToKilopascals(value, precision);
  }
}
/** Convert psi to kilopascals. */
@Pipe({ name: 'psiToKilopascals', standalone: true, pure: true })
export class PsiToKilopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return psiToKilopascals(value, precision);
  }
}
/** Convert kilopascals to psi. */
@Pipe({ name: 'kilopascalsToPsi', standalone: true, pure: true })
export class KilopascalsToPsiPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilopascalsToPsi(value, precision);
  }
}
/** Convert bars to psi. */
@Pipe({ name: 'barsToPsi', standalone: true, pure: true })
export class BarsToPsiPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return barsToPsi(value, precision);
  }
}
/** Convert psi to bars. */
@Pipe({ name: 'psiToBars', standalone: true, pure: true })
export class PsiToBarsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return psiToBars(value, precision);
  }
}
/** Convert bars to kilopascals. */
@Pipe({ name: 'barsToKilopascals', standalone: true, pure: true })
export class BarsToKilopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return barsToKilopascals(value, precision);
  }
}
/** Convert kilopascals to bars. */
@Pipe({ name: 'kilopascalsToBars', standalone: true, pure: true })
export class KilopascalsToBarsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilopascalsToBars(value, precision);
  }
}
/** Convert atmospheres to kilopascals. */
@Pipe({ name: 'atmospheresToKilopascals', standalone: true, pure: true })
export class AtmospheresToKilopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return atmospheresToKilopascals(value, precision);
  }
}
/** Convert kilopascals to atmospheres. */
@Pipe({ name: 'kilopascalsToAtmospheres', standalone: true, pure: true })
export class KilopascalsToAtmospheresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilopascalsToAtmospheres(value, precision);
  }
}
/** Convert atmospheres to psi. */
@Pipe({ name: 'atmospheresToPsi', standalone: true, pure: true })
export class AtmospheresToPsiPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return atmospheresToPsi(value, precision);
  }
}
/** Convert psi to atmospheres. */
@Pipe({ name: 'psiToAtmospheres', standalone: true, pure: true })
export class PsiToAtmospheresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return psiToAtmospheres(value, precision);
  }
}
/** Convert atmospheres to bars. */
@Pipe({ name: 'atmospheresToBars', standalone: true, pure: true })
export class AtmospheresToBarsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return atmospheresToBars(value, precision);
  }
}
/** Convert bars to atmospheres. */
@Pipe({ name: 'barsToAtmospheres', standalone: true, pure: true })
export class BarsToAtmospheresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return barsToAtmospheres(value, precision);
  }
}
/** Convert millimeters of mercury to kilopascals. */
@Pipe({
  name: 'millimetersOfMercuryToKilopascals',
  standalone: true,
  pure: true,
})
export class MillimetersOfMercuryToKilopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersOfMercuryToKilopascals(value, precision);
  }
}
/** Convert kilopascals to millimeters of mercury. */
@Pipe({
  name: 'kilopascalsToMillimetersOfMercury',
  standalone: true,
  pure: true,
})
export class KilopascalsToMillimetersOfMercuryPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilopascalsToMillimetersOfMercury(value, precision);
  }
}
/** Convert inches of mercury to hectopascals. */
@Pipe({ name: 'inchesOfMercuryToHectopascals', standalone: true, pure: true })
export class InchesOfMercuryToHectopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return inchesOfMercuryToHectopascals(value, precision);
  }
}
/** Convert hectopascals to inches of mercury. */
@Pipe({ name: 'hectopascalsToInchesOfMercury', standalone: true, pure: true })
export class HectopascalsToInchesOfMercuryPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hectopascalsToInchesOfMercury(value, precision);
  }
}
/** Convert hectopascals to millimeters of mercury. */
@Pipe({
  name: 'hectopascalsToMillimetersOfMercury',
  standalone: true,
  pure: true,
})
export class HectopascalsToMillimetersOfMercuryPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hectopascalsToMillimetersOfMercury(value, precision);
  }
}
/** Convert millimeters of mercury to hectopascals. */
@Pipe({
  name: 'millimetersOfMercuryToHectopascals',
  standalone: true,
  pure: true,
})
export class MillimetersOfMercuryToHectopascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millimetersOfMercuryToHectopascals(value, precision);
  }
}
/** Convert torr to pascals. */
@Pipe({ name: 'torrToPascals', standalone: true, pure: true })
export class TorrToPascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return torrToPascals(value, precision);
  }
}
/** Convert pascals to torr. */
@Pipe({ name: 'pascalsToTorr', standalone: true, pure: true })
export class PascalsToTorrPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return pascalsToTorr(value, precision);
  }
}
/** Convert megapascals to psi. */
@Pipe({ name: 'megapascalsToPsi', standalone: true, pure: true })
export class MegapascalsToPsiPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megapascalsToPsi(value, precision);
  }
}
/** Convert psi to megapascals. */
@Pipe({ name: 'psiToMegapascals', standalone: true, pure: true })
export class PsiToMegapascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return psiToMegapascals(value, precision);
  }
}
/** Convert megapascals to bars. */
@Pipe({ name: 'megapascalsToBars', standalone: true, pure: true })
export class MegapascalsToBarsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megapascalsToBars(value, precision);
  }
}
/** Convert bars to megapascals. */
@Pipe({ name: 'barsToMegapascals', standalone: true, pure: true })
export class BarsToMegapascalsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return barsToMegapascals(value, precision);
  }
}
/** Convert atmospheres to torr. */
@Pipe({ name: 'atmospheresToTorr', standalone: true, pure: true })
export class AtmospheresToTorrPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return atmospheresToTorr(value, precision);
  }
}
/** Convert torr to atmospheres. */
@Pipe({ name: 'torrToAtmospheres', standalone: true, pure: true })
export class TorrToAtmospheresPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return torrToAtmospheres(value, precision);
  }
}
/** Convert degrees to radians. */
@Pipe({ name: 'degreesToRadians', standalone: true, pure: true })
export class DegreesToRadiansPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return degreesToRadians(value, precision);
  }
}
/** Convert radians to degrees. */
@Pipe({ name: 'radiansToDegrees', standalone: true, pure: true })
export class RadiansToDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return radiansToDegrees(value, precision);
  }
}
/** Convert degrees to gradians. */
@Pipe({ name: 'degreesToGradians', standalone: true, pure: true })
export class DegreesToGradiansPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return degreesToGradians(value, precision);
  }
}
/** Convert gradians to degrees. */
@Pipe({ name: 'gradiansToDegrees', standalone: true, pure: true })
export class GradiansToDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gradiansToDegrees(value, precision);
  }
}
/** Convert radians to gradians. */
@Pipe({ name: 'radiansToGradians', standalone: true, pure: true })
export class RadiansToGradiansPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return radiansToGradians(value, precision);
  }
}
/** Convert gradians to radians. */
@Pipe({ name: 'gradiansToRadians', standalone: true, pure: true })
export class GradiansToRadiansPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gradiansToRadians(value, precision);
  }
}
/** Convert turns to degrees. */
@Pipe({ name: 'turnsToDegrees', standalone: true, pure: true })
export class TurnsToDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return turnsToDegrees(value, precision);
  }
}
/** Convert degrees to turns. */
@Pipe({ name: 'degreesToTurns', standalone: true, pure: true })
export class DegreesToTurnsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return degreesToTurns(value, precision);
  }
}
/** Convert degrees to arcminutes. */
@Pipe({ name: 'degreesToArcminutes', standalone: true, pure: true })
export class DegreesToArcminutesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return degreesToArcminutes(value, precision);
  }
}
/** Convert arcminutes to degrees. */
@Pipe({ name: 'arcminutesToDegrees', standalone: true, pure: true })
export class ArcminutesToDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return arcminutesToDegrees(value, precision);
  }
}
/** Convert degrees to arcseconds. */
@Pipe({ name: 'degreesToArcseconds', standalone: true, pure: true })
export class DegreesToArcsecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return degreesToArcseconds(value, precision);
  }
}
/** Convert arcseconds to degrees. */
@Pipe({ name: 'arcsecondsToDegrees', standalone: true, pure: true })
export class ArcsecondsToDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return arcsecondsToDegrees(value, precision);
  }
}
/** Convert arcminutes to arcseconds. */
@Pipe({ name: 'arcminutesToArcseconds', standalone: true, pure: true })
export class ArcminutesToArcsecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return arcminutesToArcseconds(value, precision);
  }
}
/** Convert arcseconds to arcminutes. */
@Pipe({ name: 'arcsecondsToArcminutes', standalone: true, pure: true })
export class ArcsecondsToArcminutesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return arcsecondsToArcminutes(value, precision);
  }
}
/** Convert degrees to milliradians. */
@Pipe({ name: 'degreesToMilliradians', standalone: true, pure: true })
export class DegreesToMilliradiansPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return degreesToMilliradians(value, precision);
  }
}
/** Convert milliradians to degrees. */
@Pipe({ name: 'milliradiansToDegrees', standalone: true, pure: true })
export class MilliradiansToDegreesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milliradiansToDegrees(value, precision);
  }
}
/** Convert turns to radians. */
@Pipe({ name: 'turnsToRadians', standalone: true, pure: true })
export class TurnsToRadiansPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return turnsToRadians(value, precision);
  }
}
/** Convert radians to turns. */
@Pipe({ name: 'radiansToTurns', standalone: true, pure: true })
export class RadiansToTurnsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return radiansToTurns(value, precision);
  }
}
/** Convert kilohertz to hertz. */
@Pipe({ name: 'kilohertzToHertz', standalone: true, pure: true })
export class KilohertzToHertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilohertzToHertz(value, precision);
  }
}
/** Convert hertz to kilohertz. */
@Pipe({ name: 'hertzToKilohertz', standalone: true, pure: true })
export class HertzToKilohertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hertzToKilohertz(value, precision);
  }
}
/** Convert megahertz to kilohertz. */
@Pipe({ name: 'megahertzToKilohertz', standalone: true, pure: true })
export class MegahertzToKilohertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megahertzToKilohertz(value, precision);
  }
}
/** Convert kilohertz to megahertz. */
@Pipe({ name: 'kilohertzToMegahertz', standalone: true, pure: true })
export class KilohertzToMegahertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilohertzToMegahertz(value, precision);
  }
}
/** Convert gigahertz to megahertz. */
@Pipe({ name: 'gigahertzToMegahertz', standalone: true, pure: true })
export class GigahertzToMegahertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gigahertzToMegahertz(value, precision);
  }
}
/** Convert megahertz to gigahertz. */
@Pipe({ name: 'megahertzToGigahertz', standalone: true, pure: true })
export class MegahertzToGigahertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megahertzToGigahertz(value, precision);
  }
}
/** Convert hertz to revolutions per minute. */
@Pipe({ name: 'hertzToRevolutionsPerMinute', standalone: true, pure: true })
export class HertzToRevolutionsPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hertzToRevolutionsPerMinute(value, precision);
  }
}
/** Convert revolutions per minute to hertz. */
@Pipe({ name: 'revolutionsPerMinuteToHertz', standalone: true, pure: true })
export class RevolutionsPerMinuteToHertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return revolutionsPerMinuteToHertz(value, precision);
  }
}
/** Convert radians per second to revolutions per minute. */
@Pipe({
  name: 'radiansPerSecondToRevolutionsPerMinute',
  standalone: true,
  pure: true,
})
export class RadiansPerSecondToRevolutionsPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return radiansPerSecondToRevolutionsPerMinute(value, precision);
  }
}
/** Convert revolutions per minute to radians per second. */
@Pipe({
  name: 'revolutionsPerMinuteToRadiansPerSecond',
  standalone: true,
  pure: true,
})
export class RevolutionsPerMinuteToRadiansPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return revolutionsPerMinuteToRadiansPerSecond(value, precision);
  }
}
/** Convert hertz to radians per second. */
@Pipe({ name: 'hertzToRadiansPerSecond', standalone: true, pure: true })
export class HertzToRadiansPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hertzToRadiansPerSecond(value, precision);
  }
}
/** Convert radians per second to hertz. */
@Pipe({ name: 'radiansPerSecondToHertz', standalone: true, pure: true })
export class RadiansPerSecondToHertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return radiansPerSecondToHertz(value, precision);
  }
}
/** Convert hertz to beats per minute. */
@Pipe({ name: 'hertzToBeatsPerMinute', standalone: true, pure: true })
export class HertzToBeatsPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hertzToBeatsPerMinute(value, precision);
  }
}
/** Convert beats per minute to hertz. */
@Pipe({ name: 'beatsPerMinuteToHertz', standalone: true, pure: true })
export class BeatsPerMinuteToHertzPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return beatsPerMinuteToHertz(value, precision);
  }
}
/** Convert pounds force to newtons. */
@Pipe({ name: 'poundsForceToNewtons', standalone: true, pure: true })
export class PoundsForceToNewtonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsForceToNewtons(value, precision);
  }
}
/** Convert newtons to pounds force. */
@Pipe({ name: 'newtonsToPoundsForce', standalone: true, pure: true })
export class NewtonsToPoundsForcePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonsToPoundsForce(value, precision);
  }
}
/** Convert kilograms force to newtons. */
@Pipe({ name: 'kilogramsForceToNewtons', standalone: true, pure: true })
export class KilogramsForceToNewtonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsForceToNewtons(value, precision);
  }
}
/** Convert newtons to kilograms force. */
@Pipe({ name: 'newtonsToKilogramsForce', standalone: true, pure: true })
export class NewtonsToKilogramsForcePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonsToKilogramsForce(value, precision);
  }
}
/** Convert kilonewtons to newtons. */
@Pipe({ name: 'kilonewtonsToNewtons', standalone: true, pure: true })
export class KilonewtonsToNewtonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilonewtonsToNewtons(value, precision);
  }
}
/** Convert newtons to kilonewtons. */
@Pipe({ name: 'newtonsToKilonewtons', standalone: true, pure: true })
export class NewtonsToKilonewtonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonsToKilonewtons(value, precision);
  }
}
/** Convert newtons to dynes. */
@Pipe({ name: 'newtonsToDynes', standalone: true, pure: true })
export class NewtonsToDynesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonsToDynes(value, precision);
  }
}
/** Convert dynes to newtons. */
@Pipe({ name: 'dynesToNewtons', standalone: true, pure: true })
export class DynesToNewtonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return dynesToNewtons(value, precision);
  }
}
/** Convert kilograms force to pounds force. */
@Pipe({ name: 'kilogramsForceToPoundsForce', standalone: true, pure: true })
export class KilogramsForceToPoundsForcePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsForceToPoundsForce(value, precision);
  }
}
/** Convert pounds force to kilograms force. */
@Pipe({ name: 'poundsForceToKilogramsForce', standalone: true, pure: true })
export class PoundsForceToKilogramsForcePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsForceToKilogramsForce(value, precision);
  }
}
/** Convert kilonewtons to pounds force. */
@Pipe({ name: 'kilonewtonsToPoundsForce', standalone: true, pure: true })
export class KilonewtonsToPoundsForcePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilonewtonsToPoundsForce(value, precision);
  }
}
/** Convert pounds force to kilonewtons. */
@Pipe({ name: 'poundsForceToKilonewtons', standalone: true, pure: true })
export class PoundsForceToKilonewtonsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsForceToKilonewtons(value, precision);
  }
}
/** Convert pound feet to newton meters. */
@Pipe({ name: 'poundFeetToNewtonMeters', standalone: true, pure: true })
export class PoundFeetToNewtonMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundFeetToNewtonMeters(value, precision);
  }
}
/** Convert newton meters to pound feet. */
@Pipe({ name: 'newtonMetersToPoundFeet', standalone: true, pure: true })
export class NewtonMetersToPoundFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonMetersToPoundFeet(value, precision);
  }
}
/** Convert newton meters to pound inches. */
@Pipe({ name: 'newtonMetersToPoundInches', standalone: true, pure: true })
export class NewtonMetersToPoundInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonMetersToPoundInches(value, precision);
  }
}
/** Convert pound inches to newton meters. */
@Pipe({ name: 'poundInchesToNewtonMeters', standalone: true, pure: true })
export class PoundInchesToNewtonMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundInchesToNewtonMeters(value, precision);
  }
}
/** Convert newton meters to kilogram force centimeters. */
@Pipe({
  name: 'newtonMetersToKilogramForceCentimeters',
  standalone: true,
  pure: true,
})
export class NewtonMetersToKilogramForceCentimetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return newtonMetersToKilogramForceCentimeters(value, precision);
  }
}
/** Convert kilogram force centimeters to newton meters. */
@Pipe({
  name: 'kilogramForceCentimetersToNewtonMeters',
  standalone: true,
  pure: true,
})
export class KilogramForceCentimetersToNewtonMetersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramForceCentimetersToNewtonMeters(value, precision);
  }
}
/** Convert pound feet to pound inches. */
@Pipe({ name: 'poundFeetToPoundInches', standalone: true, pure: true })
export class PoundFeetToPoundInchesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundFeetToPoundInches(value, precision);
  }
}
/** Convert pound inches to pound feet. */
@Pipe({ name: 'poundInchesToPoundFeet', standalone: true, pure: true })
export class PoundInchesToPoundFeetPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundInchesToPoundFeet(value, precision);
  }
}
/** Convert grams per cubic centimeter to kilograms per cubic meter. */
@Pipe({
  name: 'gramsPerCubicCentimeterToKilogramsPerCubicMeter',
  standalone: true,
  pure: true,
})
export class GramsPerCubicCentimeterToKilogramsPerCubicMeterPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsPerCubicCentimeterToKilogramsPerCubicMeter(value, precision);
  }
}
/** Convert kilograms per cubic meter to grams per cubic centimeter. */
@Pipe({
  name: 'kilogramsPerCubicMeterToGramsPerCubicCentimeter',
  standalone: true,
  pure: true,
})
export class KilogramsPerCubicMeterToGramsPerCubicCentimeterPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsPerCubicMeterToGramsPerCubicCentimeter(value, precision);
  }
}
/** Convert pounds per cubic foot to kilograms per cubic meter. */
@Pipe({
  name: 'poundsPerCubicFootToKilogramsPerCubicMeter',
  standalone: true,
  pure: true,
})
export class PoundsPerCubicFootToKilogramsPerCubicMeterPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsPerCubicFootToKilogramsPerCubicMeter(value, precision);
  }
}
/** Convert kilograms per cubic meter to pounds per cubic foot. */
@Pipe({
  name: 'kilogramsPerCubicMeterToPoundsPerCubicFoot',
  standalone: true,
  pure: true,
})
export class KilogramsPerCubicMeterToPoundsPerCubicFootPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilogramsPerCubicMeterToPoundsPerCubicFoot(value, precision);
  }
}
/** Convert grams per cubic centimeter to pounds per cubic foot. */
@Pipe({
  name: 'gramsPerCubicCentimeterToPoundsPerCubicFoot',
  standalone: true,
  pure: true,
})
export class GramsPerCubicCentimeterToPoundsPerCubicFootPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gramsPerCubicCentimeterToPoundsPerCubicFoot(value, precision);
  }
}
/** Convert pounds per cubic foot to grams per cubic centimeter. */
@Pipe({
  name: 'poundsPerCubicFootToGramsPerCubicCentimeter',
  standalone: true,
  pure: true,
})
export class PoundsPerCubicFootToGramsPerCubicCentimeterPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return poundsPerCubicFootToGramsPerCubicCentimeter(value, precision);
  }
}
/** Convert US gallons per minute to liters per minute. */
@Pipe({
  name: 'usGallonsPerMinuteToLitersPerMinute',
  standalone: true,
  pure: true,
})
export class UsGallonsPerMinuteToLitersPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usGallonsPerMinuteToLitersPerMinute(value, precision);
  }
}
/** Convert liters per minute to US gallons per minute. */
@Pipe({
  name: 'litersPerMinuteToUsGallonsPerMinute',
  standalone: true,
  pure: true,
})
export class LitersPerMinuteToUsGallonsPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPerMinuteToUsGallonsPerMinute(value, precision);
  }
}
/** Convert cubic meters per hour to liters per minute. */
@Pipe({
  name: 'cubicMetersPerHourToLitersPerMinute',
  standalone: true,
  pure: true,
})
export class CubicMetersPerHourToLitersPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicMetersPerHourToLitersPerMinute(value, precision);
  }
}
/** Convert liters per minute to cubic meters per hour. */
@Pipe({
  name: 'litersPerMinuteToCubicMetersPerHour',
  standalone: true,
  pure: true,
})
export class LitersPerMinuteToCubicMetersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPerMinuteToCubicMetersPerHour(value, precision);
  }
}
/** Convert cubic meters per hour to cubic feet per minute. */
@Pipe({
  name: 'cubicMetersPerHourToCubicFeetPerMinute',
  standalone: true,
  pure: true,
})
export class CubicMetersPerHourToCubicFeetPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicMetersPerHourToCubicFeetPerMinute(value, precision);
  }
}
/** Convert cubic feet per minute to cubic meters per hour. */
@Pipe({
  name: 'cubicFeetPerMinuteToCubicMetersPerHour',
  standalone: true,
  pure: true,
})
export class CubicFeetPerMinuteToCubicMetersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicFeetPerMinuteToCubicMetersPerHour(value, precision);
  }
}
/** Convert liters per second to liters per minute. */
@Pipe({
  name: 'litersPerSecondToLitersPerMinute',
  standalone: true,
  pure: true,
})
export class LitersPerSecondToLitersPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPerSecondToLitersPerMinute(value, precision);
  }
}
/** Convert liters per minute to liters per second. */
@Pipe({
  name: 'litersPerMinuteToLitersPerSecond',
  standalone: true,
  pure: true,
})
export class LitersPerMinuteToLitersPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPerMinuteToLitersPerSecond(value, precision);
  }
}
/** Convert liters per second to cubic feet per minute. */
@Pipe({
  name: 'litersPerSecondToCubicFeetPerMinute',
  standalone: true,
  pure: true,
})
export class LitersPerSecondToCubicFeetPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPerSecondToCubicFeetPerMinute(value, precision);
  }
}
/** Convert cubic feet per minute to liters per second. */
@Pipe({
  name: 'cubicFeetPerMinuteToLitersPerSecond',
  standalone: true,
  pure: true,
})
export class CubicFeetPerMinuteToLitersPerSecondPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cubicFeetPerMinuteToLitersPerSecond(value, precision);
  }
}
/** Convert amperes to milliamperes. */
@Pipe({ name: 'amperesToMilliamperes', standalone: true, pure: true })
export class AmperesToMilliamperesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return amperesToMilliamperes(value, precision);
  }
}
/** Convert milliamperes to amperes. */
@Pipe({ name: 'milliamperesToAmperes', standalone: true, pure: true })
export class MilliamperesToAmperesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milliamperesToAmperes(value, precision);
  }
}
/** Convert volts to millivolts. */
@Pipe({ name: 'voltsToMillivolts', standalone: true, pure: true })
export class VoltsToMillivoltsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return voltsToMillivolts(value, precision);
  }
}
/** Convert millivolts to volts. */
@Pipe({ name: 'millivoltsToVolts', standalone: true, pure: true })
export class MillivoltsToVoltsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millivoltsToVolts(value, precision);
  }
}
/** Convert kilovolts to volts. */
@Pipe({ name: 'kilovoltsToVolts', standalone: true, pure: true })
export class KilovoltsToVoltsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilovoltsToVolts(value, precision);
  }
}
/** Convert volts to kilovolts. */
@Pipe({ name: 'voltsToKilovolts', standalone: true, pure: true })
export class VoltsToKilovoltsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return voltsToKilovolts(value, precision);
  }
}
/** Convert kiloohms to ohms. */
@Pipe({ name: 'kiloohmsToOhms', standalone: true, pure: true })
export class KiloohmsToOhmsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kiloohmsToOhms(value, precision);
  }
}
/** Convert ohms to kiloohms. */
@Pipe({ name: 'ohmsToKiloohms', standalone: true, pure: true })
export class OhmsToKiloohmsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ohmsToKiloohms(value, precision);
  }
}
/** Convert megaohms to kiloohms. */
@Pipe({ name: 'megaohmsToKiloohms', standalone: true, pure: true })
export class MegaohmsToKiloohmsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return megaohmsToKiloohms(value, precision);
  }
}
/** Convert kiloohms to megaohms. */
@Pipe({ name: 'kiloohmsToMegaohms', standalone: true, pure: true })
export class KiloohmsToMegaohmsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kiloohmsToMegaohms(value, precision);
  }
}
/** Convert microfarads to nanofarads. */
@Pipe({ name: 'microfaradsToNanofarads', standalone: true, pure: true })
export class MicrofaradsToNanofaradsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microfaradsToNanofarads(value, precision);
  }
}
/** Convert nanofarads to microfarads. */
@Pipe({ name: 'nanofaradsToMicrofarads', standalone: true, pure: true })
export class NanofaradsToMicrofaradsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nanofaradsToMicrofarads(value, precision);
  }
}
/** Convert nanofarads to picofarads. */
@Pipe({ name: 'nanofaradsToPicofarads', standalone: true, pure: true })
export class NanofaradsToPicofaradsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return nanofaradsToPicofarads(value, precision);
  }
}
/** Convert picofarads to nanofarads. */
@Pipe({ name: 'picofaradsToNanofarads', standalone: true, pure: true })
export class PicofaradsToNanofaradsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return picofaradsToNanofarads(value, precision);
  }
}
/** Convert millihenries to microhenries. */
@Pipe({ name: 'millihenriesToMicrohenries', standalone: true, pure: true })
export class MillihenriesToMicrohenriesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millihenriesToMicrohenries(value, precision);
  }
}
/** Convert microhenries to millihenries. */
@Pipe({ name: 'microhenriesToMillihenries', standalone: true, pure: true })
export class MicrohenriesToMillihenriesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microhenriesToMillihenries(value, precision);
  }
}
/** Convert ampere hours to milliampere hours. */
@Pipe({ name: 'ampereHoursToMilliampereHours', standalone: true, pure: true })
export class AmpereHoursToMilliampereHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ampereHoursToMilliampereHours(value, precision);
  }
}
/** Convert milliampere hours to ampere hours. */
@Pipe({ name: 'milliampereHoursToAmpereHours', standalone: true, pure: true })
export class MilliampereHoursToAmpereHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milliampereHoursToAmpereHours(value, precision);
  }
}
/** Convert ampere hours to coulombs. */
@Pipe({ name: 'ampereHoursToCoulombs', standalone: true, pure: true })
export class AmpereHoursToCoulombsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ampereHoursToCoulombs(value, precision);
  }
}
/** Convert coulombs to ampere hours. */
@Pipe({ name: 'coulombsToAmpereHours', standalone: true, pure: true })
export class CoulombsToAmpereHoursPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return coulombsToAmpereHours(value, precision);
  }
}
/** Convert foot candles to lux. */
@Pipe({ name: 'footCandlesToLux', standalone: true, pure: true })
export class FootCandlesToLuxPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return footCandlesToLux(value, precision);
  }
}
/** Convert lux to foot candles. */
@Pipe({ name: 'luxToFootCandles', standalone: true, pure: true })
export class LuxToFootCandlesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return luxToFootCandles(value, precision);
  }
}
/** Convert tesla to gauss. */
@Pipe({ name: 'teslaToGauss', standalone: true, pure: true })
export class TeslaToGaussPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return teslaToGauss(value, precision);
  }
}
/** Convert gauss to tesla. */
@Pipe({ name: 'gaussToTesla', standalone: true, pure: true })
export class GaussToTeslaPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gaussToTesla(value, precision);
  }
}
/** Convert gauss to microtesla. */
@Pipe({ name: 'gaussToMicrotesla', standalone: true, pure: true })
export class GaussToMicroteslaPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return gaussToMicrotesla(value, precision);
  }
}
/** Convert microtesla to gauss. */
@Pipe({ name: 'microteslaToGauss', standalone: true, pure: true })
export class MicroteslaToGaussPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microteslaToGauss(value, precision);
  }
}
/** Convert sieverts to rem. */
@Pipe({ name: 'sievertsToRem', standalone: true, pure: true })
export class SievertsToRemPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return sievertsToRem(value, precision);
  }
}
/** Convert rem to sieverts. */
@Pipe({ name: 'remToSieverts', standalone: true, pure: true })
export class RemToSievertsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return remToSieverts(value, precision);
  }
}
/** Convert millisieverts to microsieverts. */
@Pipe({ name: 'millisievertsToMicrosieverts', standalone: true, pure: true })
export class MillisievertsToMicrosievertsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millisievertsToMicrosieverts(value, precision);
  }
}
/** Convert microsieverts to millisieverts. */
@Pipe({ name: 'microsievertsToMillisieverts', standalone: true, pure: true })
export class MicrosievertsToMillisievertsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microsievertsToMillisieverts(value, precision);
  }
}
/** Convert millirem to microsieverts. */
@Pipe({ name: 'milliremToMicrosieverts', standalone: true, pure: true })
export class MilliremToMicrosievertsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return milliremToMicrosieverts(value, precision);
  }
}
/** Convert microsieverts to millirem. */
@Pipe({ name: 'microsievertsToMillirem', standalone: true, pure: true })
export class MicrosievertsToMilliremPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return microsievertsToMillirem(value, precision);
  }
}
/** Convert curies to becquerels. */
@Pipe({ name: 'curiesToBecquerels', standalone: true, pure: true })
export class CuriesToBecquerelsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return curiesToBecquerels(value, precision);
  }
}
/** Convert becquerels to curies. */
@Pipe({ name: 'becquerelsToCuries', standalone: true, pure: true })
export class BecquerelsToCuriesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return becquerelsToCuries(value, precision);
  }
}
/** Convert standard gravities to meters per second squared. */
@Pipe({
  name: 'standardGravitiesToMetersPerSecondSquared',
  standalone: true,
  pure: true,
})
export class StandardGravitiesToMetersPerSecondSquaredPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return standardGravitiesToMetersPerSecondSquared(value, precision);
  }
}
/** Convert meters per second squared to standard gravities. */
@Pipe({
  name: 'metersPerSecondSquaredToStandardGravities',
  standalone: true,
  pure: true,
})
export class MetersPerSecondSquaredToStandardGravitiesPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersPerSecondSquaredToStandardGravities(value, precision);
  }
}
/** Convert feet per second squared to meters per second squared. */
@Pipe({
  name: 'feetPerSecondSquaredToMetersPerSecondSquared',
  standalone: true,
  pure: true,
})
export class FeetPerSecondSquaredToMetersPerSecondSquaredPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return feetPerSecondSquaredToMetersPerSecondSquared(value, precision);
  }
}
/** Convert meters per second squared to feet per second squared. */
@Pipe({
  name: 'metersPerSecondSquaredToFeetPerSecondSquared',
  standalone: true,
  pure: true,
})
export class MetersPerSecondSquaredToFeetPerSecondSquaredPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return metersPerSecondSquaredToFeetPerSecondSquared(value, precision);
  }
}
/** Convert degrees Celsius to Fahrenheit. */
@Pipe({ name: 'celsiusToFahrenheit', standalone: true, pure: true })
export class CelsiusToFahrenheitPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return celsiusToFahrenheit(value, precision);
  }
}
/** Convert degrees Fahrenheit to Celsius. */
@Pipe({ name: 'fahrenheitToCelsius', standalone: true, pure: true })
export class FahrenheitToCelsiusPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return fahrenheitToCelsius(value, precision);
  }
}
/** Convert degrees Celsius to kelvin. */
@Pipe({ name: 'celsiusToKelvin', standalone: true, pure: true })
export class CelsiusToKelvinPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return celsiusToKelvin(value, precision);
  }
}
/** Convert kelvin to degrees Celsius. */
@Pipe({ name: 'kelvinToCelsius', standalone: true, pure: true })
export class KelvinToCelsiusPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kelvinToCelsius(value, precision);
  }
}
/** Convert degrees Fahrenheit to kelvin. */
@Pipe({ name: 'fahrenheitToKelvin', standalone: true, pure: true })
export class FahrenheitToKelvinPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return fahrenheitToKelvin(value, precision);
  }
}
/** Convert kelvin to degrees Fahrenheit. */
@Pipe({ name: 'kelvinToFahrenheit', standalone: true, pure: true })
export class KelvinToFahrenheitPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kelvinToFahrenheit(value, precision);
  }
}
/** Convert degrees Celsius to Rankine. */
@Pipe({ name: 'celsiusToRankine', standalone: true, pure: true })
export class CelsiusToRankinePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return celsiusToRankine(value, precision);
  }
}
/** Convert degrees Rankine to Celsius. */
@Pipe({ name: 'rankineToCelsius', standalone: true, pure: true })
export class RankineToCelsiusPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return rankineToCelsius(value, precision);
  }
}
/** Convert degrees Fahrenheit to Rankine. */
@Pipe({ name: 'fahrenheitToRankine', standalone: true, pure: true })
export class FahrenheitToRankinePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return fahrenheitToRankine(value, precision);
  }
}
/** Convert degrees Rankine to Fahrenheit. */
@Pipe({ name: 'rankineToFahrenheit', standalone: true, pure: true })
export class RankineToFahrenheitPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return rankineToFahrenheit(value, precision);
  }
}
/** Convert degrees Celsius to Réaumur. */
@Pipe({ name: 'celsiusToReaumur', standalone: true, pure: true })
export class CelsiusToReaumurPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return celsiusToReaumur(value, precision);
  }
}
/** Convert degrees Réaumur to Celsius. */
@Pipe({ name: 'reaumurToCelsius', standalone: true, pure: true })
export class ReaumurToCelsiusPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return reaumurToCelsius(value, precision);
  }
}
/** Convert a pace in minutes per kilometer to minutes per mile. */
@Pipe({
  name: 'minutesPerKilometerToMinutesPerMile',
  standalone: true,
  pure: true,
})
export class MinutesPerKilometerToMinutesPerMilePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return minutesPerKilometerToMinutesPerMile(value, precision);
  }
}
/** Convert a pace in minutes per mile to minutes per kilometer. */
@Pipe({
  name: 'minutesPerMileToMinutesPerKilometer',
  standalone: true,
  pure: true,
})
export class MinutesPerMileToMinutesPerKilometerPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return minutesPerMileToMinutesPerKilometer(value, precision);
  }
}
/** Convert a pace in minutes per kilometer to kilometers per hour. */
@Pipe({ name: 'paceToKilometersPerHour', standalone: true, pure: true })
export class PaceToKilometersPerHourPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return paceToKilometersPerHour(value, precision);
  }
}
/** Convert kilometers per hour to a pace in minutes per kilometer. */
@Pipe({ name: 'kilometersPerHourToPace', standalone: true, pure: true })
export class KilometersPerHourToPacePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersPerHourToPace(value, precision);
  }
}
/** Convert US miles per gallon to liters per 100 km. */
@Pipe({ name: 'usMpgToLitersPer100Kilometers', standalone: true, pure: true })
export class UsMpgToLitersPer100KilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return usMpgToLitersPer100Kilometers(value, precision);
  }
}
/** Convert liters per 100 km to US miles per gallon. */
@Pipe({ name: 'litersPer100KilometersToUsMpg', standalone: true, pure: true })
export class LitersPer100KilometersToUsMpgPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPer100KilometersToUsMpg(value, precision);
  }
}
/** Convert UK miles per gallon to liters per 100 km. */
@Pipe({ name: 'ukMpgToLitersPer100Kilometers', standalone: true, pure: true })
export class UkMpgToLitersPer100KilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return ukMpgToLitersPer100Kilometers(value, precision);
  }
}
/** Convert liters per 100 km to UK miles per gallon. */
@Pipe({ name: 'litersPer100KilometersToUkMpg', standalone: true, pure: true })
export class LitersPer100KilometersToUkMpgPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPer100KilometersToUkMpg(value, precision);
  }
}
/** Convert kilometers per liter to liters per 100 km. */
@Pipe({
  name: 'kilometersPerLiterToLitersPer100Kilometers',
  standalone: true,
  pure: true,
})
export class KilometersPerLiterToLitersPer100KilometersPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return kilometersPerLiterToLitersPer100Kilometers(value, precision);
  }
}
/** Convert liters per 100 km to kilometers per liter. */
@Pipe({
  name: 'litersPer100KilometersToKilometersPerLiter',
  standalone: true,
  pure: true,
})
export class LitersPer100KilometersToKilometersPerLiterPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return litersPer100KilometersToKilometersPerLiter(value, precision);
  }
}
/** Convert a tempo in beats per minute to milliseconds per beat. */
@Pipe({ name: 'beatsPerMinuteToMilliseconds', standalone: true, pure: true })
export class BeatsPerMinuteToMillisecondsPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return beatsPerMinuteToMilliseconds(value, precision);
  }
}
/** Convert milliseconds per beat to a tempo in beats per minute. */
@Pipe({ name: 'millisecondsToBeatsPerMinute', standalone: true, pure: true })
export class MillisecondsToBeatsPerMinutePipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return millisecondsToBeatsPerMinute(value, precision);
  }
}
/** Convert blood glucose from mg/dL to mmol/L (display only, not medical advice). */
@Pipe({ name: 'glucoseMgDlToMmolL', standalone: true, pure: true })
export class GlucoseMgDlToMmolLPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return glucoseMgDlToMmolL(value, precision);
  }
}
/** Convert blood glucose from mmol/L to mg/dL (display only, not medical advice). */
@Pipe({ name: 'glucoseMmolLToMgDl', standalone: true, pure: true })
export class GlucoseMmolLToMgDlPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return glucoseMmolLToMgDl(value, precision);
  }
}
/** Convert cholesterol from mg/dL to mmol/L (display only, not medical advice). */
@Pipe({ name: 'cholesterolMgDlToMmolL', standalone: true, pure: true })
export class CholesterolMgDlToMmolLPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cholesterolMgDlToMmolL(value, precision);
  }
}
/** Convert cholesterol from mmol/L to mg/dL (display only, not medical advice). */
@Pipe({ name: 'cholesterolMmolLToMgDl', standalone: true, pure: true })
export class CholesterolMmolLToMgDlPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return cholesterolMmolLToMgDl(value, precision);
  }
}
/** Convert HbA1c from NGSP percent to IFCC mmol/mol (display only, not medical advice). */
@Pipe({ name: 'hba1cPercentToMmolMol', standalone: true, pure: true })
export class Hba1cPercentToMmolMolPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hba1cPercentToMmolMol(value, precision);
  }
}
/** Convert HbA1c from IFCC mmol/mol to NGSP percent (display only, not medical advice). */
@Pipe({ name: 'hba1cMmolMolToPercent', standalone: true, pure: true })
export class Hba1cMmolMolToPercentPipe implements PipeTransform {
  transform(value: MaybeNumber, precision?: number): number | null {
    return hba1cMmolMolToPercent(value, precision);
  }
}
