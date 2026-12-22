// Generated from units.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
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
import {
  InchesToCentimetersPipe,
  CentimetersToInchesPipe,
  InchesToMillimetersPipe,
  MillimetersToInchesPipe,
  InchesToMetersPipe,
  MetersToInchesPipe,
  FeetToMetersPipe,
  MetersToFeetPipe,
  FeetToCentimetersPipe,
  CentimetersToFeetPipe,
  FeetToInchesPipe,
  InchesToFeetPipe,
  YardsToMetersPipe,
  MetersToYardsPipe,
  YardsToFeetPipe,
  FeetToYardsPipe,
  MilesToKilometersPipe,
  KilometersToMilesPipe,
  MilesToMetersPipe,
  MetersToMilesPipe,
  MilesToFeetPipe,
  FeetToMilesPipe,
  MilesToYardsPipe,
  YardsToMilesPipe,
  NauticalMilesToKilometersPipe,
  KilometersToNauticalMilesPipe,
  NauticalMilesToMilesPipe,
  MilesToNauticalMilesPipe,
  KilometersToMetersPipe,
  MetersToKilometersPipe,
  MetersToCentimetersPipe,
  CentimetersToMetersPipe,
  CentimetersToMillimetersPipe,
  MillimetersToCentimetersPipe,
  MetersToMillimetersPipe,
  MillimetersToMetersPipe,
  MillimetersToMicrometersPipe,
  MicrometersToMillimetersPipe,
  MicrometersToNanometersPipe,
  NanometersToMicrometersPipe,
  FathomsToMetersPipe,
  MetersToFathomsPipe,
  FathomsToFeetPipe,
  FeetToFathomsPipe,
  FurlongsToMetersPipe,
  MetersToFurlongsPipe,
  FurlongsToMilesPipe,
  MilesToFurlongsPipe,
  LightYearsToKilometersPipe,
  KilometersToLightYearsPipe,
  ParsecsToLightYearsPipe,
  LightYearsToParsecsPipe,
  AstronomicalUnitsToKilometersPipe,
  KilometersToAstronomicalUnitsPipe,
  LightYearsToAstronomicalUnitsPipe,
  AstronomicalUnitsToLightYearsPipe,
  AngstromsToNanometersPipe,
  NanometersToAngstromsPipe,
  MilsToMillimetersPipe,
  MillimetersToMilsPipe,
  InchesToMilsPipe,
  MilsToInchesPipe,
  PointsToMillimetersPipe,
  MillimetersToPointsPipe,
  InchesToPointsPipe,
  PointsToInchesPipe,
  PicasToPointsPipe,
  PointsToPicasPipe,
  CssPixelsToPointsPipe,
  PointsToCssPixelsPipe,
  InchesToCssPixelsPipe,
  CssPixelsToInchesPipe,
  CentimetersToCssPixelsPipe,
  CssPixelsToCentimetersPipe,
  ChainsToMetersPipe,
  MetersToChainsPipe,
  HandsToCentimetersPipe,
  CentimetersToHandsPipe,
  HandsToInchesPipe,
  InchesToHandsPipe,
  LeaguesToKilometersPipe,
  KilometersToLeaguesPipe,
  KilogramsToGramsPipe,
  GramsToKilogramsPipe,
  GramsToMilligramsPipe,
  MilligramsToGramsPipe,
  MilligramsToMicrogramsPipe,
  MicrogramsToMilligramsPipe,
  KilogramsToPoundsPipe,
  PoundsToKilogramsPipe,
  OuncesToGramsPipe,
  GramsToOuncesPipe,
  PoundsToOuncesPipe,
  OuncesToPoundsPipe,
  StonesToKilogramsPipe,
  KilogramsToStonesPipe,
  StonesToPoundsPipe,
  PoundsToStonesPipe,
  TonnesToKilogramsPipe,
  KilogramsToTonnesPipe,
  TonnesToPoundsPipe,
  PoundsToTonnesPipe,
  ShortTonsToPoundsPipe,
  PoundsToShortTonsPipe,
  ShortTonsToTonnesPipe,
  TonnesToShortTonsPipe,
  LongTonsToTonnesPipe,
  TonnesToLongTonsPipe,
  LongTonsToPoundsPipe,
  PoundsToLongTonsPipe,
  CaratsToGramsPipe,
  GramsToCaratsPipe,
  GrainsToMilligramsPipe,
  MilligramsToGrainsPipe,
  TroyOuncesToGramsPipe,
  GramsToTroyOuncesPipe,
  TroyOuncesToOuncesPipe,
  OuncesToTroyOuncesPipe,
  PoundsToGramsPipe,
  GramsToPoundsPipe,
  KilogramsToOuncesPipe,
  OuncesToKilogramsPipe,
  SquareMetersToSquareFeetPipe,
  SquareFeetToSquareMetersPipe,
  SquareMilesToSquareKilometersPipe,
  SquareKilometersToSquareMilesPipe,
  HectaresToAcresPipe,
  AcresToHectaresPipe,
  HectaresToSquareMetersPipe,
  SquareMetersToHectaresPipe,
  AcresToSquareFeetPipe,
  SquareFeetToAcresPipe,
  AcresToSquareMetersPipe,
  SquareMetersToAcresPipe,
  SquareInchesToSquareCentimetersPipe,
  SquareCentimetersToSquareInchesPipe,
  SquareYardsToSquareMetersPipe,
  SquareMetersToSquareYardsPipe,
  SquareMilesToAcresPipe,
  AcresToSquareMilesPipe,
  SquareKilometersToHectaresPipe,
  HectaresToSquareKilometersPipe,
  SquareMetersToSquareCentimetersPipe,
  SquareCentimetersToSquareMetersPipe,
  SquareFeetToSquareInchesPipe,
  SquareInchesToSquareFeetPipe,
  SquareYardsToSquareFeetPipe,
  SquareFeetToSquareYardsPipe,
  UsGallonsToLitersPipe,
  LitersToUsGallonsPipe,
  UkGallonsToLitersPipe,
  LitersToUkGallonsPipe,
  LitersToMillilitersPipe,
  MillilitersToLitersPipe,
  UsFluidOuncesToMillilitersPipe,
  MillilitersToUsFluidOuncesPipe,
  LitersToUsPintsPipe,
  UsPintsToLitersPipe,
  LitersToUsQuartsPipe,
  UsQuartsToLitersPipe,
  UsCupsToMillilitersPipe,
  MillilitersToUsCupsPipe,
  TablespoonsToMillilitersPipe,
  MillilitersToTablespoonsPipe,
  TeaspoonsToMillilitersPipe,
  MillilitersToTeaspoonsPipe,
  TablespoonsToTeaspoonsPipe,
  TeaspoonsToTablespoonsPipe,
  UsCupsToTablespoonsPipe,
  TablespoonsToUsCupsPipe,
  UsCupsToUsFluidOuncesPipe,
  UsFluidOuncesToUsCupsPipe,
  UsGallonsToUsQuartsPipe,
  UsQuartsToUsGallonsPipe,
  UsQuartsToUsPintsPipe,
  UsPintsToUsQuartsPipe,
  UsPintsToUsCupsPipe,
  UsCupsToUsPintsPipe,
  CubicMetersToLitersPipe,
  LitersToCubicMetersPipe,
  CubicMetersToCubicFeetPipe,
  CubicFeetToCubicMetersPipe,
  CubicInchesToMillilitersPipe,
  MillilitersToCubicInchesPipe,
  CubicFeetToLitersPipe,
  LitersToCubicFeetPipe,
  CubicFeetToUsGallonsPipe,
  UsGallonsToCubicFeetPipe,
  CubicYardsToCubicMetersPipe,
  CubicMetersToCubicYardsPipe,
  OilBarrelsToLitersPipe,
  LitersToOilBarrelsPipe,
  OilBarrelsToUsGallonsPipe,
  UsGallonsToOilBarrelsPipe,
  UkGallonsToUsGallonsPipe,
  UsGallonsToUkGallonsPipe,
  UkPintsToMillilitersPipe,
  MillilitersToUkPintsPipe,
  UsPintsToMillilitersPipe,
  MillilitersToUsPintsPipe,
  UkFluidOuncesToMillilitersPipe,
  MillilitersToUkFluidOuncesPipe,
  AcreFeetToCubicMetersPipe,
  CubicMetersToAcreFeetPipe,
  UsBushelsToLitersPipe,
  LitersToUsBushelsPipe,
  DecilitersToMillilitersPipe,
  MillilitersToDecilitersPipe,
  CentilitersToMillilitersPipe,
  MillilitersToCentilitersPipe,
  MilesPerHourToKilometersPerHourPipe,
  KilometersPerHourToMilesPerHourPipe,
  MetersPerSecondToKilometersPerHourPipe,
  KilometersPerHourToMetersPerSecondPipe,
  MilesPerHourToMetersPerSecondPipe,
  MetersPerSecondToMilesPerHourPipe,
  KnotsToKilometersPerHourPipe,
  KilometersPerHourToKnotsPipe,
  KnotsToMilesPerHourPipe,
  MilesPerHourToKnotsPipe,
  KnotsToMetersPerSecondPipe,
  MetersPerSecondToKnotsPipe,
  FeetPerSecondToMetersPerSecondPipe,
  MetersPerSecondToFeetPerSecondPipe,
  MilesPerHourToFeetPerSecondPipe,
  FeetPerSecondToMilesPerHourPipe,
  MachToKilometersPerHourPipe,
  KilometersPerHourToMachPipe,
  SecondsToMillisecondsPipe,
  MillisecondsToSecondsPipe,
  MinutesToSecondsPipe,
  SecondsToMinutesPipe,
  HoursToMinutesPipe,
  MinutesToHoursPipe,
  DaysToHoursPipe,
  HoursToDaysPipe,
  WeeksToDaysPipe,
  DaysToWeeksPipe,
  HoursToSecondsPipe,
  SecondsToHoursPipe,
  DaysToSecondsPipe,
  SecondsToDaysPipe,
  DaysToMinutesPipe,
  MinutesToDaysPipe,
  WeeksToHoursPipe,
  HoursToWeeksPipe,
  AverageYearsToDaysPipe,
  DaysToAverageYearsPipe,
  AverageYearsToWeeksPipe,
  WeeksToAverageYearsPipe,
  AverageMonthsToDaysPipe,
  DaysToAverageMonthsPipe,
  MillisecondsToMicrosecondsPipe,
  MicrosecondsToMillisecondsPipe,
  MicrosecondsToNanosecondsPipe,
  NanosecondsToMicrosecondsPipe,
  MinutesToMillisecondsPipe,
  MillisecondsToMinutesPipe,
  HoursToMillisecondsPipe,
  MillisecondsToHoursPipe,
  BytesToBitsPipe,
  BitsToBytesPipe,
  KilobytesToBytesPipe,
  BytesToKilobytesPipe,
  MegabytesToBytesPipe,
  BytesToMegabytesPipe,
  GigabytesToBytesPipe,
  BytesToGigabytesPipe,
  TerabytesToBytesPipe,
  BytesToTerabytesPipe,
  MegabytesToKilobytesPipe,
  KilobytesToMegabytesPipe,
  GigabytesToMegabytesPipe,
  MegabytesToGigabytesPipe,
  TerabytesToGigabytesPipe,
  GigabytesToTerabytesPipe,
  PetabytesToTerabytesPipe,
  TerabytesToPetabytesPipe,
  KibibytesToBytesPipe,
  BytesToKibibytesPipe,
  MebibytesToBytesPipe,
  BytesToMebibytesPipe,
  GibibytesToBytesPipe,
  BytesToGibibytesPipe,
  MebibytesToKibibytesPipe,
  KibibytesToMebibytesPipe,
  GibibytesToMebibytesPipe,
  MebibytesToGibibytesPipe,
  TebibytesToGibibytesPipe,
  GibibytesToTebibytesPipe,
  MebibytesToMegabytesPipe,
  MegabytesToMebibytesPipe,
  GibibytesToGigabytesPipe,
  GigabytesToGibibytesPipe,
  TebibytesToTerabytesPipe,
  TerabytesToTebibytesPipe,
  MegabytesPerSecondToMegabitsPerSecondPipe,
  MegabitsPerSecondToMegabytesPerSecondPipe,
  MegabitsPerSecondToKilobitsPerSecondPipe,
  KilobitsPerSecondToMegabitsPerSecondPipe,
  GigabitsPerSecondToMegabitsPerSecondPipe,
  MegabitsPerSecondToGigabitsPerSecondPipe,
  MegabitsPerSecondToBitsPerSecondPipe,
  BitsPerSecondToMegabitsPerSecondPipe,
  MebibytesPerSecondToMegabitsPerSecondPipe,
  MegabitsPerSecondToMebibytesPerSecondPipe,
  CaloriesToJoulesPipe,
  JoulesToCaloriesPipe,
  KilocaloriesToKilojoulesPipe,
  KilojoulesToKilocaloriesPipe,
  KilojoulesToJoulesPipe,
  JoulesToKilojoulesPipe,
  KilowattHoursToMegajoulesPipe,
  MegajoulesToKilowattHoursPipe,
  WattHoursToJoulesPipe,
  JoulesToWattHoursPipe,
  BtusToJoulesPipe,
  JoulesToBtusPipe,
  KilowattHoursToBtusPipe,
  BtusToKilowattHoursPipe,
  ElectronvoltsToJoulesPipe,
  JoulesToElectronvoltsPipe,
  FootPoundsToJoulesPipe,
  JoulesToFootPoundsPipe,
  ThermsToKilowattHoursPipe,
  KilowattHoursToThermsPipe,
  KilowattHoursToKilocaloriesPipe,
  KilocaloriesToKilowattHoursPipe,
  TonsOfTntToGigajoulesPipe,
  GigajoulesToTonsOfTntPipe,
  KilowattsToWattsPipe,
  WattsToKilowattsPipe,
  KilowattsToHorsepowerPipe,
  HorsepowerToKilowattsPipe,
  HorsepowerToWattsPipe,
  WattsToHorsepowerPipe,
  MegawattsToKilowattsPipe,
  KilowattsToMegawattsPipe,
  MetricHorsepowerToKilowattsPipe,
  KilowattsToMetricHorsepowerPipe,
  HorsepowerToMetricHorsepowerPipe,
  MetricHorsepowerToHorsepowerPipe,
  WattsToBtusPerHourPipe,
  BtusPerHourToWattsPipe,
  RefrigerationTonsToKilowattsPipe,
  KilowattsToRefrigerationTonsPipe,
  KilowattsToBtusPerHourPipe,
  BtusPerHourToKilowattsPipe,
  KilopascalsToPascalsPipe,
  PascalsToKilopascalsPipe,
  PsiToKilopascalsPipe,
  KilopascalsToPsiPipe,
  BarsToPsiPipe,
  PsiToBarsPipe,
  BarsToKilopascalsPipe,
  KilopascalsToBarsPipe,
  AtmospheresToKilopascalsPipe,
  KilopascalsToAtmospheresPipe,
  AtmospheresToPsiPipe,
  PsiToAtmospheresPipe,
  AtmospheresToBarsPipe,
  BarsToAtmospheresPipe,
  MillimetersOfMercuryToKilopascalsPipe,
  KilopascalsToMillimetersOfMercuryPipe,
  InchesOfMercuryToHectopascalsPipe,
  HectopascalsToInchesOfMercuryPipe,
  HectopascalsToMillimetersOfMercuryPipe,
  MillimetersOfMercuryToHectopascalsPipe,
  TorrToPascalsPipe,
  PascalsToTorrPipe,
  MegapascalsToPsiPipe,
  PsiToMegapascalsPipe,
  MegapascalsToBarsPipe,
  BarsToMegapascalsPipe,
  AtmospheresToTorrPipe,
  TorrToAtmospheresPipe,
  DegreesToRadiansPipe,
  RadiansToDegreesPipe,
  DegreesToGradiansPipe,
  GradiansToDegreesPipe,
  RadiansToGradiansPipe,
  GradiansToRadiansPipe,
  TurnsToDegreesPipe,
  DegreesToTurnsPipe,
  DegreesToArcminutesPipe,
  ArcminutesToDegreesPipe,
  DegreesToArcsecondsPipe,
  ArcsecondsToDegreesPipe,
  ArcminutesToArcsecondsPipe,
  ArcsecondsToArcminutesPipe,
  DegreesToMilliradiansPipe,
  MilliradiansToDegreesPipe,
  TurnsToRadiansPipe,
  RadiansToTurnsPipe,
  KilohertzToHertzPipe,
  HertzToKilohertzPipe,
  MegahertzToKilohertzPipe,
  KilohertzToMegahertzPipe,
  GigahertzToMegahertzPipe,
  MegahertzToGigahertzPipe,
  HertzToRevolutionsPerMinutePipe,
  RevolutionsPerMinuteToHertzPipe,
  RadiansPerSecondToRevolutionsPerMinutePipe,
  RevolutionsPerMinuteToRadiansPerSecondPipe,
  HertzToRadiansPerSecondPipe,
  RadiansPerSecondToHertzPipe,
  HertzToBeatsPerMinutePipe,
  BeatsPerMinuteToHertzPipe,
  PoundsForceToNewtonsPipe,
  NewtonsToPoundsForcePipe,
  KilogramsForceToNewtonsPipe,
  NewtonsToKilogramsForcePipe,
  KilonewtonsToNewtonsPipe,
  NewtonsToKilonewtonsPipe,
  NewtonsToDynesPipe,
  DynesToNewtonsPipe,
  KilogramsForceToPoundsForcePipe,
  PoundsForceToKilogramsForcePipe,
  KilonewtonsToPoundsForcePipe,
  PoundsForceToKilonewtonsPipe,
  PoundFeetToNewtonMetersPipe,
  NewtonMetersToPoundFeetPipe,
  NewtonMetersToPoundInchesPipe,
  PoundInchesToNewtonMetersPipe,
  NewtonMetersToKilogramForceCentimetersPipe,
  KilogramForceCentimetersToNewtonMetersPipe,
  PoundFeetToPoundInchesPipe,
  PoundInchesToPoundFeetPipe,
  GramsPerCubicCentimeterToKilogramsPerCubicMeterPipe,
  KilogramsPerCubicMeterToGramsPerCubicCentimeterPipe,
  PoundsPerCubicFootToKilogramsPerCubicMeterPipe,
  KilogramsPerCubicMeterToPoundsPerCubicFootPipe,
  GramsPerCubicCentimeterToPoundsPerCubicFootPipe,
  PoundsPerCubicFootToGramsPerCubicCentimeterPipe,
  UsGallonsPerMinuteToLitersPerMinutePipe,
  LitersPerMinuteToUsGallonsPerMinutePipe,
  CubicMetersPerHourToLitersPerMinutePipe,
  LitersPerMinuteToCubicMetersPerHourPipe,
  CubicMetersPerHourToCubicFeetPerMinutePipe,
  CubicFeetPerMinuteToCubicMetersPerHourPipe,
  LitersPerSecondToLitersPerMinutePipe,
  LitersPerMinuteToLitersPerSecondPipe,
  LitersPerSecondToCubicFeetPerMinutePipe,
  CubicFeetPerMinuteToLitersPerSecondPipe,
  AmperesToMilliamperesPipe,
  MilliamperesToAmperesPipe,
  VoltsToMillivoltsPipe,
  MillivoltsToVoltsPipe,
  KilovoltsToVoltsPipe,
  VoltsToKilovoltsPipe,
  KiloohmsToOhmsPipe,
  OhmsToKiloohmsPipe,
  MegaohmsToKiloohmsPipe,
  KiloohmsToMegaohmsPipe,
  MicrofaradsToNanofaradsPipe,
  NanofaradsToMicrofaradsPipe,
  NanofaradsToPicofaradsPipe,
  PicofaradsToNanofaradsPipe,
  MillihenriesToMicrohenriesPipe,
  MicrohenriesToMillihenriesPipe,
  AmpereHoursToMilliampereHoursPipe,
  MilliampereHoursToAmpereHoursPipe,
  AmpereHoursToCoulombsPipe,
  CoulombsToAmpereHoursPipe,
  FootCandlesToLuxPipe,
  LuxToFootCandlesPipe,
  TeslaToGaussPipe,
  GaussToTeslaPipe,
  GaussToMicroteslaPipe,
  MicroteslaToGaussPipe,
  SievertsToRemPipe,
  RemToSievertsPipe,
  MillisievertsToMicrosievertsPipe,
  MicrosievertsToMillisievertsPipe,
  MilliremToMicrosievertsPipe,
  MicrosievertsToMilliremPipe,
  CuriesToBecquerelsPipe,
  BecquerelsToCuriesPipe,
  StandardGravitiesToMetersPerSecondSquaredPipe,
  MetersPerSecondSquaredToStandardGravitiesPipe,
  FeetPerSecondSquaredToMetersPerSecondSquaredPipe,
  MetersPerSecondSquaredToFeetPerSecondSquaredPipe,
  CelsiusToFahrenheitPipe,
  FahrenheitToCelsiusPipe,
  CelsiusToKelvinPipe,
  KelvinToCelsiusPipe,
  FahrenheitToKelvinPipe,
  KelvinToFahrenheitPipe,
  CelsiusToRankinePipe,
  RankineToCelsiusPipe,
  FahrenheitToRankinePipe,
  RankineToFahrenheitPipe,
  CelsiusToReaumurPipe,
  ReaumurToCelsiusPipe,
  MinutesPerKilometerToMinutesPerMilePipe,
  MinutesPerMileToMinutesPerKilometerPipe,
  PaceToKilometersPerHourPipe,
  KilometersPerHourToPacePipe,
  UsMpgToLitersPer100KilometersPipe,
  LitersPer100KilometersToUsMpgPipe,
  UkMpgToLitersPer100KilometersPipe,
  LitersPer100KilometersToUkMpgPipe,
  KilometersPerLiterToLitersPer100KilometersPipe,
  LitersPer100KilometersToKilometersPerLiterPipe,
  BeatsPerMinuteToMillisecondsPipe,
  MillisecondsToBeatsPerMinutePipe,
  GlucoseMgDlToMmolLPipe,
  GlucoseMmolLToMgDlPipe,
  CholesterolMgDlToMmolLPipe,
  CholesterolMmolLToMgDlPipe,
  Hba1cPercentToMmolMolPipe,
  Hba1cMmolMolToPercentPipe,
} from './units.pipes';

describe('units pipes', () => {
  verifyPipe(
    'inchesToCentimeters',
    inchesToCentimeters,
    new InchesToCentimetersPipe(),
    null,
    [1],
    [[[10, 2], 25.4]]
  );
  verifyPipe(
    'centimetersToInches',
    centimetersToInches,
    new CentimetersToInchesPipe(),
    null,
    [1],
    [[[25.4, 2], 10]]
  );
  verifyPipe(
    'inchesToMillimeters',
    inchesToMillimeters,
    new InchesToMillimetersPipe(),
    null,
    [1],
    [[[1, 2], 25.4]]
  );
  verifyPipe(
    'millimetersToInches',
    millimetersToInches,
    new MillimetersToInchesPipe(),
    null,
    [1],
    [[[25.4, 2], 1]]
  );
  verifyPipe(
    'inchesToMeters',
    inchesToMeters,
    new InchesToMetersPipe(),
    null,
    [1],
    [[[100, 2], 2.54]]
  );
  verifyPipe(
    'metersToInches',
    metersToInches,
    new MetersToInchesPipe(),
    null,
    [1],
    [[[2.54, 2], 100]]
  );
  verifyPipe(
    'feetToMeters',
    feetToMeters,
    new FeetToMetersPipe(),
    null,
    [1],
    [[[6, 4], 1.8288]]
  );
  verifyPipe(
    'metersToFeet',
    metersToFeet,
    new MetersToFeetPipe(),
    null,
    [1],
    [[[1.8288, 2], 6]]
  );
  verifyPipe(
    'feetToCentimeters',
    feetToCentimeters,
    new FeetToCentimetersPipe(),
    null,
    [1],
    [[[1, 2], 30.48]]
  );
  verifyPipe(
    'centimetersToFeet',
    centimetersToFeet,
    new CentimetersToFeetPipe(),
    null,
    [1],
    [[[30.48, 2], 1]]
  );
  verifyPipe(
    'feetToInches',
    feetToInches,
    new FeetToInchesPipe(),
    null,
    [1],
    [[[5, 2], 60]]
  );
  verifyPipe(
    'inchesToFeet',
    inchesToFeet,
    new InchesToFeetPipe(),
    null,
    [1],
    [[[60, 2], 5]]
  );
  verifyPipe(
    'yardsToMeters',
    yardsToMeters,
    new YardsToMetersPipe(),
    null,
    [1],
    [[[100, 2], 91.44]]
  );
  verifyPipe(
    'metersToYards',
    metersToYards,
    new MetersToYardsPipe(),
    null,
    [1],
    [[[91.44, 2], 100]]
  );
  verifyPipe(
    'yardsToFeet',
    yardsToFeet,
    new YardsToFeetPipe(),
    null,
    [1],
    [[[3, 2], 9]]
  );
  verifyPipe(
    'feetToYards',
    feetToYards,
    new FeetToYardsPipe(),
    null,
    [1],
    [[[9, 2], 3]]
  );
  verifyPipe(
    'milesToKilometers',
    milesToKilometers,
    new MilesToKilometersPipe(),
    null,
    [1],
    [[[26.2, 4], 42.1648]]
  );
  verifyPipe(
    'kilometersToMiles',
    kilometersToMiles,
    new KilometersToMilesPipe(),
    null,
    [1],
    [[[42.1648, 2], 26.2]]
  );
  verifyPipe(
    'milesToMeters',
    milesToMeters,
    new MilesToMetersPipe(),
    null,
    [1],
    [[[1, 3], 1609.344]]
  );
  verifyPipe(
    'metersToMiles',
    metersToMiles,
    new MetersToMilesPipe(),
    null,
    [1],
    [[[1609.344, 2], 1]]
  );
  verifyPipe(
    'milesToFeet',
    milesToFeet,
    new MilesToFeetPipe(),
    null,
    [1],
    [[[1, 2], 5280]]
  );
  verifyPipe(
    'feetToMiles',
    feetToMiles,
    new FeetToMilesPipe(),
    null,
    [1],
    [[[5280, 2], 1]]
  );
  verifyPipe(
    'milesToYards',
    milesToYards,
    new MilesToYardsPipe(),
    null,
    [1],
    [[[1, 2], 1760]]
  );
  verifyPipe(
    'yardsToMiles',
    yardsToMiles,
    new YardsToMilesPipe(),
    null,
    [1],
    [[[1760, 2], 1]]
  );
  verifyPipe(
    'nauticalMilesToKilometers',
    nauticalMilesToKilometers,
    new NauticalMilesToKilometersPipe(),
    null,
    [1],
    [[[10, 2], 18.52]]
  );
  verifyPipe(
    'kilometersToNauticalMiles',
    kilometersToNauticalMiles,
    new KilometersToNauticalMilesPipe(),
    null,
    [1],
    [[[18.52, 2], 10]]
  );
  verifyPipe(
    'nauticalMilesToMiles',
    nauticalMilesToMiles,
    new NauticalMilesToMilesPipe(),
    null,
    [1],
    [[[1, 4], 1.1508]]
  );
  verifyPipe(
    'milesToNauticalMiles',
    milesToNauticalMiles,
    new MilesToNauticalMilesPipe(),
    null,
    [1],
    [[[1.1508, 2], 1]]
  );
  verifyPipe(
    'kilometersToMeters',
    kilometersToMeters,
    new KilometersToMetersPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'metersToKilometers',
    metersToKilometers,
    new MetersToKilometersPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'metersToCentimeters',
    metersToCentimeters,
    new MetersToCentimetersPipe(),
    null,
    [1],
    [[[1.8, 2], 180]]
  );
  verifyPipe(
    'centimetersToMeters',
    centimetersToMeters,
    new CentimetersToMetersPipe(),
    null,
    [1],
    [[[180, 2], 1.8]]
  );
  verifyPipe(
    'centimetersToMillimeters',
    centimetersToMillimeters,
    new CentimetersToMillimetersPipe(),
    null,
    [1],
    [[[2.5, 2], 25]]
  );
  verifyPipe(
    'millimetersToCentimeters',
    millimetersToCentimeters,
    new MillimetersToCentimetersPipe(),
    null,
    [1],
    [[[25, 2], 2.5]]
  );
  verifyPipe(
    'metersToMillimeters',
    metersToMillimeters,
    new MetersToMillimetersPipe(),
    null,
    [1],
    [[[1.2, 2], 1200]]
  );
  verifyPipe(
    'millimetersToMeters',
    millimetersToMeters,
    new MillimetersToMetersPipe(),
    null,
    [1],
    [[[1200, 2], 1.2]]
  );
  verifyPipe(
    'millimetersToMicrometers',
    millimetersToMicrometers,
    new MillimetersToMicrometersPipe(),
    null,
    [1],
    [[[0.5, 2], 500]]
  );
  verifyPipe(
    'micrometersToMillimeters',
    micrometersToMillimeters,
    new MicrometersToMillimetersPipe(),
    null,
    [1],
    [[[500, 2], 0.5]]
  );
  verifyPipe(
    'micrometersToNanometers',
    micrometersToNanometers,
    new MicrometersToNanometersPipe(),
    null,
    [1],
    [[[0.7, 2], 700]]
  );
  verifyPipe(
    'nanometersToMicrometers',
    nanometersToMicrometers,
    new NanometersToMicrometersPipe(),
    null,
    [1],
    [[[700, 2], 0.7]]
  );
  verifyPipe(
    'fathomsToMeters',
    fathomsToMeters,
    new FathomsToMetersPipe(),
    null,
    [1],
    [[[10, 3], 18.288]]
  );
  verifyPipe(
    'metersToFathoms',
    metersToFathoms,
    new MetersToFathomsPipe(),
    null,
    [1],
    [[[18.288, 2], 10]]
  );
  verifyPipe(
    'fathomsToFeet',
    fathomsToFeet,
    new FathomsToFeetPipe(),
    null,
    [1],
    [[[2, 2], 12]]
  );
  verifyPipe(
    'feetToFathoms',
    feetToFathoms,
    new FeetToFathomsPipe(),
    null,
    [1],
    [[[12, 2], 2]]
  );
  verifyPipe(
    'furlongsToMeters',
    furlongsToMeters,
    new FurlongsToMetersPipe(),
    null,
    [1],
    [[[1, 3], 201.168]]
  );
  verifyPipe(
    'metersToFurlongs',
    metersToFurlongs,
    new MetersToFurlongsPipe(),
    null,
    [1],
    [[[201.168, 2], 1]]
  );
  verifyPipe(
    'furlongsToMiles',
    furlongsToMiles,
    new FurlongsToMilesPipe(),
    null,
    [1],
    [[[8, 2], 1]]
  );
  verifyPipe(
    'milesToFurlongs',
    milesToFurlongs,
    new MilesToFurlongsPipe(),
    null,
    [1],
    [[[1, 2], 8]]
  );
  verifyPipe(
    'lightYearsToKilometers',
    lightYearsToKilometers,
    new LightYearsToKilometersPipe(),
    null,
    [1],
    [[[1], 9460730472580.8]]
  );
  verifyPipe(
    'kilometersToLightYears',
    kilometersToLightYears,
    new KilometersToLightYearsPipe(),
    null,
    [1],
    [[[9460730472580.8], 1]]
  );
  verifyPipe(
    'parsecsToLightYears',
    parsecsToLightYears,
    new ParsecsToLightYearsPipe(),
    null,
    [1],
    [[[1, 4], 3.2616]]
  );
  verifyPipe(
    'lightYearsToParsecs',
    lightYearsToParsecs,
    new LightYearsToParsecsPipe(),
    null,
    [1],
    [[[3.2616, 2], 1]]
  );
  verifyPipe(
    'astronomicalUnitsToKilometers',
    astronomicalUnitsToKilometers,
    new AstronomicalUnitsToKilometersPipe(),
    null,
    [1],
    [[[1, 2], 149597870.7]]
  );
  verifyPipe(
    'kilometersToAstronomicalUnits',
    kilometersToAstronomicalUnits,
    new KilometersToAstronomicalUnitsPipe(),
    null,
    [1],
    [[[149597870.7, 2], 1]]
  );
  verifyPipe(
    'lightYearsToAstronomicalUnits',
    lightYearsToAstronomicalUnits,
    new LightYearsToAstronomicalUnitsPipe(),
    null,
    [1],
    [[[1, 4], 63241.0771]]
  );
  verifyPipe(
    'astronomicalUnitsToLightYears',
    astronomicalUnitsToLightYears,
    new AstronomicalUnitsToLightYearsPipe(),
    null,
    [1],
    [[[63241.0771, 2], 1]]
  );
  verifyPipe(
    'angstromsToNanometers',
    angstromsToNanometers,
    new AngstromsToNanometersPipe(),
    null,
    [1],
    [[[10, 2], 1]]
  );
  verifyPipe(
    'nanometersToAngstroms',
    nanometersToAngstroms,
    new NanometersToAngstromsPipe(),
    null,
    [1],
    [[[1, 2], 10]]
  );
  verifyPipe(
    'milsToMillimeters',
    milsToMillimeters,
    new MilsToMillimetersPipe(),
    null,
    [1],
    [[[100, 2], 2.54]]
  );
  verifyPipe(
    'millimetersToMils',
    millimetersToMils,
    new MillimetersToMilsPipe(),
    null,
    [1],
    [[[2.54, 2], 100]]
  );
  verifyPipe(
    'inchesToMils',
    inchesToMils,
    new InchesToMilsPipe(),
    null,
    [1],
    [[[0.5, 2], 500]]
  );
  verifyPipe(
    'milsToInches',
    milsToInches,
    new MilsToInchesPipe(),
    null,
    [1],
    [[[500, 2], 0.5]]
  );
  verifyPipe(
    'pointsToMillimeters',
    pointsToMillimeters,
    new PointsToMillimetersPipe(),
    null,
    [1],
    [[[72, 2], 25.4]]
  );
  verifyPipe(
    'millimetersToPoints',
    millimetersToPoints,
    new MillimetersToPointsPipe(),
    null,
    [1],
    [[[25.4, 2], 72]]
  );
  verifyPipe(
    'inchesToPoints',
    inchesToPoints,
    new InchesToPointsPipe(),
    null,
    [1],
    [[[2, 2], 144]]
  );
  verifyPipe(
    'pointsToInches',
    pointsToInches,
    new PointsToInchesPipe(),
    null,
    [1],
    [[[144, 2], 2]]
  );
  verifyPipe(
    'picasToPoints',
    picasToPoints,
    new PicasToPointsPipe(),
    null,
    [1],
    [[[3, 2], 36]]
  );
  verifyPipe(
    'pointsToPicas',
    pointsToPicas,
    new PointsToPicasPipe(),
    null,
    [1],
    [[[36, 2], 3]]
  );
  verifyPipe(
    'cssPixelsToPoints',
    cssPixelsToPoints,
    new CssPixelsToPointsPipe(),
    null,
    [1],
    [[[16, 2], 12]]
  );
  verifyPipe(
    'pointsToCssPixels',
    pointsToCssPixels,
    new PointsToCssPixelsPipe(),
    null,
    [1],
    [[[12, 2], 16]]
  );
  verifyPipe(
    'inchesToCssPixels',
    inchesToCssPixels,
    new InchesToCssPixelsPipe(),
    null,
    [1],
    [[[1, 2], 96]]
  );
  verifyPipe(
    'cssPixelsToInches',
    cssPixelsToInches,
    new CssPixelsToInchesPipe(),
    null,
    [1],
    [[[96, 2], 1]]
  );
  verifyPipe(
    'centimetersToCssPixels',
    centimetersToCssPixels,
    new CentimetersToCssPixelsPipe(),
    null,
    [1],
    [[[2.54, 2], 96]]
  );
  verifyPipe(
    'cssPixelsToCentimeters',
    cssPixelsToCentimeters,
    new CssPixelsToCentimetersPipe(),
    null,
    [1],
    [[[96, 2], 2.54]]
  );
  verifyPipe(
    'chainsToMeters',
    chainsToMeters,
    new ChainsToMetersPipe(),
    null,
    [1],
    [[[1, 4], 20.1168]]
  );
  verifyPipe(
    'metersToChains',
    metersToChains,
    new MetersToChainsPipe(),
    null,
    [1],
    [[[20.1168, 2], 1]]
  );
  verifyPipe(
    'handsToCentimeters',
    handsToCentimeters,
    new HandsToCentimetersPipe(),
    null,
    [1],
    [[[15, 2], 152.4]]
  );
  verifyPipe(
    'centimetersToHands',
    centimetersToHands,
    new CentimetersToHandsPipe(),
    null,
    [1],
    [[[152.4, 2], 15]]
  );
  verifyPipe(
    'handsToInches',
    handsToInches,
    new HandsToInchesPipe(),
    null,
    [1],
    [[[15, 2], 60]]
  );
  verifyPipe(
    'inchesToHands',
    inchesToHands,
    new InchesToHandsPipe(),
    null,
    [1],
    [[[60, 2], 15]]
  );
  verifyPipe(
    'leaguesToKilometers',
    leaguesToKilometers,
    new LeaguesToKilometersPipe(),
    null,
    [1],
    [[[1, 6], 4.828032]]
  );
  verifyPipe(
    'kilometersToLeagues',
    kilometersToLeagues,
    new KilometersToLeaguesPipe(),
    null,
    [1],
    [[[4.828032, 2], 1]]
  );
  verifyPipe(
    'kilogramsToGrams',
    kilogramsToGrams,
    new KilogramsToGramsPipe(),
    null,
    [1],
    [[[1.25, 2], 1250]]
  );
  verifyPipe(
    'gramsToKilograms',
    gramsToKilograms,
    new GramsToKilogramsPipe(),
    null,
    [1],
    [[[1250, 2], 1.25]]
  );
  verifyPipe(
    'gramsToMilligrams',
    gramsToMilligrams,
    new GramsToMilligramsPipe(),
    null,
    [1],
    [[[0.5, 2], 500]]
  );
  verifyPipe(
    'milligramsToGrams',
    milligramsToGrams,
    new MilligramsToGramsPipe(),
    null,
    [1],
    [[[500, 2], 0.5]]
  );
  verifyPipe(
    'milligramsToMicrograms',
    milligramsToMicrograms,
    new MilligramsToMicrogramsPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'microgramsToMilligrams',
    microgramsToMilligrams,
    new MicrogramsToMilligramsPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'kilogramsToPounds',
    kilogramsToPounds,
    new KilogramsToPoundsPipe(),
    null,
    [1],
    [[[70, 4], 154.3236]]
  );
  verifyPipe(
    'poundsToKilograms',
    poundsToKilograms,
    new PoundsToKilogramsPipe(),
    null,
    [1],
    [[[154.3236, 2], 70]]
  );
  verifyPipe(
    'ouncesToGrams',
    ouncesToGrams,
    new OuncesToGramsPipe(),
    null,
    [1],
    [[[8, 4], 226.7962]]
  );
  verifyPipe(
    'gramsToOunces',
    gramsToOunces,
    new GramsToOuncesPipe(),
    null,
    [1],
    [[[226.7962, 2], 8]]
  );
  verifyPipe(
    'poundsToOunces',
    poundsToOunces,
    new PoundsToOuncesPipe(),
    null,
    [1],
    [[[2, 2], 32]]
  );
  verifyPipe(
    'ouncesToPounds',
    ouncesToPounds,
    new OuncesToPoundsPipe(),
    null,
    [1],
    [[[32, 2], 2]]
  );
  verifyPipe(
    'stonesToKilograms',
    stonesToKilograms,
    new StonesToKilogramsPipe(),
    null,
    [1],
    [[[11, 4], 69.8532]]
  );
  verifyPipe(
    'kilogramsToStones',
    kilogramsToStones,
    new KilogramsToStonesPipe(),
    null,
    [1],
    [[[69.8532, 2], 11]]
  );
  verifyPipe(
    'stonesToPounds',
    stonesToPounds,
    new StonesToPoundsPipe(),
    null,
    [1],
    [[[10, 2], 140]]
  );
  verifyPipe(
    'poundsToStones',
    poundsToStones,
    new PoundsToStonesPipe(),
    null,
    [1],
    [[[140, 2], 10]]
  );
  verifyPipe(
    'tonnesToKilograms',
    tonnesToKilograms,
    new TonnesToKilogramsPipe(),
    null,
    [1],
    [[[2.5, 2], 2500]]
  );
  verifyPipe(
    'kilogramsToTonnes',
    kilogramsToTonnes,
    new KilogramsToTonnesPipe(),
    null,
    [1],
    [[[2500, 2], 2.5]]
  );
  verifyPipe(
    'tonnesToPounds',
    tonnesToPounds,
    new TonnesToPoundsPipe(),
    null,
    [1],
    [[[1, 4], 2204.6226]]
  );
  verifyPipe(
    'poundsToTonnes',
    poundsToTonnes,
    new PoundsToTonnesPipe(),
    null,
    [1],
    [[[2204.6226, 2], 1]]
  );
  verifyPipe(
    'shortTonsToPounds',
    shortTonsToPounds,
    new ShortTonsToPoundsPipe(),
    null,
    [1],
    [[[1, 2], 2000]]
  );
  verifyPipe(
    'poundsToShortTons',
    poundsToShortTons,
    new PoundsToShortTonsPipe(),
    null,
    [1],
    [[[2000, 2], 1]]
  );
  verifyPipe(
    'shortTonsToTonnes',
    shortTonsToTonnes,
    new ShortTonsToTonnesPipe(),
    null,
    [1],
    [[[10, 4], 9.0718]]
  );
  verifyPipe(
    'tonnesToShortTons',
    tonnesToShortTons,
    new TonnesToShortTonsPipe(),
    null,
    [1],
    [[[9.0718, 2], 10]]
  );
  verifyPipe(
    'longTonsToTonnes',
    longTonsToTonnes,
    new LongTonsToTonnesPipe(),
    null,
    [1],
    [[[10, 4], 10.1605]]
  );
  verifyPipe(
    'tonnesToLongTons',
    tonnesToLongTons,
    new TonnesToLongTonsPipe(),
    null,
    [1],
    [[[10.1605, 2], 10]]
  );
  verifyPipe(
    'longTonsToPounds',
    longTonsToPounds,
    new LongTonsToPoundsPipe(),
    null,
    [1],
    [[[1, 2], 2240]]
  );
  verifyPipe(
    'poundsToLongTons',
    poundsToLongTons,
    new PoundsToLongTonsPipe(),
    null,
    [1],
    [[[2240, 2], 1]]
  );
  verifyPipe(
    'caratsToGrams',
    caratsToGrams,
    new CaratsToGramsPipe(),
    null,
    [1],
    [[[5, 2], 1]]
  );
  verifyPipe(
    'gramsToCarats',
    gramsToCarats,
    new GramsToCaratsPipe(),
    null,
    [1],
    [[[1, 2], 5]]
  );
  verifyPipe(
    'grainsToMilligrams',
    grainsToMilligrams,
    new GrainsToMilligramsPipe(),
    null,
    [1],
    [[[1, 4], 64.7989]]
  );
  verifyPipe(
    'milligramsToGrains',
    milligramsToGrains,
    new MilligramsToGrainsPipe(),
    null,
    [1],
    [[[64.7989, 2], 1]]
  );
  verifyPipe(
    'troyOuncesToGrams',
    troyOuncesToGrams,
    new TroyOuncesToGramsPipe(),
    null,
    [1],
    [[[1, 4], 31.1035]]
  );
  verifyPipe(
    'gramsToTroyOunces',
    gramsToTroyOunces,
    new GramsToTroyOuncesPipe(),
    null,
    [1],
    [[[31.1035, 2], 1]]
  );
  verifyPipe(
    'troyOuncesToOunces',
    troyOuncesToOunces,
    new TroyOuncesToOuncesPipe(),
    null,
    [1],
    [[[1, 4], 1.0971]]
  );
  verifyPipe(
    'ouncesToTroyOunces',
    ouncesToTroyOunces,
    new OuncesToTroyOuncesPipe(),
    null,
    [1],
    [[[1.0971, 2], 1]]
  );
  verifyPipe(
    'poundsToGrams',
    poundsToGrams,
    new PoundsToGramsPipe(),
    null,
    [1],
    [[[1, 4], 453.5924]]
  );
  verifyPipe(
    'gramsToPounds',
    gramsToPounds,
    new GramsToPoundsPipe(),
    null,
    [1],
    [[[453.5924, 2], 1]]
  );
  verifyPipe(
    'kilogramsToOunces',
    kilogramsToOunces,
    new KilogramsToOuncesPipe(),
    null,
    [1],
    [[[1, 3], 35.274]]
  );
  verifyPipe(
    'ouncesToKilograms',
    ouncesToKilograms,
    new OuncesToKilogramsPipe(),
    null,
    [1],
    [[[35.274, 2], 1]]
  );
  verifyPipe(
    'squareMetersToSquareFeet',
    squareMetersToSquareFeet,
    new SquareMetersToSquareFeetPipe(),
    null,
    [1],
    [[[50, 4], 538.1955]]
  );
  verifyPipe(
    'squareFeetToSquareMeters',
    squareFeetToSquareMeters,
    new SquareFeetToSquareMetersPipe(),
    null,
    [1],
    [[[538.1955, 2], 50]]
  );
  verifyPipe(
    'squareMilesToSquareKilometers',
    squareMilesToSquareKilometers,
    new SquareMilesToSquareKilometersPipe(),
    null,
    [1],
    [[[1, 2], 2.59]]
  );
  verifyPipe(
    'squareKilometersToSquareMiles',
    squareKilometersToSquareMiles,
    new SquareKilometersToSquareMilesPipe(),
    null,
    [1],
    [[[2.59, 2], 1]]
  );
  verifyPipe(
    'hectaresToAcres',
    hectaresToAcres,
    new HectaresToAcresPipe(),
    null,
    [1],
    [[[1, 4], 2.4711]]
  );
  verifyPipe(
    'acresToHectares',
    acresToHectares,
    new AcresToHectaresPipe(),
    null,
    [1],
    [[[2.4711, 2], 1]]
  );
  verifyPipe(
    'hectaresToSquareMeters',
    hectaresToSquareMeters,
    new HectaresToSquareMetersPipe(),
    null,
    [1],
    [[[2, 2], 20000]]
  );
  verifyPipe(
    'squareMetersToHectares',
    squareMetersToHectares,
    new SquareMetersToHectaresPipe(),
    null,
    [1],
    [[[20000, 2], 2]]
  );
  verifyPipe(
    'acresToSquareFeet',
    acresToSquareFeet,
    new AcresToSquareFeetPipe(),
    null,
    [1],
    [[[1, 2], 43560]]
  );
  verifyPipe(
    'squareFeetToAcres',
    squareFeetToAcres,
    new SquareFeetToAcresPipe(),
    null,
    [1],
    [[[43560, 2], 1]]
  );
  verifyPipe(
    'acresToSquareMeters',
    acresToSquareMeters,
    new AcresToSquareMetersPipe(),
    null,
    [1],
    [[[1, 4], 4046.8564]]
  );
  verifyPipe(
    'squareMetersToAcres',
    squareMetersToAcres,
    new SquareMetersToAcresPipe(),
    null,
    [1],
    [[[4046.8564, 2], 1]]
  );
  verifyPipe(
    'squareInchesToSquareCentimeters',
    squareInchesToSquareCentimeters,
    new SquareInchesToSquareCentimetersPipe(),
    null,
    [1],
    [[[10, 3], 64.516]]
  );
  verifyPipe(
    'squareCentimetersToSquareInches',
    squareCentimetersToSquareInches,
    new SquareCentimetersToSquareInchesPipe(),
    null,
    [1],
    [[[64.516, 2], 10]]
  );
  verifyPipe(
    'squareYardsToSquareMeters',
    squareYardsToSquareMeters,
    new SquareYardsToSquareMetersPipe(),
    null,
    [1],
    [[[10, 4], 8.3613]]
  );
  verifyPipe(
    'squareMetersToSquareYards',
    squareMetersToSquareYards,
    new SquareMetersToSquareYardsPipe(),
    null,
    [1],
    [[[8.3613, 2], 10]]
  );
  verifyPipe(
    'squareMilesToAcres',
    squareMilesToAcres,
    new SquareMilesToAcresPipe(),
    null,
    [1],
    [[[1, 2], 640]]
  );
  verifyPipe(
    'acresToSquareMiles',
    acresToSquareMiles,
    new AcresToSquareMilesPipe(),
    null,
    [1],
    [[[640, 2], 1]]
  );
  verifyPipe(
    'squareKilometersToHectares',
    squareKilometersToHectares,
    new SquareKilometersToHectaresPipe(),
    null,
    [1],
    [[[3, 2], 300]]
  );
  verifyPipe(
    'hectaresToSquareKilometers',
    hectaresToSquareKilometers,
    new HectaresToSquareKilometersPipe(),
    null,
    [1],
    [[[300, 2], 3]]
  );
  verifyPipe(
    'squareMetersToSquareCentimeters',
    squareMetersToSquareCentimeters,
    new SquareMetersToSquareCentimetersPipe(),
    null,
    [1],
    [[[0.5, 2], 5000]]
  );
  verifyPipe(
    'squareCentimetersToSquareMeters',
    squareCentimetersToSquareMeters,
    new SquareCentimetersToSquareMetersPipe(),
    null,
    [1],
    [[[5000, 2], 0.5]]
  );
  verifyPipe(
    'squareFeetToSquareInches',
    squareFeetToSquareInches,
    new SquareFeetToSquareInchesPipe(),
    null,
    [1],
    [[[2, 2], 288]]
  );
  verifyPipe(
    'squareInchesToSquareFeet',
    squareInchesToSquareFeet,
    new SquareInchesToSquareFeetPipe(),
    null,
    [1],
    [[[288, 2], 2]]
  );
  verifyPipe(
    'squareYardsToSquareFeet',
    squareYardsToSquareFeet,
    new SquareYardsToSquareFeetPipe(),
    null,
    [1],
    [[[4, 2], 36]]
  );
  verifyPipe(
    'squareFeetToSquareYards',
    squareFeetToSquareYards,
    new SquareFeetToSquareYardsPipe(),
    null,
    [1],
    [[[36, 2], 4]]
  );
  verifyPipe(
    'usGallonsToLiters',
    usGallonsToLiters,
    new UsGallonsToLitersPipe(),
    null,
    [1],
    [[[10, 4], 37.8541]]
  );
  verifyPipe(
    'litersToUsGallons',
    litersToUsGallons,
    new LitersToUsGallonsPipe(),
    null,
    [1],
    [[[37.8541, 2], 10]]
  );
  verifyPipe(
    'ukGallonsToLiters',
    ukGallonsToLiters,
    new UkGallonsToLitersPipe(),
    null,
    [1],
    [[[10, 4], 45.4609]]
  );
  verifyPipe(
    'litersToUkGallons',
    litersToUkGallons,
    new LitersToUkGallonsPipe(),
    null,
    [1],
    [[[45.4609, 2], 10]]
  );
  verifyPipe(
    'litersToMilliliters',
    litersToMilliliters,
    new LitersToMillilitersPipe(),
    null,
    [1],
    [[[0.75, 2], 750]]
  );
  verifyPipe(
    'millilitersToLiters',
    millilitersToLiters,
    new MillilitersToLitersPipe(),
    null,
    [1],
    [[[750, 2], 0.75]]
  );
  verifyPipe(
    'usFluidOuncesToMilliliters',
    usFluidOuncesToMilliliters,
    new UsFluidOuncesToMillilitersPipe(),
    null,
    [1],
    [[[12, 4], 354.8824]]
  );
  verifyPipe(
    'millilitersToUsFluidOunces',
    millilitersToUsFluidOunces,
    new MillilitersToUsFluidOuncesPipe(),
    null,
    [1],
    [[[354.8824, 2], 12]]
  );
  verifyPipe(
    'litersToUsPints',
    litersToUsPints,
    new LitersToUsPintsPipe(),
    null,
    [1],
    [[[1, 4], 2.1134]]
  );
  verifyPipe(
    'usPintsToLiters',
    usPintsToLiters,
    new UsPintsToLitersPipe(),
    null,
    [1],
    [[[2.1134, 2], 1]]
  );
  verifyPipe(
    'litersToUsQuarts',
    litersToUsQuarts,
    new LitersToUsQuartsPipe(),
    null,
    [1],
    [[[1, 4], 1.0567]]
  );
  verifyPipe(
    'usQuartsToLiters',
    usQuartsToLiters,
    new UsQuartsToLitersPipe(),
    null,
    [1],
    [[[1.0567, 2], 1]]
  );
  verifyPipe(
    'usCupsToMilliliters',
    usCupsToMilliliters,
    new UsCupsToMillilitersPipe(),
    null,
    [1],
    [[[2, 4], 473.1765]]
  );
  verifyPipe(
    'millilitersToUsCups',
    millilitersToUsCups,
    new MillilitersToUsCupsPipe(),
    null,
    [1],
    [[[473.1765, 2], 2]]
  );
  verifyPipe(
    'tablespoonsToMilliliters',
    tablespoonsToMilliliters,
    new TablespoonsToMillilitersPipe(),
    null,
    [1],
    [[[1, 4], 14.7868]]
  );
  verifyPipe(
    'millilitersToTablespoons',
    millilitersToTablespoons,
    new MillilitersToTablespoonsPipe(),
    null,
    [1],
    [[[14.7868, 2], 1]]
  );
  verifyPipe(
    'teaspoonsToMilliliters',
    teaspoonsToMilliliters,
    new TeaspoonsToMillilitersPipe(),
    null,
    [1],
    [[[1, 4], 4.9289]]
  );
  verifyPipe(
    'millilitersToTeaspoons',
    millilitersToTeaspoons,
    new MillilitersToTeaspoonsPipe(),
    null,
    [1],
    [[[4.9289, 2], 1]]
  );
  verifyPipe(
    'tablespoonsToTeaspoons',
    tablespoonsToTeaspoons,
    new TablespoonsToTeaspoonsPipe(),
    null,
    [1],
    [[[2, 2], 6]]
  );
  verifyPipe(
    'teaspoonsToTablespoons',
    teaspoonsToTablespoons,
    new TeaspoonsToTablespoonsPipe(),
    null,
    [1],
    [[[6, 2], 2]]
  );
  verifyPipe(
    'usCupsToTablespoons',
    usCupsToTablespoons,
    new UsCupsToTablespoonsPipe(),
    null,
    [1],
    [[[1, 2], 16]]
  );
  verifyPipe(
    'tablespoonsToUsCups',
    tablespoonsToUsCups,
    new TablespoonsToUsCupsPipe(),
    null,
    [1],
    [[[16, 2], 1]]
  );
  verifyPipe(
    'usCupsToUsFluidOunces',
    usCupsToUsFluidOunces,
    new UsCupsToUsFluidOuncesPipe(),
    null,
    [1],
    [[[1, 2], 8]]
  );
  verifyPipe(
    'usFluidOuncesToUsCups',
    usFluidOuncesToUsCups,
    new UsFluidOuncesToUsCupsPipe(),
    null,
    [1],
    [[[8, 2], 1]]
  );
  verifyPipe(
    'usGallonsToUsQuarts',
    usGallonsToUsQuarts,
    new UsGallonsToUsQuartsPipe(),
    null,
    [1],
    [[[1, 2], 4]]
  );
  verifyPipe(
    'usQuartsToUsGallons',
    usQuartsToUsGallons,
    new UsQuartsToUsGallonsPipe(),
    null,
    [1],
    [[[4, 2], 1]]
  );
  verifyPipe(
    'usQuartsToUsPints',
    usQuartsToUsPints,
    new UsQuartsToUsPintsPipe(),
    null,
    [1],
    [[[1, 2], 2]]
  );
  verifyPipe(
    'usPintsToUsQuarts',
    usPintsToUsQuarts,
    new UsPintsToUsQuartsPipe(),
    null,
    [1],
    [[[2, 2], 1]]
  );
  verifyPipe(
    'usPintsToUsCups',
    usPintsToUsCups,
    new UsPintsToUsCupsPipe(),
    null,
    [1],
    [[[1, 2], 2]]
  );
  verifyPipe(
    'usCupsToUsPints',
    usCupsToUsPints,
    new UsCupsToUsPintsPipe(),
    null,
    [1],
    [[[2, 2], 1]]
  );
  verifyPipe(
    'cubicMetersToLiters',
    cubicMetersToLiters,
    new CubicMetersToLitersPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'litersToCubicMeters',
    litersToCubicMeters,
    new LitersToCubicMetersPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'cubicMetersToCubicFeet',
    cubicMetersToCubicFeet,
    new CubicMetersToCubicFeetPipe(),
    null,
    [1],
    [[[1, 4], 35.3147]]
  );
  verifyPipe(
    'cubicFeetToCubicMeters',
    cubicFeetToCubicMeters,
    new CubicFeetToCubicMetersPipe(),
    null,
    [1],
    [[[35.3147, 2], 1]]
  );
  verifyPipe(
    'cubicInchesToMilliliters',
    cubicInchesToMilliliters,
    new CubicInchesToMillilitersPipe(),
    null,
    [1],
    [[[1, 4], 16.3871]]
  );
  verifyPipe(
    'millilitersToCubicInches',
    millilitersToCubicInches,
    new MillilitersToCubicInchesPipe(),
    null,
    [1],
    [[[16.3871, 2], 1]]
  );
  verifyPipe(
    'cubicFeetToLiters',
    cubicFeetToLiters,
    new CubicFeetToLitersPipe(),
    null,
    [1],
    [[[1, 4], 28.3168]]
  );
  verifyPipe(
    'litersToCubicFeet',
    litersToCubicFeet,
    new LitersToCubicFeetPipe(),
    null,
    [1],
    [[[28.3168, 2], 1]]
  );
  verifyPipe(
    'cubicFeetToUsGallons',
    cubicFeetToUsGallons,
    new CubicFeetToUsGallonsPipe(),
    null,
    [1],
    [[[1, 4], 7.4805]]
  );
  verifyPipe(
    'usGallonsToCubicFeet',
    usGallonsToCubicFeet,
    new UsGallonsToCubicFeetPipe(),
    null,
    [1],
    [[[7.4805, 2], 1]]
  );
  verifyPipe(
    'cubicYardsToCubicMeters',
    cubicYardsToCubicMeters,
    new CubicYardsToCubicMetersPipe(),
    null,
    [1],
    [[[10, 4], 7.6455]]
  );
  verifyPipe(
    'cubicMetersToCubicYards',
    cubicMetersToCubicYards,
    new CubicMetersToCubicYardsPipe(),
    null,
    [1],
    [[[7.6455, 2], 10]]
  );
  verifyPipe(
    'oilBarrelsToLiters',
    oilBarrelsToLiters,
    new OilBarrelsToLitersPipe(),
    null,
    [1],
    [[[1, 4], 158.9873]]
  );
  verifyPipe(
    'litersToOilBarrels',
    litersToOilBarrels,
    new LitersToOilBarrelsPipe(),
    null,
    [1],
    [[[158.9873, 2], 1]]
  );
  verifyPipe(
    'oilBarrelsToUsGallons',
    oilBarrelsToUsGallons,
    new OilBarrelsToUsGallonsPipe(),
    null,
    [1],
    [[[1, 2], 42]]
  );
  verifyPipe(
    'usGallonsToOilBarrels',
    usGallonsToOilBarrels,
    new UsGallonsToOilBarrelsPipe(),
    null,
    [1],
    [[[42, 2], 1]]
  );
  verifyPipe(
    'ukGallonsToUsGallons',
    ukGallonsToUsGallons,
    new UkGallonsToUsGallonsPipe(),
    null,
    [1],
    [[[1, 4], 1.2009]]
  );
  verifyPipe(
    'usGallonsToUkGallons',
    usGallonsToUkGallons,
    new UsGallonsToUkGallonsPipe(),
    null,
    [1],
    [[[1.2009, 2], 1]]
  );
  verifyPipe(
    'ukPintsToMilliliters',
    ukPintsToMilliliters,
    new UkPintsToMillilitersPipe(),
    null,
    [1],
    [[[1, 4], 568.2613]]
  );
  verifyPipe(
    'millilitersToUkPints',
    millilitersToUkPints,
    new MillilitersToUkPintsPipe(),
    null,
    [1],
    [[[568.2613, 2], 1]]
  );
  verifyPipe(
    'usPintsToMilliliters',
    usPintsToMilliliters,
    new UsPintsToMillilitersPipe(),
    null,
    [1],
    [[[1, 4], 473.1765]]
  );
  verifyPipe(
    'millilitersToUsPints',
    millilitersToUsPints,
    new MillilitersToUsPintsPipe(),
    null,
    [1],
    [[[473.1765, 2], 1]]
  );
  verifyPipe(
    'ukFluidOuncesToMilliliters',
    ukFluidOuncesToMilliliters,
    new UkFluidOuncesToMillilitersPipe(),
    null,
    [1],
    [[[1, 4], 28.4131]]
  );
  verifyPipe(
    'millilitersToUkFluidOunces',
    millilitersToUkFluidOunces,
    new MillilitersToUkFluidOuncesPipe(),
    null,
    [1],
    [[[28.4131, 2], 1]]
  );
  verifyPipe(
    'acreFeetToCubicMeters',
    acreFeetToCubicMeters,
    new AcreFeetToCubicMetersPipe(),
    null,
    [1],
    [[[1, 4], 1233.4818]]
  );
  verifyPipe(
    'cubicMetersToAcreFeet',
    cubicMetersToAcreFeet,
    new CubicMetersToAcreFeetPipe(),
    null,
    [1],
    [[[1233.4818, 2], 1]]
  );
  verifyPipe(
    'usBushelsToLiters',
    usBushelsToLiters,
    new UsBushelsToLitersPipe(),
    null,
    [1],
    [[[1, 4], 35.2391]]
  );
  verifyPipe(
    'litersToUsBushels',
    litersToUsBushels,
    new LitersToUsBushelsPipe(),
    null,
    [1],
    [[[35.2391, 2], 1]]
  );
  verifyPipe(
    'decilitersToMilliliters',
    decilitersToMilliliters,
    new DecilitersToMillilitersPipe(),
    null,
    [1],
    [[[2, 2], 200]]
  );
  verifyPipe(
    'millilitersToDeciliters',
    millilitersToDeciliters,
    new MillilitersToDecilitersPipe(),
    null,
    [1],
    [[[200, 2], 2]]
  );
  verifyPipe(
    'centilitersToMilliliters',
    centilitersToMilliliters,
    new CentilitersToMillilitersPipe(),
    null,
    [1],
    [[[75, 2], 750]]
  );
  verifyPipe(
    'millilitersToCentiliters',
    millilitersToCentiliters,
    new MillilitersToCentilitersPipe(),
    null,
    [1],
    [[[750, 2], 75]]
  );
  verifyPipe(
    'milesPerHourToKilometersPerHour',
    milesPerHourToKilometersPerHour,
    new MilesPerHourToKilometersPerHourPipe(),
    null,
    [1],
    [[[60, 4], 96.5606]]
  );
  verifyPipe(
    'kilometersPerHourToMilesPerHour',
    kilometersPerHourToMilesPerHour,
    new KilometersPerHourToMilesPerHourPipe(),
    null,
    [1],
    [[[96.5606, 2], 60]]
  );
  verifyPipe(
    'metersPerSecondToKilometersPerHour',
    metersPerSecondToKilometersPerHour,
    new MetersPerSecondToKilometersPerHourPipe(),
    null,
    [1],
    [[[10, 2], 36]]
  );
  verifyPipe(
    'kilometersPerHourToMetersPerSecond',
    kilometersPerHourToMetersPerSecond,
    new KilometersPerHourToMetersPerSecondPipe(),
    null,
    [1],
    [[[36, 2], 10]]
  );
  verifyPipe(
    'milesPerHourToMetersPerSecond',
    milesPerHourToMetersPerSecond,
    new MilesPerHourToMetersPerSecondPipe(),
    null,
    [1],
    [[[100, 3], 44.704]]
  );
  verifyPipe(
    'metersPerSecondToMilesPerHour',
    metersPerSecondToMilesPerHour,
    new MetersPerSecondToMilesPerHourPipe(),
    null,
    [1],
    [[[44.704, 2], 100]]
  );
  verifyPipe(
    'knotsToKilometersPerHour',
    knotsToKilometersPerHour,
    new KnotsToKilometersPerHourPipe(),
    null,
    [1],
    [[[20, 2], 37.04]]
  );
  verifyPipe(
    'kilometersPerHourToKnots',
    kilometersPerHourToKnots,
    new KilometersPerHourToKnotsPipe(),
    null,
    [1],
    [[[37.04, 2], 20]]
  );
  verifyPipe(
    'knotsToMilesPerHour',
    knotsToMilesPerHour,
    new KnotsToMilesPerHourPipe(),
    null,
    [1],
    [[[100, 4], 115.0779]]
  );
  verifyPipe(
    'milesPerHourToKnots',
    milesPerHourToKnots,
    new MilesPerHourToKnotsPipe(),
    null,
    [1],
    [[[115.0779, 2], 100]]
  );
  verifyPipe(
    'knotsToMetersPerSecond',
    knotsToMetersPerSecond,
    new KnotsToMetersPerSecondPipe(),
    null,
    [1],
    [[[10, 4], 5.1444]]
  );
  verifyPipe(
    'metersPerSecondToKnots',
    metersPerSecondToKnots,
    new MetersPerSecondToKnotsPipe(),
    null,
    [1],
    [[[5.1444, 2], 10]]
  );
  verifyPipe(
    'feetPerSecondToMetersPerSecond',
    feetPerSecondToMetersPerSecond,
    new FeetPerSecondToMetersPerSecondPipe(),
    null,
    [1],
    [[[10, 3], 3.048]]
  );
  verifyPipe(
    'metersPerSecondToFeetPerSecond',
    metersPerSecondToFeetPerSecond,
    new MetersPerSecondToFeetPerSecondPipe(),
    null,
    [1],
    [[[3.048, 2], 10]]
  );
  verifyPipe(
    'milesPerHourToFeetPerSecond',
    milesPerHourToFeetPerSecond,
    new MilesPerHourToFeetPerSecondPipe(),
    null,
    [1],
    [[[60, 2], 88]]
  );
  verifyPipe(
    'feetPerSecondToMilesPerHour',
    feetPerSecondToMilesPerHour,
    new FeetPerSecondToMilesPerHourPipe(),
    null,
    [1],
    [[[88, 2], 60]]
  );
  verifyPipe(
    'machToKilometersPerHour',
    machToKilometersPerHour,
    new MachToKilometersPerHourPipe(),
    null,
    [1],
    [[[1, 3], 1225.044]]
  );
  verifyPipe(
    'kilometersPerHourToMach',
    kilometersPerHourToMach,
    new KilometersPerHourToMachPipe(),
    null,
    [1],
    [[[1225.044, 2], 1]]
  );
  verifyPipe(
    'secondsToMilliseconds',
    secondsToMilliseconds,
    new SecondsToMillisecondsPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'millisecondsToSeconds',
    millisecondsToSeconds,
    new MillisecondsToSecondsPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'minutesToSeconds',
    minutesToSeconds,
    new MinutesToSecondsPipe(),
    null,
    [1],
    [[[2.5, 2], 150]]
  );
  verifyPipe(
    'secondsToMinutes',
    secondsToMinutes,
    new SecondsToMinutesPipe(),
    null,
    [1],
    [[[150, 2], 2.5]]
  );
  verifyPipe(
    'hoursToMinutes',
    hoursToMinutes,
    new HoursToMinutesPipe(),
    null,
    [1],
    [[[1.5, 2], 90]]
  );
  verifyPipe(
    'minutesToHours',
    minutesToHours,
    new MinutesToHoursPipe(),
    null,
    [1],
    [[[90, 2], 1.5]]
  );
  verifyPipe(
    'daysToHours',
    daysToHours,
    new DaysToHoursPipe(),
    null,
    [1],
    [[[2, 2], 48]]
  );
  verifyPipe(
    'hoursToDays',
    hoursToDays,
    new HoursToDaysPipe(),
    null,
    [1],
    [[[48, 2], 2]]
  );
  verifyPipe(
    'weeksToDays',
    weeksToDays,
    new WeeksToDaysPipe(),
    null,
    [1],
    [[[2, 2], 14]]
  );
  verifyPipe(
    'daysToWeeks',
    daysToWeeks,
    new DaysToWeeksPipe(),
    null,
    [1],
    [[[14, 2], 2]]
  );
  verifyPipe(
    'hoursToSeconds',
    hoursToSeconds,
    new HoursToSecondsPipe(),
    null,
    [1],
    [[[1, 2], 3600]]
  );
  verifyPipe(
    'secondsToHours',
    secondsToHours,
    new SecondsToHoursPipe(),
    null,
    [1],
    [[[3600, 2], 1]]
  );
  verifyPipe(
    'daysToSeconds',
    daysToSeconds,
    new DaysToSecondsPipe(),
    null,
    [1],
    [[[1, 2], 86400]]
  );
  verifyPipe(
    'secondsToDays',
    secondsToDays,
    new SecondsToDaysPipe(),
    null,
    [1],
    [[[86400, 2], 1]]
  );
  verifyPipe(
    'daysToMinutes',
    daysToMinutes,
    new DaysToMinutesPipe(),
    null,
    [1],
    [[[1, 2], 1440]]
  );
  verifyPipe(
    'minutesToDays',
    minutesToDays,
    new MinutesToDaysPipe(),
    null,
    [1],
    [[[1440, 2], 1]]
  );
  verifyPipe(
    'weeksToHours',
    weeksToHours,
    new WeeksToHoursPipe(),
    null,
    [1],
    [[[1, 2], 168]]
  );
  verifyPipe(
    'hoursToWeeks',
    hoursToWeeks,
    new HoursToWeeksPipe(),
    null,
    [1],
    [[[168, 2], 1]]
  );
  verifyPipe(
    'averageYearsToDays',
    averageYearsToDays,
    new AverageYearsToDaysPipe(),
    null,
    [1],
    [[[1, 2], 365.25]]
  );
  verifyPipe(
    'daysToAverageYears',
    daysToAverageYears,
    new DaysToAverageYearsPipe(),
    null,
    [1],
    [[[365.25, 2], 1]]
  );
  verifyPipe(
    'averageYearsToWeeks',
    averageYearsToWeeks,
    new AverageYearsToWeeksPipe(),
    null,
    [1],
    [[[1, 4], 52.1786]]
  );
  verifyPipe(
    'weeksToAverageYears',
    weeksToAverageYears,
    new WeeksToAverageYearsPipe(),
    null,
    [1],
    [[[52.1786, 2], 1]]
  );
  verifyPipe(
    'averageMonthsToDays',
    averageMonthsToDays,
    new AverageMonthsToDaysPipe(),
    null,
    [1],
    [[[1, 4], 30.4375]]
  );
  verifyPipe(
    'daysToAverageMonths',
    daysToAverageMonths,
    new DaysToAverageMonthsPipe(),
    null,
    [1],
    [[[30.4375, 2], 1]]
  );
  verifyPipe(
    'millisecondsToMicroseconds',
    millisecondsToMicroseconds,
    new MillisecondsToMicrosecondsPipe(),
    null,
    [1],
    [[[0.25, 2], 250]]
  );
  verifyPipe(
    'microsecondsToMilliseconds',
    microsecondsToMilliseconds,
    new MicrosecondsToMillisecondsPipe(),
    null,
    [1],
    [[[250, 2], 0.25]]
  );
  verifyPipe(
    'microsecondsToNanoseconds',
    microsecondsToNanoseconds,
    new MicrosecondsToNanosecondsPipe(),
    null,
    [1],
    [[[0.5, 2], 500]]
  );
  verifyPipe(
    'nanosecondsToMicroseconds',
    nanosecondsToMicroseconds,
    new NanosecondsToMicrosecondsPipe(),
    null,
    [1],
    [[[500, 2], 0.5]]
  );
  verifyPipe(
    'minutesToMilliseconds',
    minutesToMilliseconds,
    new MinutesToMillisecondsPipe(),
    null,
    [1],
    [[[1, 2], 60000]]
  );
  verifyPipe(
    'millisecondsToMinutes',
    millisecondsToMinutes,
    new MillisecondsToMinutesPipe(),
    null,
    [1],
    [[[60000, 2], 1]]
  );
  verifyPipe(
    'hoursToMilliseconds',
    hoursToMilliseconds,
    new HoursToMillisecondsPipe(),
    null,
    [1],
    [[[1, 2], 3600000]]
  );
  verifyPipe(
    'millisecondsToHours',
    millisecondsToHours,
    new MillisecondsToHoursPipe(),
    null,
    [1],
    [[[3600000, 2], 1]]
  );
  verifyPipe(
    'bytesToBits',
    bytesToBits,
    new BytesToBitsPipe(),
    null,
    [1],
    [[[2, 2], 16]]
  );
  verifyPipe(
    'bitsToBytes',
    bitsToBytes,
    new BitsToBytesPipe(),
    null,
    [1],
    [[[16, 2], 2]]
  );
  verifyPipe(
    'kilobytesToBytes',
    kilobytesToBytes,
    new KilobytesToBytesPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'bytesToKilobytes',
    bytesToKilobytes,
    new BytesToKilobytesPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'megabytesToBytes',
    megabytesToBytes,
    new MegabytesToBytesPipe(),
    null,
    [1],
    [[[1.5, 2], 1500000]]
  );
  verifyPipe(
    'bytesToMegabytes',
    bytesToMegabytes,
    new BytesToMegabytesPipe(),
    null,
    [1],
    [[[1500000, 2], 1.5]]
  );
  verifyPipe(
    'gigabytesToBytes',
    gigabytesToBytes,
    new GigabytesToBytesPipe(),
    null,
    [1],
    [[[1], 1000000000]]
  );
  verifyPipe(
    'bytesToGigabytes',
    bytesToGigabytes,
    new BytesToGigabytesPipe(),
    null,
    [1],
    [[[1000000000], 1]]
  );
  verifyPipe(
    'terabytesToBytes',
    terabytesToBytes,
    new TerabytesToBytesPipe(),
    null,
    [1],
    [[[1], 1000000000000]]
  );
  verifyPipe(
    'bytesToTerabytes',
    bytesToTerabytes,
    new BytesToTerabytesPipe(),
    null,
    [1],
    [[[1000000000000], 1]]
  );
  verifyPipe(
    'megabytesToKilobytes',
    megabytesToKilobytes,
    new MegabytesToKilobytesPipe(),
    null,
    [1],
    [[[2, 2], 2000]]
  );
  verifyPipe(
    'kilobytesToMegabytes',
    kilobytesToMegabytes,
    new KilobytesToMegabytesPipe(),
    null,
    [1],
    [[[2000, 2], 2]]
  );
  verifyPipe(
    'gigabytesToMegabytes',
    gigabytesToMegabytes,
    new GigabytesToMegabytesPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'megabytesToGigabytes',
    megabytesToGigabytes,
    new MegabytesToGigabytesPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'terabytesToGigabytes',
    terabytesToGigabytes,
    new TerabytesToGigabytesPipe(),
    null,
    [1],
    [[[2, 2], 2000]]
  );
  verifyPipe(
    'gigabytesToTerabytes',
    gigabytesToTerabytes,
    new GigabytesToTerabytesPipe(),
    null,
    [1],
    [[[2000, 2], 2]]
  );
  verifyPipe(
    'petabytesToTerabytes',
    petabytesToTerabytes,
    new PetabytesToTerabytesPipe(),
    null,
    [1],
    [[[1, 2], 1000]]
  );
  verifyPipe(
    'terabytesToPetabytes',
    terabytesToPetabytes,
    new TerabytesToPetabytesPipe(),
    null,
    [1],
    [[[1000, 2], 1]]
  );
  verifyPipe(
    'kibibytesToBytes',
    kibibytesToBytes,
    new KibibytesToBytesPipe(),
    null,
    [1],
    [[[1, 2], 1024]]
  );
  verifyPipe(
    'bytesToKibibytes',
    bytesToKibibytes,
    new BytesToKibibytesPipe(),
    null,
    [1],
    [[[1024, 2], 1]]
  );
  verifyPipe(
    'mebibytesToBytes',
    mebibytesToBytes,
    new MebibytesToBytesPipe(),
    null,
    [1],
    [[[1, 2], 1048576]]
  );
  verifyPipe(
    'bytesToMebibytes',
    bytesToMebibytes,
    new BytesToMebibytesPipe(),
    null,
    [1],
    [[[1048576, 2], 1]]
  );
  verifyPipe(
    'gibibytesToBytes',
    gibibytesToBytes,
    new GibibytesToBytesPipe(),
    null,
    [1],
    [[[1], 1073741824]]
  );
  verifyPipe(
    'bytesToGibibytes',
    bytesToGibibytes,
    new BytesToGibibytesPipe(),
    null,
    [1],
    [[[1073741824], 1]]
  );
  verifyPipe(
    'mebibytesToKibibytes',
    mebibytesToKibibytes,
    new MebibytesToKibibytesPipe(),
    null,
    [1],
    [[[1, 2], 1024]]
  );
  verifyPipe(
    'kibibytesToMebibytes',
    kibibytesToMebibytes,
    new KibibytesToMebibytesPipe(),
    null,
    [1],
    [[[1024, 2], 1]]
  );
  verifyPipe(
    'gibibytesToMebibytes',
    gibibytesToMebibytes,
    new GibibytesToMebibytesPipe(),
    null,
    [1],
    [[[2, 2], 2048]]
  );
  verifyPipe(
    'mebibytesToGibibytes',
    mebibytesToGibibytes,
    new MebibytesToGibibytesPipe(),
    null,
    [1],
    [[[2048, 2], 2]]
  );
  verifyPipe(
    'tebibytesToGibibytes',
    tebibytesToGibibytes,
    new TebibytesToGibibytesPipe(),
    null,
    [1],
    [[[1, 2], 1024]]
  );
  verifyPipe(
    'gibibytesToTebibytes',
    gibibytesToTebibytes,
    new GibibytesToTebibytesPipe(),
    null,
    [1],
    [[[1024, 2], 1]]
  );
  verifyPipe(
    'mebibytesToMegabytes',
    mebibytesToMegabytes,
    new MebibytesToMegabytesPipe(),
    null,
    [1],
    [[[100, 4], 104.8576]]
  );
  verifyPipe(
    'megabytesToMebibytes',
    megabytesToMebibytes,
    new MegabytesToMebibytesPipe(),
    null,
    [1],
    [[[104.8576, 2], 100]]
  );
  verifyPipe(
    'gibibytesToGigabytes',
    gibibytesToGigabytes,
    new GibibytesToGigabytesPipe(),
    null,
    [1],
    [[[100, 4], 107.3742]]
  );
  verifyPipe(
    'gigabytesToGibibytes',
    gigabytesToGibibytes,
    new GigabytesToGibibytesPipe(),
    null,
    [1],
    [[[107.3742, 2], 100]]
  );
  verifyPipe(
    'tebibytesToTerabytes',
    tebibytesToTerabytes,
    new TebibytesToTerabytesPipe(),
    null,
    [1],
    [[[10, 4], 10.9951]]
  );
  verifyPipe(
    'terabytesToTebibytes',
    terabytesToTebibytes,
    new TerabytesToTebibytesPipe(),
    null,
    [1],
    [[[10.9951, 2], 10]]
  );
  verifyPipe(
    'megabytesPerSecondToMegabitsPerSecond',
    megabytesPerSecondToMegabitsPerSecond,
    new MegabytesPerSecondToMegabitsPerSecondPipe(),
    null,
    [1],
    [[[12.5, 2], 100]]
  );
  verifyPipe(
    'megabitsPerSecondToMegabytesPerSecond',
    megabitsPerSecondToMegabytesPerSecond,
    new MegabitsPerSecondToMegabytesPerSecondPipe(),
    null,
    [1],
    [[[100, 2], 12.5]]
  );
  verifyPipe(
    'megabitsPerSecondToKilobitsPerSecond',
    megabitsPerSecondToKilobitsPerSecond,
    new MegabitsPerSecondToKilobitsPerSecondPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'kilobitsPerSecondToMegabitsPerSecond',
    kilobitsPerSecondToMegabitsPerSecond,
    new KilobitsPerSecondToMegabitsPerSecondPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'gigabitsPerSecondToMegabitsPerSecond',
    gigabitsPerSecondToMegabitsPerSecond,
    new GigabitsPerSecondToMegabitsPerSecondPipe(),
    null,
    [1],
    [[[2.5, 2], 2500]]
  );
  verifyPipe(
    'megabitsPerSecondToGigabitsPerSecond',
    megabitsPerSecondToGigabitsPerSecond,
    new MegabitsPerSecondToGigabitsPerSecondPipe(),
    null,
    [1],
    [[[2500, 2], 2.5]]
  );
  verifyPipe(
    'megabitsPerSecondToBitsPerSecond',
    megabitsPerSecondToBitsPerSecond,
    new MegabitsPerSecondToBitsPerSecondPipe(),
    null,
    [1],
    [[[1, 2], 1000000]]
  );
  verifyPipe(
    'bitsPerSecondToMegabitsPerSecond',
    bitsPerSecondToMegabitsPerSecond,
    new BitsPerSecondToMegabitsPerSecondPipe(),
    null,
    [1],
    [[[1000000, 2], 1]]
  );
  verifyPipe(
    'mebibytesPerSecondToMegabitsPerSecond',
    mebibytesPerSecondToMegabitsPerSecond,
    new MebibytesPerSecondToMegabitsPerSecondPipe(),
    null,
    [1],
    [[[10, 4], 83.8861]]
  );
  verifyPipe(
    'megabitsPerSecondToMebibytesPerSecond',
    megabitsPerSecondToMebibytesPerSecond,
    new MegabitsPerSecondToMebibytesPerSecondPipe(),
    null,
    [1],
    [[[83.8861, 2], 10]]
  );
  verifyPipe(
    'caloriesToJoules',
    caloriesToJoules,
    new CaloriesToJoulesPipe(),
    null,
    [1],
    [[[10, 2], 41.84]]
  );
  verifyPipe(
    'joulesToCalories',
    joulesToCalories,
    new JoulesToCaloriesPipe(),
    null,
    [1],
    [[[41.84, 2], 10]]
  );
  verifyPipe(
    'kilocaloriesToKilojoules',
    kilocaloriesToKilojoules,
    new KilocaloriesToKilojoulesPipe(),
    null,
    [1],
    [[[250, 2], 1046]]
  );
  verifyPipe(
    'kilojoulesToKilocalories',
    kilojoulesToKilocalories,
    new KilojoulesToKilocaloriesPipe(),
    null,
    [1],
    [[[1046, 2], 250]]
  );
  verifyPipe(
    'kilojoulesToJoules',
    kilojoulesToJoules,
    new KilojoulesToJoulesPipe(),
    null,
    [1],
    [[[2, 2], 2000]]
  );
  verifyPipe(
    'joulesToKilojoules',
    joulesToKilojoules,
    new JoulesToKilojoulesPipe(),
    null,
    [1],
    [[[2000, 2], 2]]
  );
  verifyPipe(
    'kilowattHoursToMegajoules',
    kilowattHoursToMegajoules,
    new KilowattHoursToMegajoulesPipe(),
    null,
    [1],
    [[[1, 2], 3.6]]
  );
  verifyPipe(
    'megajoulesToKilowattHours',
    megajoulesToKilowattHours,
    new MegajoulesToKilowattHoursPipe(),
    null,
    [1],
    [[[3.6, 2], 1]]
  );
  verifyPipe(
    'wattHoursToJoules',
    wattHoursToJoules,
    new WattHoursToJoulesPipe(),
    null,
    [1],
    [[[1, 2], 3600]]
  );
  verifyPipe(
    'joulesToWattHours',
    joulesToWattHours,
    new JoulesToWattHoursPipe(),
    null,
    [1],
    [[[3600, 2], 1]]
  );
  verifyPipe(
    'btusToJoules',
    btusToJoules,
    new BtusToJoulesPipe(),
    null,
    [1],
    [[[1, 4], 1055.0559]]
  );
  verifyPipe(
    'joulesToBtus',
    joulesToBtus,
    new JoulesToBtusPipe(),
    null,
    [1],
    [[[1055.0559, 2], 1]]
  );
  verifyPipe(
    'kilowattHoursToBtus',
    kilowattHoursToBtus,
    new KilowattHoursToBtusPipe(),
    null,
    [1],
    [[[1, 4], 3412.1416]]
  );
  verifyPipe(
    'btusToKilowattHours',
    btusToKilowattHours,
    new BtusToKilowattHoursPipe(),
    null,
    [1],
    [[[3412.1416, 2], 1]]
  );
  verifyPipe(
    'electronvoltsToJoules',
    electronvoltsToJoules,
    new ElectronvoltsToJoulesPipe(),
    null,
    [1],
    [[[1], 1.602176634e-19]]
  );
  verifyPipe(
    'joulesToElectronvolts',
    joulesToElectronvolts,
    new JoulesToElectronvoltsPipe(),
    null,
    [1],
    [[[1.602176634e-19], 1]]
  );
  verifyPipe(
    'footPoundsToJoules',
    footPoundsToJoules,
    new FootPoundsToJoulesPipe(),
    null,
    [1],
    [[[1, 4], 1.3558]]
  );
  verifyPipe(
    'joulesToFootPounds',
    joulesToFootPounds,
    new JoulesToFootPoundsPipe(),
    null,
    [1],
    [[[1.3558, 2], 1]]
  );
  verifyPipe(
    'thermsToKilowattHours',
    thermsToKilowattHours,
    new ThermsToKilowattHoursPipe(),
    null,
    [1],
    [[[1, 4], 29.3071]]
  );
  verifyPipe(
    'kilowattHoursToTherms',
    kilowattHoursToTherms,
    new KilowattHoursToThermsPipe(),
    null,
    [1],
    [[[29.3071, 2], 1]]
  );
  verifyPipe(
    'kilowattHoursToKilocalories',
    kilowattHoursToKilocalories,
    new KilowattHoursToKilocaloriesPipe(),
    null,
    [1],
    [[[1, 4], 860.4207]]
  );
  verifyPipe(
    'kilocaloriesToKilowattHours',
    kilocaloriesToKilowattHours,
    new KilocaloriesToKilowattHoursPipe(),
    null,
    [1],
    [[[860.4207, 2], 1]]
  );
  verifyPipe(
    'tonsOfTntToGigajoules',
    tonsOfTntToGigajoules,
    new TonsOfTntToGigajoulesPipe(),
    null,
    [1],
    [[[1, 3], 4.184]]
  );
  verifyPipe(
    'gigajoulesToTonsOfTnt',
    gigajoulesToTonsOfTnt,
    new GigajoulesToTonsOfTntPipe(),
    null,
    [1],
    [[[4.184, 2], 1]]
  );
  verifyPipe(
    'kilowattsToWatts',
    kilowattsToWatts,
    new KilowattsToWattsPipe(),
    null,
    [1],
    [[[1.2, 2], 1200]]
  );
  verifyPipe(
    'wattsToKilowatts',
    wattsToKilowatts,
    new WattsToKilowattsPipe(),
    null,
    [1],
    [[[1200, 2], 1.2]]
  );
  verifyPipe(
    'kilowattsToHorsepower',
    kilowattsToHorsepower,
    new KilowattsToHorsepowerPipe(),
    null,
    [1],
    [[[100, 4], 134.1022]]
  );
  verifyPipe(
    'horsepowerToKilowatts',
    horsepowerToKilowatts,
    new HorsepowerToKilowattsPipe(),
    null,
    [1],
    [[[134.1022, 2], 100]]
  );
  verifyPipe(
    'horsepowerToWatts',
    horsepowerToWatts,
    new HorsepowerToWattsPipe(),
    null,
    [1],
    [[[1, 4], 745.6999]]
  );
  verifyPipe(
    'wattsToHorsepower',
    wattsToHorsepower,
    new WattsToHorsepowerPipe(),
    null,
    [1],
    [[[745.6999, 2], 1]]
  );
  verifyPipe(
    'megawattsToKilowatts',
    megawattsToKilowatts,
    new MegawattsToKilowattsPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'kilowattsToMegawatts',
    kilowattsToMegawatts,
    new KilowattsToMegawattsPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'metricHorsepowerToKilowatts',
    metricHorsepowerToKilowatts,
    new MetricHorsepowerToKilowattsPipe(),
    null,
    [1],
    [[[100, 4], 73.5499]]
  );
  verifyPipe(
    'kilowattsToMetricHorsepower',
    kilowattsToMetricHorsepower,
    new KilowattsToMetricHorsepowerPipe(),
    null,
    [1],
    [[[73.5499, 2], 100]]
  );
  verifyPipe(
    'horsepowerToMetricHorsepower',
    horsepowerToMetricHorsepower,
    new HorsepowerToMetricHorsepowerPipe(),
    null,
    [1],
    [[[100, 3], 101.387]]
  );
  verifyPipe(
    'metricHorsepowerToHorsepower',
    metricHorsepowerToHorsepower,
    new MetricHorsepowerToHorsepowerPipe(),
    null,
    [1],
    [[[101.387, 2], 100]]
  );
  verifyPipe(
    'wattsToBtusPerHour',
    wattsToBtusPerHour,
    new WattsToBtusPerHourPipe(),
    null,
    [1],
    [[[100, 4], 341.2142]]
  );
  verifyPipe(
    'btusPerHourToWatts',
    btusPerHourToWatts,
    new BtusPerHourToWattsPipe(),
    null,
    [1],
    [[[341.2142, 2], 100]]
  );
  verifyPipe(
    'refrigerationTonsToKilowatts',
    refrigerationTonsToKilowatts,
    new RefrigerationTonsToKilowattsPipe(),
    null,
    [1],
    [[[1, 4], 3.5169]]
  );
  verifyPipe(
    'kilowattsToRefrigerationTons',
    kilowattsToRefrigerationTons,
    new KilowattsToRefrigerationTonsPipe(),
    null,
    [1],
    [[[3.5169, 2], 1]]
  );
  verifyPipe(
    'kilowattsToBtusPerHour',
    kilowattsToBtusPerHour,
    new KilowattsToBtusPerHourPipe(),
    null,
    [1],
    [[[1, 4], 3412.1416]]
  );
  verifyPipe(
    'btusPerHourToKilowatts',
    btusPerHourToKilowatts,
    new BtusPerHourToKilowattsPipe(),
    null,
    [1],
    [[[3412.1416, 2], 1]]
  );
  verifyPipe(
    'kilopascalsToPascals',
    kilopascalsToPascals,
    new KilopascalsToPascalsPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'pascalsToKilopascals',
    pascalsToKilopascals,
    new PascalsToKilopascalsPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'psiToKilopascals',
    psiToKilopascals,
    new PsiToKilopascalsPipe(),
    null,
    [1],
    [[[32, 4], 220.6322]]
  );
  verifyPipe(
    'kilopascalsToPsi',
    kilopascalsToPsi,
    new KilopascalsToPsiPipe(),
    null,
    [1],
    [[[220.6322, 2], 32]]
  );
  verifyPipe(
    'barsToPsi',
    barsToPsi,
    new BarsToPsiPipe(),
    null,
    [1],
    [[[2, 4], 29.0075]]
  );
  verifyPipe(
    'psiToBars',
    psiToBars,
    new PsiToBarsPipe(),
    null,
    [1],
    [[[29.0075, 2], 2]]
  );
  verifyPipe(
    'barsToKilopascals',
    barsToKilopascals,
    new BarsToKilopascalsPipe(),
    null,
    [1],
    [[[2.5, 2], 250]]
  );
  verifyPipe(
    'kilopascalsToBars',
    kilopascalsToBars,
    new KilopascalsToBarsPipe(),
    null,
    [1],
    [[[250, 2], 2.5]]
  );
  verifyPipe(
    'atmospheresToKilopascals',
    atmospheresToKilopascals,
    new AtmospheresToKilopascalsPipe(),
    null,
    [1],
    [[[1, 3], 101.325]]
  );
  verifyPipe(
    'kilopascalsToAtmospheres',
    kilopascalsToAtmospheres,
    new KilopascalsToAtmospheresPipe(),
    null,
    [1],
    [[[101.325, 2], 1]]
  );
  verifyPipe(
    'atmospheresToPsi',
    atmospheresToPsi,
    new AtmospheresToPsiPipe(),
    null,
    [1],
    [[[1, 4], 14.6959]]
  );
  verifyPipe(
    'psiToAtmospheres',
    psiToAtmospheres,
    new PsiToAtmospheresPipe(),
    null,
    [1],
    [[[14.6959, 2], 1]]
  );
  verifyPipe(
    'atmospheresToBars',
    atmospheresToBars,
    new AtmospheresToBarsPipe(),
    null,
    [1],
    [[[1, 4], 1.0133]]
  );
  verifyPipe(
    'barsToAtmospheres',
    barsToAtmospheres,
    new BarsToAtmospheresPipe(),
    null,
    [1],
    [[[1.0133, 2], 1]]
  );
  verifyPipe(
    'millimetersOfMercuryToKilopascals',
    millimetersOfMercuryToKilopascals,
    new MillimetersOfMercuryToKilopascalsPipe(),
    null,
    [1],
    [[[120, 4], 15.9987]]
  );
  verifyPipe(
    'kilopascalsToMillimetersOfMercury',
    kilopascalsToMillimetersOfMercury,
    new KilopascalsToMillimetersOfMercuryPipe(),
    null,
    [1],
    [[[15.9987, 2], 120]]
  );
  verifyPipe(
    'inchesOfMercuryToHectopascals',
    inchesOfMercuryToHectopascals,
    new InchesOfMercuryToHectopascalsPipe(),
    null,
    [1],
    [[[29.92, 4], 1013.2075]]
  );
  verifyPipe(
    'hectopascalsToInchesOfMercury',
    hectopascalsToInchesOfMercury,
    new HectopascalsToInchesOfMercuryPipe(),
    null,
    [1],
    [[[1013.2075, 2], 29.92]]
  );
  verifyPipe(
    'hectopascalsToMillimetersOfMercury',
    hectopascalsToMillimetersOfMercury,
    new HectopascalsToMillimetersOfMercuryPipe(),
    null,
    [1],
    [[[1013.25, 2], 760]]
  );
  verifyPipe(
    'millimetersOfMercuryToHectopascals',
    millimetersOfMercuryToHectopascals,
    new MillimetersOfMercuryToHectopascalsPipe(),
    null,
    [1],
    [[[760, 2], 1013.25]]
  );
  verifyPipe(
    'torrToPascals',
    torrToPascals,
    new TorrToPascalsPipe(),
    null,
    [1],
    [[[1, 4], 133.3224]]
  );
  verifyPipe(
    'pascalsToTorr',
    pascalsToTorr,
    new PascalsToTorrPipe(),
    null,
    [1],
    [[[133.3224, 2], 1]]
  );
  verifyPipe(
    'megapascalsToPsi',
    megapascalsToPsi,
    new MegapascalsToPsiPipe(),
    null,
    [1],
    [[[1, 4], 145.0377]]
  );
  verifyPipe(
    'psiToMegapascals',
    psiToMegapascals,
    new PsiToMegapascalsPipe(),
    null,
    [1],
    [[[145.0377, 2], 1]]
  );
  verifyPipe(
    'megapascalsToBars',
    megapascalsToBars,
    new MegapascalsToBarsPipe(),
    null,
    [1],
    [[[1, 2], 10]]
  );
  verifyPipe(
    'barsToMegapascals',
    barsToMegapascals,
    new BarsToMegapascalsPipe(),
    null,
    [1],
    [[[10, 2], 1]]
  );
  verifyPipe(
    'atmospheresToTorr',
    atmospheresToTorr,
    new AtmospheresToTorrPipe(),
    null,
    [1],
    [[[1, 2], 760]]
  );
  verifyPipe(
    'torrToAtmospheres',
    torrToAtmospheres,
    new TorrToAtmospheresPipe(),
    null,
    [1],
    [[[760, 2], 1]]
  );
  verifyPipe(
    'degreesToRadians',
    degreesToRadians,
    new DegreesToRadiansPipe(),
    null,
    [1],
    [[[180, 4], 3.1416]]
  );
  verifyPipe(
    'radiansToDegrees',
    radiansToDegrees,
    new RadiansToDegreesPipe(),
    null,
    [1],
    [[[3.1416, 2], 180]]
  );
  verifyPipe(
    'degreesToGradians',
    degreesToGradians,
    new DegreesToGradiansPipe(),
    null,
    [1],
    [[[90, 2], 100]]
  );
  verifyPipe(
    'gradiansToDegrees',
    gradiansToDegrees,
    new GradiansToDegreesPipe(),
    null,
    [1],
    [[[100, 2], 90]]
  );
  verifyPipe(
    'radiansToGradians',
    radiansToGradians,
    new RadiansToGradiansPipe(),
    null,
    [1],
    [[[1, 3], 63.662]]
  );
  verifyPipe(
    'gradiansToRadians',
    gradiansToRadians,
    new GradiansToRadiansPipe(),
    null,
    [1],
    [[[63.662, 2], 1]]
  );
  verifyPipe(
    'turnsToDegrees',
    turnsToDegrees,
    new TurnsToDegreesPipe(),
    null,
    [1],
    [[[0.5, 2], 180]]
  );
  verifyPipe(
    'degreesToTurns',
    degreesToTurns,
    new DegreesToTurnsPipe(),
    null,
    [1],
    [[[180, 2], 0.5]]
  );
  verifyPipe(
    'degreesToArcminutes',
    degreesToArcminutes,
    new DegreesToArcminutesPipe(),
    null,
    [1],
    [[[1, 2], 60]]
  );
  verifyPipe(
    'arcminutesToDegrees',
    arcminutesToDegrees,
    new ArcminutesToDegreesPipe(),
    null,
    [1],
    [[[60, 2], 1]]
  );
  verifyPipe(
    'degreesToArcseconds',
    degreesToArcseconds,
    new DegreesToArcsecondsPipe(),
    null,
    [1],
    [[[1, 2], 3600]]
  );
  verifyPipe(
    'arcsecondsToDegrees',
    arcsecondsToDegrees,
    new ArcsecondsToDegreesPipe(),
    null,
    [1],
    [[[3600, 2], 1]]
  );
  verifyPipe(
    'arcminutesToArcseconds',
    arcminutesToArcseconds,
    new ArcminutesToArcsecondsPipe(),
    null,
    [1],
    [[[2, 2], 120]]
  );
  verifyPipe(
    'arcsecondsToArcminutes',
    arcsecondsToArcminutes,
    new ArcsecondsToArcminutesPipe(),
    null,
    [1],
    [[[120, 2], 2]]
  );
  verifyPipe(
    'degreesToMilliradians',
    degreesToMilliradians,
    new DegreesToMilliradiansPipe(),
    null,
    [1],
    [[[1, 4], 17.4533]]
  );
  verifyPipe(
    'milliradiansToDegrees',
    milliradiansToDegrees,
    new MilliradiansToDegreesPipe(),
    null,
    [1],
    [[[17.4533, 2], 1]]
  );
  verifyPipe(
    'turnsToRadians',
    turnsToRadians,
    new TurnsToRadiansPipe(),
    null,
    [1],
    [[[1, 4], 6.2832]]
  );
  verifyPipe(
    'radiansToTurns',
    radiansToTurns,
    new RadiansToTurnsPipe(),
    null,
    [1],
    [[[6.2832, 2], 1]]
  );
  verifyPipe(
    'kilohertzToHertz',
    kilohertzToHertz,
    new KilohertzToHertzPipe(),
    null,
    [1],
    [[[44.1, 2], 44100]]
  );
  verifyPipe(
    'hertzToKilohertz',
    hertzToKilohertz,
    new HertzToKilohertzPipe(),
    null,
    [1],
    [[[44100, 2], 44.1]]
  );
  verifyPipe(
    'megahertzToKilohertz',
    megahertzToKilohertz,
    new MegahertzToKilohertzPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'kilohertzToMegahertz',
    kilohertzToMegahertz,
    new KilohertzToMegahertzPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'gigahertzToMegahertz',
    gigahertzToMegahertz,
    new GigahertzToMegahertzPipe(),
    null,
    [1],
    [[[3.2, 2], 3200]]
  );
  verifyPipe(
    'megahertzToGigahertz',
    megahertzToGigahertz,
    new MegahertzToGigahertzPipe(),
    null,
    [1],
    [[[3200, 2], 3.2]]
  );
  verifyPipe(
    'hertzToRevolutionsPerMinute',
    hertzToRevolutionsPerMinute,
    new HertzToRevolutionsPerMinutePipe(),
    null,
    [1],
    [[[50, 2], 3000]]
  );
  verifyPipe(
    'revolutionsPerMinuteToHertz',
    revolutionsPerMinuteToHertz,
    new RevolutionsPerMinuteToHertzPipe(),
    null,
    [1],
    [[[3000, 2], 50]]
  );
  verifyPipe(
    'radiansPerSecondToRevolutionsPerMinute',
    radiansPerSecondToRevolutionsPerMinute,
    new RadiansPerSecondToRevolutionsPerMinutePipe(),
    null,
    [1],
    [[[10, 3], 95.493]]
  );
  verifyPipe(
    'revolutionsPerMinuteToRadiansPerSecond',
    revolutionsPerMinuteToRadiansPerSecond,
    new RevolutionsPerMinuteToRadiansPerSecondPipe(),
    null,
    [1],
    [[[95.493, 2], 10]]
  );
  verifyPipe(
    'hertzToRadiansPerSecond',
    hertzToRadiansPerSecond,
    new HertzToRadiansPerSecondPipe(),
    null,
    [1],
    [[[1, 4], 6.2832]]
  );
  verifyPipe(
    'radiansPerSecondToHertz',
    radiansPerSecondToHertz,
    new RadiansPerSecondToHertzPipe(),
    null,
    [1],
    [[[6.2832, 2], 1]]
  );
  verifyPipe(
    'hertzToBeatsPerMinute',
    hertzToBeatsPerMinute,
    new HertzToBeatsPerMinutePipe(),
    null,
    [1],
    [[[2, 2], 120]]
  );
  verifyPipe(
    'beatsPerMinuteToHertz',
    beatsPerMinuteToHertz,
    new BeatsPerMinuteToHertzPipe(),
    null,
    [1],
    [[[120, 2], 2]]
  );
  verifyPipe(
    'poundsForceToNewtons',
    poundsForceToNewtons,
    new PoundsForceToNewtonsPipe(),
    null,
    [1],
    [[[10, 4], 44.4822]]
  );
  verifyPipe(
    'newtonsToPoundsForce',
    newtonsToPoundsForce,
    new NewtonsToPoundsForcePipe(),
    null,
    [1],
    [[[44.4822, 2], 10]]
  );
  verifyPipe(
    'kilogramsForceToNewtons',
    kilogramsForceToNewtons,
    new KilogramsForceToNewtonsPipe(),
    null,
    [1],
    [[[1, 4], 9.8067]]
  );
  verifyPipe(
    'newtonsToKilogramsForce',
    newtonsToKilogramsForce,
    new NewtonsToKilogramsForcePipe(),
    null,
    [1],
    [[[9.8067, 2], 1]]
  );
  verifyPipe(
    'kilonewtonsToNewtons',
    kilonewtonsToNewtons,
    new KilonewtonsToNewtonsPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'newtonsToKilonewtons',
    newtonsToKilonewtons,
    new NewtonsToKilonewtonsPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'newtonsToDynes',
    newtonsToDynes,
    new NewtonsToDynesPipe(),
    null,
    [1],
    [[[1, 2], 100000]]
  );
  verifyPipe(
    'dynesToNewtons',
    dynesToNewtons,
    new DynesToNewtonsPipe(),
    null,
    [1],
    [[[100000, 2], 1]]
  );
  verifyPipe(
    'kilogramsForceToPoundsForce',
    kilogramsForceToPoundsForce,
    new KilogramsForceToPoundsForcePipe(),
    null,
    [1],
    [[[1, 4], 2.2046]]
  );
  verifyPipe(
    'poundsForceToKilogramsForce',
    poundsForceToKilogramsForce,
    new PoundsForceToKilogramsForcePipe(),
    null,
    [1],
    [[[2.2046, 2], 1]]
  );
  verifyPipe(
    'kilonewtonsToPoundsForce',
    kilonewtonsToPoundsForce,
    new KilonewtonsToPoundsForcePipe(),
    null,
    [1],
    [[[1, 4], 224.8089]]
  );
  verifyPipe(
    'poundsForceToKilonewtons',
    poundsForceToKilonewtons,
    new PoundsForceToKilonewtonsPipe(),
    null,
    [1],
    [[[224.8089, 2], 1]]
  );
  verifyPipe(
    'poundFeetToNewtonMeters',
    poundFeetToNewtonMeters,
    new PoundFeetToNewtonMetersPipe(),
    null,
    [1],
    [[[100, 4], 135.5818]]
  );
  verifyPipe(
    'newtonMetersToPoundFeet',
    newtonMetersToPoundFeet,
    new NewtonMetersToPoundFeetPipe(),
    null,
    [1],
    [[[135.5818, 2], 100]]
  );
  verifyPipe(
    'newtonMetersToPoundInches',
    newtonMetersToPoundInches,
    new NewtonMetersToPoundInchesPipe(),
    null,
    [1],
    [[[1, 4], 8.8507]]
  );
  verifyPipe(
    'poundInchesToNewtonMeters',
    poundInchesToNewtonMeters,
    new PoundInchesToNewtonMetersPipe(),
    null,
    [1],
    [[[8.8507, 2], 1]]
  );
  verifyPipe(
    'newtonMetersToKilogramForceCentimeters',
    newtonMetersToKilogramForceCentimeters,
    new NewtonMetersToKilogramForceCentimetersPipe(),
    null,
    [1],
    [[[1, 4], 10.1972]]
  );
  verifyPipe(
    'kilogramForceCentimetersToNewtonMeters',
    kilogramForceCentimetersToNewtonMeters,
    new KilogramForceCentimetersToNewtonMetersPipe(),
    null,
    [1],
    [[[10.1972, 2], 1]]
  );
  verifyPipe(
    'poundFeetToPoundInches',
    poundFeetToPoundInches,
    new PoundFeetToPoundInchesPipe(),
    null,
    [1],
    [[[2, 2], 24]]
  );
  verifyPipe(
    'poundInchesToPoundFeet',
    poundInchesToPoundFeet,
    new PoundInchesToPoundFeetPipe(),
    null,
    [1],
    [[[24, 2], 2]]
  );
  verifyPipe(
    'gramsPerCubicCentimeterToKilogramsPerCubicMeter',
    gramsPerCubicCentimeterToKilogramsPerCubicMeter,
    new GramsPerCubicCentimeterToKilogramsPerCubicMeterPipe(),
    null,
    [1],
    [[[1.025, 2], 1025]]
  );
  verifyPipe(
    'kilogramsPerCubicMeterToGramsPerCubicCentimeter',
    kilogramsPerCubicMeterToGramsPerCubicCentimeter,
    new KilogramsPerCubicMeterToGramsPerCubicCentimeterPipe(),
    null,
    [1],
    [[[1025, 3], 1.025]]
  );
  verifyPipe(
    'poundsPerCubicFootToKilogramsPerCubicMeter',
    poundsPerCubicFootToKilogramsPerCubicMeter,
    new PoundsPerCubicFootToKilogramsPerCubicMeterPipe(),
    null,
    [1],
    [[[1, 4], 16.0185]]
  );
  verifyPipe(
    'kilogramsPerCubicMeterToPoundsPerCubicFoot',
    kilogramsPerCubicMeterToPoundsPerCubicFoot,
    new KilogramsPerCubicMeterToPoundsPerCubicFootPipe(),
    null,
    [1],
    [[[16.0185, 2], 1]]
  );
  verifyPipe(
    'gramsPerCubicCentimeterToPoundsPerCubicFoot',
    gramsPerCubicCentimeterToPoundsPerCubicFoot,
    new GramsPerCubicCentimeterToPoundsPerCubicFootPipe(),
    null,
    [1],
    [[[1, 3], 62.428]]
  );
  verifyPipe(
    'poundsPerCubicFootToGramsPerCubicCentimeter',
    poundsPerCubicFootToGramsPerCubicCentimeter,
    new PoundsPerCubicFootToGramsPerCubicCentimeterPipe(),
    null,
    [1],
    [[[62.428, 2], 1]]
  );
  verifyPipe(
    'usGallonsPerMinuteToLitersPerMinute',
    usGallonsPerMinuteToLitersPerMinute,
    new UsGallonsPerMinuteToLitersPerMinutePipe(),
    null,
    [1],
    [[[10, 4], 37.8541]]
  );
  verifyPipe(
    'litersPerMinuteToUsGallonsPerMinute',
    litersPerMinuteToUsGallonsPerMinute,
    new LitersPerMinuteToUsGallonsPerMinutePipe(),
    null,
    [1],
    [[[37.8541, 2], 10]]
  );
  verifyPipe(
    'cubicMetersPerHourToLitersPerMinute',
    cubicMetersPerHourToLitersPerMinute,
    new CubicMetersPerHourToLitersPerMinutePipe(),
    null,
    [1],
    [[[6, 2], 100]]
  );
  verifyPipe(
    'litersPerMinuteToCubicMetersPerHour',
    litersPerMinuteToCubicMetersPerHour,
    new LitersPerMinuteToCubicMetersPerHourPipe(),
    null,
    [1],
    [[[100, 2], 6]]
  );
  verifyPipe(
    'cubicMetersPerHourToCubicFeetPerMinute',
    cubicMetersPerHourToCubicFeetPerMinute,
    new CubicMetersPerHourToCubicFeetPerMinutePipe(),
    null,
    [1],
    [[[100, 4], 58.8578]]
  );
  verifyPipe(
    'cubicFeetPerMinuteToCubicMetersPerHour',
    cubicFeetPerMinuteToCubicMetersPerHour,
    new CubicFeetPerMinuteToCubicMetersPerHourPipe(),
    null,
    [1],
    [[[58.8578, 2], 100]]
  );
  verifyPipe(
    'litersPerSecondToLitersPerMinute',
    litersPerSecondToLitersPerMinute,
    new LitersPerSecondToLitersPerMinutePipe(),
    null,
    [1],
    [[[2, 2], 120]]
  );
  verifyPipe(
    'litersPerMinuteToLitersPerSecond',
    litersPerMinuteToLitersPerSecond,
    new LitersPerMinuteToLitersPerSecondPipe(),
    null,
    [1],
    [[[120, 2], 2]]
  );
  verifyPipe(
    'litersPerSecondToCubicFeetPerMinute',
    litersPerSecondToCubicFeetPerMinute,
    new LitersPerSecondToCubicFeetPerMinutePipe(),
    null,
    [1],
    [[[100, 3], 211.888]]
  );
  verifyPipe(
    'cubicFeetPerMinuteToLitersPerSecond',
    cubicFeetPerMinuteToLitersPerSecond,
    new CubicFeetPerMinuteToLitersPerSecondPipe(),
    null,
    [1],
    [[[211.888, 2], 100]]
  );
  verifyPipe(
    'amperesToMilliamperes',
    amperesToMilliamperes,
    new AmperesToMilliamperesPipe(),
    null,
    [1],
    [[[1.5, 2], 1500]]
  );
  verifyPipe(
    'milliamperesToAmperes',
    milliamperesToAmperes,
    new MilliamperesToAmperesPipe(),
    null,
    [1],
    [[[1500, 2], 1.5]]
  );
  verifyPipe(
    'voltsToMillivolts',
    voltsToMillivolts,
    new VoltsToMillivoltsPipe(),
    null,
    [1],
    [[[3.3, 2], 3300]]
  );
  verifyPipe(
    'millivoltsToVolts',
    millivoltsToVolts,
    new MillivoltsToVoltsPipe(),
    null,
    [1],
    [[[3300, 2], 3.3]]
  );
  verifyPipe(
    'kilovoltsToVolts',
    kilovoltsToVolts,
    new KilovoltsToVoltsPipe(),
    null,
    [1],
    [[[11, 2], 11000]]
  );
  verifyPipe(
    'voltsToKilovolts',
    voltsToKilovolts,
    new VoltsToKilovoltsPipe(),
    null,
    [1],
    [[[11000, 2], 11]]
  );
  verifyPipe(
    'kiloohmsToOhms',
    kiloohmsToOhms,
    new KiloohmsToOhmsPipe(),
    null,
    [1],
    [[[4.7, 2], 4700]]
  );
  verifyPipe(
    'ohmsToKiloohms',
    ohmsToKiloohms,
    new OhmsToKiloohmsPipe(),
    null,
    [1],
    [[[4700, 2], 4.7]]
  );
  verifyPipe(
    'megaohmsToKiloohms',
    megaohmsToKiloohms,
    new MegaohmsToKiloohmsPipe(),
    null,
    [1],
    [[[2.2, 2], 2200]]
  );
  verifyPipe(
    'kiloohmsToMegaohms',
    kiloohmsToMegaohms,
    new KiloohmsToMegaohmsPipe(),
    null,
    [1],
    [[[2200, 2], 2.2]]
  );
  verifyPipe(
    'microfaradsToNanofarads',
    microfaradsToNanofarads,
    new MicrofaradsToNanofaradsPipe(),
    null,
    [1],
    [[[0.1, 2], 100]]
  );
  verifyPipe(
    'nanofaradsToMicrofarads',
    nanofaradsToMicrofarads,
    new NanofaradsToMicrofaradsPipe(),
    null,
    [1],
    [[[100, 2], 0.1]]
  );
  verifyPipe(
    'nanofaradsToPicofarads',
    nanofaradsToPicofarads,
    new NanofaradsToPicofaradsPipe(),
    null,
    [1],
    [[[4.7, 2], 4700]]
  );
  verifyPipe(
    'picofaradsToNanofarads',
    picofaradsToNanofarads,
    new PicofaradsToNanofaradsPipe(),
    null,
    [1],
    [[[4700, 2], 4.7]]
  );
  verifyPipe(
    'millihenriesToMicrohenries',
    millihenriesToMicrohenries,
    new MillihenriesToMicrohenriesPipe(),
    null,
    [1],
    [[[2.2, 2], 2200]]
  );
  verifyPipe(
    'microhenriesToMillihenries',
    microhenriesToMillihenries,
    new MicrohenriesToMillihenriesPipe(),
    null,
    [1],
    [[[2200, 2], 2.2]]
  );
  verifyPipe(
    'ampereHoursToMilliampereHours',
    ampereHoursToMilliampereHours,
    new AmpereHoursToMilliampereHoursPipe(),
    null,
    [1],
    [[[5, 2], 5000]]
  );
  verifyPipe(
    'milliampereHoursToAmpereHours',
    milliampereHoursToAmpereHours,
    new MilliampereHoursToAmpereHoursPipe(),
    null,
    [1],
    [[[5000, 2], 5]]
  );
  verifyPipe(
    'ampereHoursToCoulombs',
    ampereHoursToCoulombs,
    new AmpereHoursToCoulombsPipe(),
    null,
    [1],
    [[[1, 2], 3600]]
  );
  verifyPipe(
    'coulombsToAmpereHours',
    coulombsToAmpereHours,
    new CoulombsToAmpereHoursPipe(),
    null,
    [1],
    [[[3600, 2], 1]]
  );
  verifyPipe(
    'footCandlesToLux',
    footCandlesToLux,
    new FootCandlesToLuxPipe(),
    null,
    [1],
    [[[50, 4], 538.1955]]
  );
  verifyPipe(
    'luxToFootCandles',
    luxToFootCandles,
    new LuxToFootCandlesPipe(),
    null,
    [1],
    [[[538.1955, 2], 50]]
  );
  verifyPipe(
    'teslaToGauss',
    teslaToGauss,
    new TeslaToGaussPipe(),
    null,
    [1],
    [[[1.5, 2], 15000]]
  );
  verifyPipe(
    'gaussToTesla',
    gaussToTesla,
    new GaussToTeslaPipe(),
    null,
    [1],
    [[[15000, 2], 1.5]]
  );
  verifyPipe(
    'gaussToMicrotesla',
    gaussToMicrotesla,
    new GaussToMicroteslaPipe(),
    null,
    [1],
    [[[0.5, 2], 50]]
  );
  verifyPipe(
    'microteslaToGauss',
    microteslaToGauss,
    new MicroteslaToGaussPipe(),
    null,
    [1],
    [[[50, 2], 0.5]]
  );
  verifyPipe(
    'sievertsToRem',
    sievertsToRem,
    new SievertsToRemPipe(),
    null,
    [1],
    [[[1, 2], 100]]
  );
  verifyPipe(
    'remToSieverts',
    remToSieverts,
    new RemToSievertsPipe(),
    null,
    [1],
    [[[100, 2], 1]]
  );
  verifyPipe(
    'millisievertsToMicrosieverts',
    millisievertsToMicrosieverts,
    new MillisievertsToMicrosievertsPipe(),
    null,
    [1],
    [[[2.4, 2], 2400]]
  );
  verifyPipe(
    'microsievertsToMillisieverts',
    microsievertsToMillisieverts,
    new MicrosievertsToMillisievertsPipe(),
    null,
    [1],
    [[[2400, 2], 2.4]]
  );
  verifyPipe(
    'milliremToMicrosieverts',
    milliremToMicrosieverts,
    new MilliremToMicrosievertsPipe(),
    null,
    [1],
    [[[10, 2], 100]]
  );
  verifyPipe(
    'microsievertsToMillirem',
    microsievertsToMillirem,
    new MicrosievertsToMilliremPipe(),
    null,
    [1],
    [[[100, 2], 10]]
  );
  verifyPipe(
    'curiesToBecquerels',
    curiesToBecquerels,
    new CuriesToBecquerelsPipe(),
    null,
    [1],
    [[[1], 37000000000]]
  );
  verifyPipe(
    'becquerelsToCuries',
    becquerelsToCuries,
    new BecquerelsToCuriesPipe(),
    null,
    [1],
    [[[37000000000], 1]]
  );
  verifyPipe(
    'standardGravitiesToMetersPerSecondSquared',
    standardGravitiesToMetersPerSecondSquared,
    new StandardGravitiesToMetersPerSecondSquaredPipe(),
    null,
    [1],
    [[[2, 4], 19.6133]]
  );
  verifyPipe(
    'metersPerSecondSquaredToStandardGravities',
    metersPerSecondSquaredToStandardGravities,
    new MetersPerSecondSquaredToStandardGravitiesPipe(),
    null,
    [1],
    [[[19.6133, 2], 2]]
  );
  verifyPipe(
    'feetPerSecondSquaredToMetersPerSecondSquared',
    feetPerSecondSquaredToMetersPerSecondSquared,
    new FeetPerSecondSquaredToMetersPerSecondSquaredPipe(),
    null,
    [1],
    [[[100, 2], 30.48]]
  );
  verifyPipe(
    'metersPerSecondSquaredToFeetPerSecondSquared',
    metersPerSecondSquaredToFeetPerSecondSquared,
    new MetersPerSecondSquaredToFeetPerSecondSquaredPipe(),
    null,
    [1],
    [[[30.48, 2], 100]]
  );
  verifyPipe(
    'celsiusToFahrenheit',
    celsiusToFahrenheit,
    new CelsiusToFahrenheitPipe(),
    null,
    [1],
    [[[21.5, 1], 70.7]]
  );
  verifyPipe(
    'fahrenheitToCelsius',
    fahrenheitToCelsius,
    new FahrenheitToCelsiusPipe(),
    null,
    [1],
    [[[98.6, 1], 37]]
  );
  verifyPipe(
    'celsiusToKelvin',
    celsiusToKelvin,
    new CelsiusToKelvinPipe(),
    null,
    [1],
    [[[25], 298.15]]
  );
  verifyPipe(
    'kelvinToCelsius',
    kelvinToCelsius,
    new KelvinToCelsiusPipe(),
    null,
    [1],
    [[[300], 26.85]]
  );
  verifyPipe(
    'fahrenheitToKelvin',
    fahrenheitToKelvin,
    new FahrenheitToKelvinPipe(),
    null,
    [1],
    [[[212], 373.15]]
  );
  verifyPipe(
    'kelvinToFahrenheit',
    kelvinToFahrenheit,
    new KelvinToFahrenheitPipe(),
    null,
    [1],
    [[[273.15], 32]]
  );
  verifyPipe(
    'celsiusToRankine',
    celsiusToRankine,
    new CelsiusToRankinePipe(),
    null,
    [1],
    [[[0], 491.67]]
  );
  verifyPipe(
    'rankineToCelsius',
    rankineToCelsius,
    new RankineToCelsiusPipe(),
    null,
    [1],
    [[[671.67], 100]]
  );
  verifyPipe(
    'fahrenheitToRankine',
    fahrenheitToRankine,
    new FahrenheitToRankinePipe(),
    null,
    [1],
    [[[32], 491.67]]
  );
  verifyPipe(
    'rankineToFahrenheit',
    rankineToFahrenheit,
    new RankineToFahrenheitPipe(),
    null,
    [1],
    [[[671.67], 212]]
  );
  verifyPipe(
    'celsiusToReaumur',
    celsiusToReaumur,
    new CelsiusToReaumurPipe(),
    null,
    [1],
    [[[100], 80]]
  );
  verifyPipe(
    'reaumurToCelsius',
    reaumurToCelsius,
    new ReaumurToCelsiusPipe(),
    null,
    [1],
    [[[80], 100]]
  );
  verifyPipe(
    'minutesPerKilometerToMinutesPerMile',
    minutesPerKilometerToMinutesPerMile,
    new MinutesPerKilometerToMinutesPerMilePipe(),
    null,
    [1],
    [[[5, 2], 8.05]]
  );
  verifyPipe(
    'minutesPerMileToMinutesPerKilometer',
    minutesPerMileToMinutesPerKilometer,
    new MinutesPerMileToMinutesPerKilometerPipe(),
    null,
    [1],
    [[[8, 2], 4.97]]
  );
  verifyPipe(
    'paceToKilometersPerHour',
    paceToKilometersPerHour,
    new PaceToKilometersPerHourPipe(),
    null,
    [1],
    [
      [[5], 12],
      [[0], null],
    ]
  );
  verifyPipe(
    'kilometersPerHourToPace',
    kilometersPerHourToPace,
    new KilometersPerHourToPacePipe(),
    null,
    [1],
    [
      [[12], 5],
      [[0], null],
    ]
  );
  verifyPipe(
    'usMpgToLitersPer100Kilometers',
    usMpgToLitersPer100Kilometers,
    new UsMpgToLitersPer100KilometersPipe(),
    null,
    [1],
    [
      [[30, 2], 7.84],
      [[0], null],
    ]
  );
  verifyPipe(
    'litersPer100KilometersToUsMpg',
    litersPer100KilometersToUsMpg,
    new LitersPer100KilometersToUsMpgPipe(),
    null,
    [1],
    [
      [[8, 2], 29.4],
      [[0], null],
    ]
  );
  verifyPipe(
    'ukMpgToLitersPer100Kilometers',
    ukMpgToLitersPer100Kilometers,
    new UkMpgToLitersPer100KilometersPipe(),
    null,
    [1],
    [
      [[40, 2], 7.06],
      [[0], null],
    ]
  );
  verifyPipe(
    'litersPer100KilometersToUkMpg',
    litersPer100KilometersToUkMpg,
    new LitersPer100KilometersToUkMpgPipe(),
    null,
    [1],
    [
      [[5, 1], 56.5],
      [[0], null],
    ]
  );
  verifyPipe(
    'kilometersPerLiterToLitersPer100Kilometers',
    kilometersPerLiterToLitersPer100Kilometers,
    new KilometersPerLiterToLitersPer100KilometersPipe(),
    null,
    [1],
    [
      [[20], 5],
      [[0], null],
    ]
  );
  verifyPipe(
    'litersPer100KilometersToKilometersPerLiter',
    litersPer100KilometersToKilometersPerLiter,
    new LitersPer100KilometersToKilometersPerLiterPipe(),
    null,
    [1],
    [
      [[5], 20],
      [[0], null],
    ]
  );
  verifyPipe(
    'beatsPerMinuteToMilliseconds',
    beatsPerMinuteToMilliseconds,
    new BeatsPerMinuteToMillisecondsPipe(),
    null,
    [1],
    [
      [[120], 500],
      [[0], null],
    ]
  );
  verifyPipe(
    'millisecondsToBeatsPerMinute',
    millisecondsToBeatsPerMinute,
    new MillisecondsToBeatsPerMinutePipe(),
    null,
    [1],
    [
      [[500], 120],
      [[0], null],
    ]
  );
  verifyPipe(
    'glucoseMgDlToMmolL',
    glucoseMgDlToMmolL,
    new GlucoseMgDlToMmolLPipe(),
    null,
    [1],
    [[[100, 2], 5.55]]
  );
  verifyPipe(
    'glucoseMmolLToMgDl',
    glucoseMmolLToMgDl,
    new GlucoseMmolLToMgDlPipe(),
    null,
    [1],
    [[[5.5, 0], 99]]
  );
  verifyPipe(
    'cholesterolMgDlToMmolL',
    cholesterolMgDlToMmolL,
    new CholesterolMgDlToMmolLPipe(),
    null,
    [1],
    [[[200, 2], 5.17]]
  );
  verifyPipe(
    'cholesterolMmolLToMgDl',
    cholesterolMmolLToMgDl,
    new CholesterolMmolLToMgDlPipe(),
    null,
    [1],
    [[[5, 0], 193]]
  );
  verifyPipe(
    'hba1cPercentToMmolMol',
    hba1cPercentToMmolMol,
    new Hba1cPercentToMmolMolPipe(),
    null,
    [1],
    [[[7, 0], 53]]
  );
  verifyPipe(
    'hba1cMmolMolToPercent',
    hba1cMmolMolToPercent,
    new Hba1cMmolMolToPercentPipe(),
    null,
    [1],
    [[[48, 1], 6.5]]
  );
});
