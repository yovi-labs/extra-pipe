// Generated from statistics.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumbers } from '../../internal/transform';
import {
  sumOf,
  productOf,
  meanOf,
  medianOf,
  modesOf,
  smallestOf,
  largestOf,
  spreadOf,
  varianceOf,
  sampleVariance,
  standardDeviation,
  sampleStandardDeviation,
  standardError,
  coefficientOfVariation,
  geometricMean,
  harmonicMean,
  rootMeanSquare,
  trimmedMean,
  meanAbsoluteDeviation,
  medianAbsoluteDeviation,
  quartilesOf,
  interquartileRange,
  fiveNumberSummary,
  skewnessOf,
  zScores,
  normalizeSeries,
  sharesOfTotal,
  wholePercentages,
  rankValues,
  differencesOf,
  percentChanges,
  runningMaximum,
  runningMinimum,
  maximumDrawdown,
  exponentialSmoothing,
  movingSum,
  movingMedian,
  outliersOf,
  withoutOutliers,
  correlationWith,
  covarianceWith,
  trendSlope,
  trendLine,
  euclideanDistance,
  cosineSimilarity,
  meanAbsoluteError,
  indexToBase,
  roundSeries,
  percentileRank,
  indexOfLargest,
  indexOfSmallest,
  downsampleSeries,
  giniCoefficient,
} from './statistics.functions';
/** Add up a list of numbers. */
@Pipe({ name: 'sumOf', standalone: true, pure: true })
export class SumOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return sumOf(value);
  }
}
/** Multiply a list of numbers. */
@Pipe({ name: 'productOf', standalone: true, pure: true })
export class ProductOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return productOf(value);
  }
}
/** Average of a list of numbers. */
@Pipe({ name: 'meanOf', standalone: true, pure: true })
export class MeanOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return meanOf(value);
  }
}
/** Middle value of a list of numbers. */
@Pipe({ name: 'medianOf', standalone: true, pure: true })
export class MedianOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return medianOf(value);
  }
}
/** Most frequent numbers, in ascending order. */
@Pipe({ name: 'modesOf', standalone: true, pure: true })
export class ModesOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return modesOf(value);
  }
}
/** Smallest number in a list. */
@Pipe({ name: 'smallestOf', standalone: true, pure: true })
export class SmallestOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return smallestOf(value);
  }
}
/** Largest number in a list. */
@Pipe({ name: 'largestOf', standalone: true, pure: true })
export class LargestOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return largestOf(value);
  }
}
/** Difference between the largest and smallest number. */
@Pipe({ name: 'spreadOf', standalone: true, pure: true })
export class SpreadOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return spreadOf(value);
  }
}
/** Population variance. */
@Pipe({ name: 'varianceOf', standalone: true, pure: true })
export class VarianceOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return varianceOf(value);
  }
}
/** Sample variance, dividing by n − 1. */
@Pipe({ name: 'sampleVariance', standalone: true, pure: true })
export class SampleVariancePipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return sampleVariance(value);
  }
}
/** Population standard deviation. */
@Pipe({ name: 'standardDeviation', standalone: true, pure: true })
export class StandardDeviationPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return standardDeviation(value);
  }
}
/** Sample standard deviation, dividing by n − 1. */
@Pipe({ name: 'sampleStandardDeviation', standalone: true, pure: true })
export class SampleStandardDeviationPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return sampleStandardDeviation(value);
  }
}
/** Standard error of the mean. */
@Pipe({ name: 'standardError', standalone: true, pure: true })
export class StandardErrorPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return standardError(value);
  }
}
/** Standard deviation relative to the mean, in percent. */
@Pipe({ name: 'coefficientOfVariation', standalone: true, pure: true })
export class CoefficientOfVariationPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return coefficientOfVariation(value);
  }
}
/** Average growth factor of positive numbers. */
@Pipe({ name: 'geometricMean', standalone: true, pure: true })
export class GeometricMeanPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return geometricMean(value);
  }
}
/** Average of rates, such as speeds over equal distances. */
@Pipe({ name: 'harmonicMean', standalone: true, pure: true })
export class HarmonicMeanPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return harmonicMean(value);
  }
}
/** Square root of the average square. */
@Pipe({ name: 'rootMeanSquare', standalone: true, pure: true })
export class RootMeanSquarePipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return rootMeanSquare(value);
  }
}
/** Average after dropping a percentage of values from each end. */
@Pipe({ name: 'trimmedMean', standalone: true, pure: true })
export class TrimmedMeanPipe implements PipeTransform {
  transform(value: MaybeNumbers, trimPercent = 10): number | null {
    return trimmedMean(value, trimPercent);
  }
}
/** Average distance from the mean. */
@Pipe({ name: 'meanAbsoluteDeviation', standalone: true, pure: true })
export class MeanAbsoluteDeviationPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return meanAbsoluteDeviation(value);
  }
}
/** Median distance from the median, robust to outliers. */
@Pipe({ name: 'medianAbsoluteDeviation', standalone: true, pure: true })
export class MedianAbsoluteDeviationPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return medianAbsoluteDeviation(value);
  }
}
/** Lower quartile, median and upper quartile. */
@Pipe({ name: 'quartilesOf', standalone: true, pure: true })
export class QuartilesOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return quartilesOf(value);
  }
}
/** Width of the middle half of the data. */
@Pipe({ name: 'interquartileRange', standalone: true, pure: true })
export class InterquartileRangePipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return interquartileRange(value);
  }
}
/** Minimum, quartiles and maximum, ready for a box plot. */
@Pipe({ name: 'fiveNumberSummary', standalone: true, pure: true })
export class FiveNumberSummaryPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return fiveNumberSummary(value);
  }
}
/** Asymmetry of a distribution; positive means a longer right tail. */
@Pipe({ name: 'skewnessOf', standalone: true, pure: true })
export class SkewnessOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return skewnessOf(value);
  }
}
/** Distance of each value from the mean in standard deviations. */
@Pipe({ name: 'zScores', standalone: true, pure: true })
export class ZScoresPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return zScores(value);
  }
}
/** Scale a series so its smallest value is 0 and its largest is 1. */
@Pipe({ name: 'normalizeSeries', standalone: true, pure: true })
export class NormalizeSeriesPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return normalizeSeries(value);
  }
}
/** Each value as a percentage of the total. */
@Pipe({ name: 'sharesOfTotal', standalone: true, pure: true })
export class SharesOfTotalPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return sharesOfTotal(value);
  }
}
/** Whole percentages that always add up to 100. */
@Pipe({ name: 'wholePercentages', standalone: true, pure: true })
export class WholePercentagesPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return wholePercentages(value);
  }
}
/** Position of each value from highest to lowest; ties share a rank. */
@Pipe({ name: 'rankValues', standalone: true, pure: true })
export class RankValuesPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return rankValues(value);
  }
}
/** Change between neighbouring values. */
@Pipe({ name: 'differencesOf', standalone: true, pure: true })
export class DifferencesOfPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return differencesOf(value);
  }
}
/** Percentage change between neighbouring values. */
@Pipe({ name: 'percentChanges', standalone: true, pure: true })
export class PercentChangesPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return percentChanges(value);
  }
}
/** Highest value reached so far at each point. */
@Pipe({ name: 'runningMaximum', standalone: true, pure: true })
export class RunningMaximumPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return runningMaximum(value);
  }
}
/** Lowest value reached so far at each point. */
@Pipe({ name: 'runningMinimum', standalone: true, pure: true })
export class RunningMinimumPipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return runningMinimum(value);
  }
}
/** Largest percentage drop from an earlier peak. */
@Pipe({ name: 'maximumDrawdown', standalone: true, pure: true })
export class MaximumDrawdownPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return maximumDrawdown(value);
  }
}
/** Smooth a series, giving recent values more weight. */
@Pipe({ name: 'exponentialSmoothing', standalone: true, pure: true })
export class ExponentialSmoothingPipe implements PipeTransform {
  transform(value: MaybeNumbers, weight = 0.3): number[] {
    return exponentialSmoothing(value, weight);
  }
}
/** Sum of each full window of neighbouring values. */
@Pipe({ name: 'movingSum', standalone: true, pure: true })
export class MovingSumPipe implements PipeTransform {
  transform(value: MaybeNumbers, windowSize = 3): number[] {
    return movingSum(value, windowSize);
  }
}
/** Median of each full window, ignoring single spikes. */
@Pipe({ name: 'movingMedian', standalone: true, pure: true })
export class MovingMedianPipe implements PipeTransform {
  transform(value: MaybeNumbers, windowSize = 3): number[] {
    return movingMedian(value, windowSize);
  }
}
/** Values far outside the middle half of the data. */
@Pipe({ name: 'outliersOf', standalone: true, pure: true })
export class OutliersOfPipe implements PipeTransform {
  transform(value: MaybeNumbers, multiplier = 1.5): number[] {
    return outliersOf(value, multiplier);
  }
}
/** Series without values far outside the middle half. */
@Pipe({ name: 'withoutOutliers', standalone: true, pure: true })
export class WithoutOutliersPipe implements PipeTransform {
  transform(value: MaybeNumbers, multiplier = 1.5): number[] {
    return withoutOutliers(value, multiplier);
  }
}
/** Pearson correlation of two equally long series, from -1 to 1. */
@Pipe({ name: 'correlationWith', standalone: true, pure: true })
export class CorrelationWithPipe implements PipeTransform {
  transform(value: MaybeNumbers, other: readonly number[]): number | null {
    return correlationWith(value, other);
  }
}
/** Population covariance of two equally long series. */
@Pipe({ name: 'covarianceWith', standalone: true, pure: true })
export class CovarianceWithPipe implements PipeTransform {
  transform(value: MaybeNumbers, other: readonly number[]): number | null {
    return covarianceWith(value, other);
  }
}
/** Average change per step of the best-fitting line. */
@Pipe({ name: 'trendSlope', standalone: true, pure: true })
export class TrendSlopePipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return trendSlope(value);
  }
}
/** Points of the best-fitting straight line. */
@Pipe({ name: 'trendLine', standalone: true, pure: true })
export class TrendLinePipe implements PipeTransform {
  transform(value: MaybeNumbers): number[] {
    return trendLine(value);
  }
}
/** Straight-line distance between two points. */
@Pipe({ name: 'euclideanDistance', standalone: true, pure: true })
export class EuclideanDistancePipe implements PipeTransform {
  transform(value: MaybeNumbers, other: readonly number[]): number | null {
    return euclideanDistance(value, other);
  }
}
/** Similarity of two vectors by direction, from -1 to 1. */
@Pipe({ name: 'cosineSimilarity', standalone: true, pure: true })
export class CosineSimilarityPipe implements PipeTransform {
  transform(value: MaybeNumbers, other: readonly number[]): number | null {
    return cosineSimilarity(value, other);
  }
}
/** Average size of the error against actual values. */
@Pipe({ name: 'meanAbsoluteError', standalone: true, pure: true })
export class MeanAbsoluteErrorPipe implements PipeTransform {
  transform(value: MaybeNumbers, actual: readonly number[]): number | null {
    return meanAbsoluteError(value, actual);
  }
}
/** Express a series relative to its first value, which becomes the base. */
@Pipe({ name: 'indexToBase', standalone: true, pure: true })
export class IndexToBasePipe implements PipeTransform {
  transform(value: MaybeNumbers, base = 100): number[] {
    return indexToBase(value, base);
  }
}
/** Round every number in a series. */
@Pipe({ name: 'roundSeries', standalone: true, pure: true })
export class RoundSeriesPipe implements PipeTransform {
  transform(value: MaybeNumbers, precision = 0): number[] {
    return roundSeries(value, precision);
  }
}
/** Percentage of values at or below a number. */
@Pipe({ name: 'percentileRank', standalone: true, pure: true })
export class PercentileRankPipe implements PipeTransform {
  transform(value: MaybeNumbers, target: number): number | null {
    return percentileRank(value, target);
  }
}
/** Position of the largest number, counting from 0. */
@Pipe({ name: 'indexOfLargest', standalone: true, pure: true })
export class IndexOfLargestPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return indexOfLargest(value);
  }
}
/** Position of the smallest number, counting from 0. */
@Pipe({ name: 'indexOfSmallest', standalone: true, pure: true })
export class IndexOfSmallestPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return indexOfSmallest(value);
  }
}
/** Reduce a long series to a number of averaged points. */
@Pipe({ name: 'downsampleSeries', standalone: true, pure: true })
export class DownsampleSeriesPipe implements PipeTransform {
  transform(value: MaybeNumbers, points: number): number[] {
    return downsampleSeries(value, points);
  }
}
/** Inequality of nonnegative values, from 0 (equal) towards 1. */
@Pipe({ name: 'giniCoefficient', standalone: true, pure: true })
export class GiniCoefficientPipe implements PipeTransform {
  transform(value: MaybeNumbers): number | null {
    return giniCoefficient(value);
  }
}
