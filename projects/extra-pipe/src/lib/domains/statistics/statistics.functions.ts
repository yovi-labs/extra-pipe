import { clean, convertWith, MaybeNumbers } from '../../internal/transform';
import { finite, integer, numbers } from '../../internal/validation';

type Values = readonly number[];
function measure(
  value: MaybeNumbers,
  calculate: (values: Values) => number | null,
  minimum = 1
): number | null {
  return numbers(value) && value.length >= minimum
    ? convertWith(0, () => calculate(value))
    : null;
}
function series(
  value: MaybeNumbers,
  transform: (values: Values) => (number | null)[]
): number[] {
  if (!numbers(value)) return [];
  const result = transform(value);
  return result.every(finite) ? result.map(item => clean(item) + 0) : [];
}
function pairs(
  value: MaybeNumbers,
  other: Values,
  calculate: (a: Values, b: Values) => number | null,
  minimum = 1
): number | null {
  return numbers(other) && value?.length === other.length
    ? measure(value, a => calculate(a, other), minimum)
    : null;
}
const sum = (values: Values): number =>
  values.reduce((total, v) => total + v, 0);
const mean = (values: Values): number => sum(values) / values.length;
const ascending = (values: Values): number[] =>
  [...values].sort((a, b) => a - b);
const largest = (values: Values): number =>
  values.reduce((a, b) => (b > a ? b : a));
const smallest = (values: Values): number =>
  values.reduce((a, b) => (b < a ? b : a));
function squares(values: Values): number {
  const center = mean(values);
  return values.reduce((total, v) => total + (v - center) ** 2, 0);
}
const deviation = (values: Values): number =>
  Math.sqrt(squares(values) / values.length);
function quantile(values: Values, fraction: number): number {
  const sorted = ascending(values),
    position = (sorted.length - 1) * fraction,
    lower = Math.floor(position);
  return (
    sorted[lower] +
    (sorted[Math.ceil(position)] - sorted[lower]) * (position - lower)
  );
}
const median = (values: Values): number => quantile(values, 0.5);
function windows(
  values: Values,
  size: number,
  calculate: (values: Values) => number
): number[] {
  if (!integer(size, 1, 10000)) return [];
  return Array.from({ length: Math.max(0, values.length - size + 1) }, (_, i) =>
    calculate(values.slice(i, i + size))
  );
}
function fences(values: Values, multiplier: number): [number, number] {
  const q1 = quantile(values, 0.25),
    q3 = quantile(values, 0.75);
  return [q1 - multiplier * (q3 - q1), q3 + multiplier * (q3 - q1)];
}
function slope(values: Values): number {
  const x = (values.length - 1) / 2,
    y = mean(values);
  let top = 0,
    bottom = 0;
  values.forEach((v, i) => {
    top += (i - x) * (v - y);
    bottom += (i - x) ** 2;
  });
  return top / bottom;
}

/** Add up a list of numbers. @example sumOf([1, 2, 3.5]) // 6.5 @example sumOf([]) // 0 */
export function sumOf(value: MaybeNumbers): number | null {
  return measure(value, sum, 0);
}
/** Multiply a list of numbers. @example productOf([2, 3, 4]) // 24 @example productOf([]) // null */
export function productOf(value: MaybeNumbers): number | null {
  return measure(value, values => values.reduce((a, b) => a * b, 1));
}
/** Average of a list of numbers. @example meanOf([2, 4, 9]) // 5 @example meanOf([]) // null */
export function meanOf(value: MaybeNumbers): number | null {
  return measure(value, mean);
}
/** Middle value of a list of numbers. @example medianOf([5, 1, 9, 3]) // 4 @example medianOf([]) // null */
export function medianOf(value: MaybeNumbers): number | null {
  return measure(value, median);
}
/** Most frequent numbers, in ascending order. @example modesOf([1, 2, 2, 3, 3]) // [2, 3] @example modesOf([]) // [] */
export function modesOf(value: MaybeNumbers): number[] {
  return series(value, values => {
    const counts = new Map<number, number>();
    values.forEach(v => counts.set(v, (counts.get(v) ?? 0) + 1));
    const top = Math.max(0, ...counts.values());
    return ascending(
      [...counts].filter(([, count]) => count === top).map(([v]) => v)
    );
  });
}
/** Smallest number in a list. @example smallestOf([4, -2, 7]) // -2 @example smallestOf([]) // null */
export function smallestOf(value: MaybeNumbers): number | null {
  return measure(value, smallest);
}
/** Largest number in a list. @example largestOf([4, -2, 7]) // 7 @example largestOf([]) // null */
export function largestOf(value: MaybeNumbers): number | null {
  return measure(value, largest);
}
/** Difference between the largest and smallest number. @example spreadOf([4, -2, 7]) // 9 @example spreadOf([]) // null */
export function spreadOf(value: MaybeNumbers): number | null {
  return measure(value, values => largest(values) - smallest(values));
}
/** Population variance. @example varianceOf([2, 4, 4, 4, 5, 5, 7, 9]) // 4 @example varianceOf([]) // null */
export function varianceOf(value: MaybeNumbers): number | null {
  return measure(value, values => squares(values) / values.length);
}
/** Sample variance, dividing by n − 1. @example sampleVariance([1, 2, 3, 4]) // 1.66666666666667 @example sampleVariance([1]) // null */
export function sampleVariance(value: MaybeNumbers): number | null {
  return measure(value, values => squares(values) / (values.length - 1), 2);
}
/** Population standard deviation. @example standardDeviation([2, 4, 4, 4, 5, 5, 7, 9]) // 2 @example standardDeviation([]) // null */
export function standardDeviation(value: MaybeNumbers): number | null {
  return measure(value, deviation);
}
/** Sample standard deviation, dividing by n − 1. @example sampleStandardDeviation([1, 3, 5]) // 2 @example sampleStandardDeviation([1]) // null */
export function sampleStandardDeviation(value: MaybeNumbers): number | null {
  return measure(
    value,
    values => Math.sqrt(squares(values) / (values.length - 1)),
    2
  );
}
/** Standard error of the mean. @example standardError([1, 3, 5, 7]) // 1.29099444873581 @example standardError([1]) // null */
export function standardError(value: MaybeNumbers): number | null {
  return measure(
    value,
    values => Math.sqrt(squares(values) / (values.length - 1) / values.length),
    2
  );
}
/** Standard deviation relative to the mean, in percent. @example coefficientOfVariation([2, 4, 4, 4, 5, 5, 7, 9]) // 40 @example coefficientOfVariation([0]) // null */
export function coefficientOfVariation(value: MaybeNumbers): number | null {
  return measure(
    value,
    values => (deviation(values) / Math.abs(mean(values))) * 100
  );
}
/** Average growth factor of positive numbers. @example geometricMean([2, 8]) // 4 @example geometricMean([2, 0]) // null */
export function geometricMean(value: MaybeNumbers): number | null {
  return measure(value, values =>
    smallest(values) > 0 ? Math.exp(mean(values.map(Math.log))) : null
  );
}
/** Average of rates, such as speeds over equal distances. @example harmonicMean([40, 60]) // 48 @example harmonicMean([40, 0]) // null */
export function harmonicMean(value: MaybeNumbers): number | null {
  return measure(value, values =>
    smallest(values) > 0 ? values.length / sum(values.map(v => 1 / v)) : null
  );
}
/** Square root of the average square. @example rootMeanSquare([1, 7]) // 5 @example rootMeanSquare([]) // null */
export function rootMeanSquare(value: MaybeNumbers): number | null {
  return measure(value, values => Math.sqrt(mean(values.map(v => v * v))));
}
/** Average after dropping a percentage of values from each end. @example trimmedMean([1, 2, 3, 4, 100], 20) // 3 @example trimmedMean([1, 2], 50) // null */
export function trimmedMean(
  value: MaybeNumbers,
  trimPercent = 10
): number | null {
  if (!finite(trimPercent) || trimPercent < 0 || trimPercent >= 50) return null;
  return measure(value, values => {
    const cut = Math.floor((values.length * trimPercent) / 100);
    return mean(ascending(values).slice(cut, values.length - cut));
  });
}
/** Average distance from the mean. @example meanAbsoluteDeviation([1, 2, 3, 6]) // 1.5 @example meanAbsoluteDeviation([]) // null */
export function meanAbsoluteDeviation(value: MaybeNumbers): number | null {
  return measure(value, values =>
    mean(values.map(v => Math.abs(v - mean(values))))
  );
}
/** Median distance from the median, robust to outliers. @example medianAbsoluteDeviation([1, 1, 2, 2, 4, 6, 9]) // 1 @example medianAbsoluteDeviation([]) // null */
export function medianAbsoluteDeviation(value: MaybeNumbers): number | null {
  return measure(value, values => {
    const center = median(values);
    return median(values.map(v => Math.abs(v - center)));
  });
}
/** Lower quartile, median and upper quartile. @example quartilesOf([1, 2, 3, 4, 5]) // [2, 3, 4] @example quartilesOf([]) // [] */
export function quartilesOf(value: MaybeNumbers): number[] {
  return series(value, values =>
    values.length ? [0.25, 0.5, 0.75].map(q => quantile(values, q)) : []
  );
}
/** Width of the middle half of the data. @example interquartileRange([1, 2, 3, 4, 5]) // 2 @example interquartileRange([]) // null */
export function interquartileRange(value: MaybeNumbers): number | null {
  return measure(
    value,
    values => quantile(values, 0.75) - quantile(values, 0.25)
  );
}
/** Minimum, quartiles and maximum, ready for a box plot. @example fiveNumberSummary([1, 2, 3, 4, 5]) // [1, 2, 3, 4, 5] @example fiveNumberSummary([]) // [] */
export function fiveNumberSummary(value: MaybeNumbers): number[] {
  return series(value, values =>
    values.length ? [0, 0.25, 0.5, 0.75, 1].map(q => quantile(values, q)) : []
  );
}
/** Asymmetry of a distribution; positive means a longer right tail. @example skewnessOf([1, 2, 3]) // 0 @example skewnessOf([1, 1, 4]) // 0.707106781186548 @example skewnessOf([2, 2]) // null */
export function skewnessOf(value: MaybeNumbers): number | null {
  return measure(value, values => {
    const center = mean(values);
    return mean(values.map(v => (v - center) ** 3)) / deviation(values) ** 3;
  });
}
/** Distance of each value from the mean in standard deviations. @example zScores([2, 4, 4, 4, 5, 5, 7, 9]) // [-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2] @example zScores([1, 1]) // [] */
export function zScores(value: MaybeNumbers): number[] {
  return series(value, values =>
    values.map(v => (v - mean(values)) / deviation(values))
  );
}
/** Scale a series so its smallest value is 0 and its largest is 1. @example normalizeSeries([10, 15, 20]) // [0, 0.5, 1] @example normalizeSeries([1, 1]) // [] */
export function normalizeSeries(value: MaybeNumbers): number[] {
  return series(value, values => {
    if (!values.length) return [];
    const low = smallest(values);
    return values.map(v => (v - low) / (largest(values) - low));
  });
}
/** Each value as a percentage of the total. @example sharesOfTotal([1, 1, 2]) // [25, 25, 50] @example sharesOfTotal([0]) // [] */
export function sharesOfTotal(value: MaybeNumbers): number[] {
  return series(value, values => values.map(v => (v / sum(values)) * 100));
}
/** Whole percentages that always add up to 100. @example wholePercentages([1, 1, 1]) // [34, 33, 33] @example wholePercentages([1, -1]) // [] */
export function wholePercentages(value: MaybeNumbers): number[] {
  return series(value, values => {
    const total = sum(values);
    if (total <= 0 || smallest(values) < 0) return [];
    const exact = values.map(v => (v / total) * 100),
      whole = exact.map(v => Math.floor(clean(v))),
      missing = 100 - sum(whole);
    exact
      .map((v, i) => ({ i, rest: v - whole[i] }))
      .sort((a, b) => b.rest - a.rest || a.i - b.i)
      .slice(0, missing)
      .forEach(({ i }) => whole[i]++);
    return whole;
  });
}
/** Position of each value from highest to lowest; ties share a rank. @example rankValues([50, 80, 80, 20]) // [3, 1, 1, 4] */
export function rankValues(value: MaybeNumbers): number[] {
  return series(value, values => {
    const sorted = ascending(values).reverse();
    return values.map(v => sorted.indexOf(v) + 1);
  });
}
/** Change between neighbouring values. @example differencesOf([3, 5, 4]) // [2, -1] */
export function differencesOf(value: MaybeNumbers): number[] {
  return series(value, values => values.slice(1).map((v, i) => v - values[i]));
}
/** Percentage change between neighbouring values. @example percentChanges([100, 110, 99]) // [10, -10] @example percentChanges([0, 1]) // [] */
export function percentChanges(value: MaybeNumbers): number[] {
  return series(value, values =>
    values.slice(1).map((v, i) => ((v - values[i]) / Math.abs(values[i])) * 100)
  );
}
/** Highest value reached so far at each point. @example runningMaximum([1, 3, 2, 5]) // [1, 3, 3, 5] */
export function runningMaximum(value: MaybeNumbers): number[] {
  return series(value, values => {
    let top = -Infinity;
    return values.map(v => (top = Math.max(top, v)));
  });
}
/** Lowest value reached so far at each point. @example runningMinimum([4, 5, 2, 3]) // [4, 4, 2, 2] */
export function runningMinimum(value: MaybeNumbers): number[] {
  return series(value, values => {
    let low = Infinity;
    return values.map(v => (low = Math.min(low, v)));
  });
}
/** Largest percentage drop from an earlier peak. @example maximumDrawdown([100, 120, 90, 130]) // 25 @example maximumDrawdown([0]) // null */
export function maximumDrawdown(value: MaybeNumbers): number | null {
  return measure(value, values => {
    let peak = 0,
      drop = 0;
    for (const v of values) {
      if (v <= 0) return null;
      peak = Math.max(peak, v);
      drop = Math.max(drop, (peak - v) / peak);
    }
    return drop * 100;
  });
}
/** Smooth a series, giving recent values more weight. @example exponentialSmoothing([10, 20, 20], 0.5) // [10, 15, 17.5] @example exponentialSmoothing([10], 2) // [] */
export function exponentialSmoothing(
  value: MaybeNumbers,
  weight = 0.3
): number[] {
  if (!finite(weight) || weight <= 0 || weight > 1) return [];
  return series(value, values => {
    let current = values[0];
    return values.map(v => (current = weight * v + (1 - weight) * current));
  });
}
/** Sum of each full window of neighbouring values. @example movingSum([1, 2, 3, 4], 2) // [3, 5, 7] @example movingSum([1], 0) // [] */
export function movingSum(value: MaybeNumbers, windowSize = 3): number[] {
  return series(value, values => windows(values, windowSize, sum));
}
/** Median of each full window, ignoring single spikes. @example movingMedian([1, 9, 2, 3], 3) // [2, 3] */
export function movingMedian(value: MaybeNumbers, windowSize = 3): number[] {
  return series(value, values => windows(values, windowSize, median));
}
/** Values far outside the middle half of the data. @example outliersOf([1, 2, 2, 3, 50]) // [50] @example outliersOf([1], -1) // [] */
export function outliersOf(value: MaybeNumbers, multiplier = 1.5): number[] {
  if (!finite(multiplier)) return [];
  return series(value, values => {
    if (!values.length || !(multiplier >= 0)) return [];
    const [low, high] = fences(values, multiplier);
    return values.filter(v => v < low || v > high);
  });
}
/** Series without values far outside the middle half. @example withoutOutliers([1, 2, 2, 3, 50]) // [1, 2, 2, 3] @example withoutOutliers([1], -1) // [] */
export function withoutOutliers(
  value: MaybeNumbers,
  multiplier = 1.5
): number[] {
  if (!finite(multiplier)) return [];
  return series(value, values => {
    if (!values.length || !(multiplier >= 0)) return [];
    const [low, high] = fences(values, multiplier);
    return values.filter(v => v >= low && v <= high);
  });
}
/** Pearson correlation of two equally long series, from -1 to 1. @example correlationWith([1, 2, 3], [2, 4, 6]) // 1 @example correlationWith([1, 2], [1]) // null */
export function correlationWith(
  value: MaybeNumbers,
  other: readonly number[]
): number | null {
  return pairs(
    value,
    other,
    (a, b) => {
      const x = mean(a),
        y = mean(b);
      return (
        sum(a.map((v, i) => (v - x) * (b[i] - y))) /
        Math.sqrt(squares(a) * squares(b))
      );
    },
    2
  );
}
/** Population covariance of two equally long series. @example covarianceWith([1, 2, 3], [2, 4, 6]) // 1.33333333333333 @example covarianceWith([1], [1, 2]) // null */
export function covarianceWith(
  value: MaybeNumbers,
  other: readonly number[]
): number | null {
  return pairs(value, other, (a, b) => {
    const x = mean(a),
      y = mean(b);
    return mean(a.map((v, i) => (v - x) * (b[i] - y)));
  });
}
/** Average change per step of the best-fitting line. @example trendSlope([1, 3, 5]) // 2 @example trendSlope([1]) // null */
export function trendSlope(value: MaybeNumbers): number | null {
  return measure(value, slope, 2);
}
/** Points of the best-fitting straight line. @example trendLine([1, 2, 6]) // [0.5, 3, 5.5] @example trendLine([1]) // [] */
export function trendLine(value: MaybeNumbers): number[] {
  return series(value, values => {
    if (values.length < 2) return [];
    const step = slope(values),
      start = mean(values) - (step * (values.length - 1)) / 2;
    return values.map((_, i) => start + step * i);
  });
}
/** Straight-line distance between two points. @example euclideanDistance([0, 0], [3, 4]) // 5 @example euclideanDistance([0], [3, 4]) // null */
export function euclideanDistance(
  value: MaybeNumbers,
  other: readonly number[]
): number | null {
  return pairs(value, other, (a, b) =>
    Math.hypot(...a.map((v, i) => v - b[i]))
  );
}
/** Similarity of two vectors by direction, from -1 to 1. @example cosineSimilarity([1, 0], [3, 4]) // 0.6 @example cosineSimilarity([0], [1]) // null */
export function cosineSimilarity(
  value: MaybeNumbers,
  other: readonly number[]
): number | null {
  return pairs(
    value,
    other,
    (a, b) =>
      sum(a.map((v, i) => v * b[i])) / (Math.hypot(...a) * Math.hypot(...b))
  );
}
/** Average size of the error against actual values. @example meanAbsoluteError([2, 4], [1, 6]) // 1.5 @example meanAbsoluteError([2], []) // null */
export function meanAbsoluteError(
  value: MaybeNumbers,
  actual: readonly number[]
): number | null {
  return pairs(value, actual, (a, b) =>
    mean(a.map((v, i) => Math.abs(v - b[i])))
  );
}
/** Express a series relative to its first value, which becomes the base. @example indexToBase([50, 55, 45]) // [100, 110, 90] @example indexToBase([0, 1]) // [] */
export function indexToBase(value: MaybeNumbers, base = 100): number[] {
  if (!finite(base)) return [];
  return series(value, values => values.map(v => (v / values[0]) * base));
}
/** Round every number in a series. @example roundSeries([1.234, 5.678], 1) // [1.2, 5.7] @example roundSeries([1], 13) // [] */
export function roundSeries(value: MaybeNumbers, precision = 0): number[] {
  return series(value, values =>
    values.map(v => convertWith(v, x => x, precision))
  );
}
/** Percentage of values at or below a number. @example percentileRank([10, 20, 30, 40], 30) // 75 @example percentileRank([], 1) // null */
export function percentileRank(
  value: MaybeNumbers,
  target: number
): number | null {
  if (!finite(target)) return null;
  return measure(
    value,
    values => (values.filter(v => v <= target).length / values.length) * 100
  );
}
/** Position of the largest number, counting from 0. @example indexOfLargest([3, 9, 4]) // 1 @example indexOfLargest([]) // null */
export function indexOfLargest(value: MaybeNumbers): number | null {
  return measure(value, values => values.indexOf(largest(values)));
}
/** Position of the smallest number, counting from 0. @example indexOfSmallest([3, 9, 1]) // 2 @example indexOfSmallest([]) // null */
export function indexOfSmallest(value: MaybeNumbers): number | null {
  return measure(value, values => values.indexOf(smallest(values)));
}
/** Reduce a long series to a number of averaged points. @example downsampleSeries([1, 3, 5, 7], 2) // [2, 6] @example downsampleSeries([1, 3], 5) // [1, 3] @example downsampleSeries([1], 0) // [] */
export function downsampleSeries(
  value: MaybeNumbers,
  points: number
): number[] {
  if (!integer(points, 1, 10000)) return [];
  return series(value, values => {
    if (values.length <= points) return [...values];
    const size = values.length / points;
    return Array.from({ length: points }, (_, i) =>
      mean(values.slice(Math.floor(i * size), Math.floor((i + 1) * size)))
    );
  });
}
/** Inequality of nonnegative values, from 0 (equal) towards 1. @example giniCoefficient([1, 1, 1]) // 0 @example giniCoefficient([0, 0, 0, 1]) // 0.75 @example giniCoefficient([-1, 1]) // null */
export function giniCoefficient(value: MaybeNumbers): number | null {
  return measure(value, values => {
    const total = sum(values),
      n = values.length;
    if (smallest(values) < 0) return null;
    return (
      ascending(values).reduce(
        (acc, v, i) => acc + (2 * (i + 1) - n - 1) * v,
        0
      ) /
      (n * total)
    );
  });
}
