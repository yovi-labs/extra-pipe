// Generated from statistics.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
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
import {
  SumOfPipe,
  ProductOfPipe,
  MeanOfPipe,
  MedianOfPipe,
  ModesOfPipe,
  SmallestOfPipe,
  LargestOfPipe,
  SpreadOfPipe,
  VarianceOfPipe,
  SampleVariancePipe,
  StandardDeviationPipe,
  SampleStandardDeviationPipe,
  StandardErrorPipe,
  CoefficientOfVariationPipe,
  GeometricMeanPipe,
  HarmonicMeanPipe,
  RootMeanSquarePipe,
  TrimmedMeanPipe,
  MeanAbsoluteDeviationPipe,
  MedianAbsoluteDeviationPipe,
  QuartilesOfPipe,
  InterquartileRangePipe,
  FiveNumberSummaryPipe,
  SkewnessOfPipe,
  ZScoresPipe,
  NormalizeSeriesPipe,
  SharesOfTotalPipe,
  WholePercentagesPipe,
  RankValuesPipe,
  DifferencesOfPipe,
  PercentChangesPipe,
  RunningMaximumPipe,
  RunningMinimumPipe,
  MaximumDrawdownPipe,
  ExponentialSmoothingPipe,
  MovingSumPipe,
  MovingMedianPipe,
  OutliersOfPipe,
  WithoutOutliersPipe,
  CorrelationWithPipe,
  CovarianceWithPipe,
  TrendSlopePipe,
  TrendLinePipe,
  EuclideanDistancePipe,
  CosineSimilarityPipe,
  MeanAbsoluteErrorPipe,
  IndexToBasePipe,
  RoundSeriesPipe,
  PercentileRankPipe,
  IndexOfLargestPipe,
  IndexOfSmallestPipe,
  DownsampleSeriesPipe,
  GiniCoefficientPipe,
} from './statistics.pipes';

describe('statistics pipes', () => {
  verifyPipe(
    'sumOf',
    sumOf,
    new SumOfPipe(),
    null,
    [],
    [
      [[[1, 2, 3.5]], 6.5],
      [[[]], 0],
    ]
  );
  verifyPipe(
    'productOf',
    productOf,
    new ProductOfPipe(),
    null,
    [],
    [
      [[[2, 3, 4]], 24],
      [[[]], null],
    ]
  );
  verifyPipe(
    'meanOf',
    meanOf,
    new MeanOfPipe(),
    null,
    [],
    [
      [[[2, 4, 9]], 5],
      [[[]], null],
    ]
  );
  verifyPipe(
    'medianOf',
    medianOf,
    new MedianOfPipe(),
    null,
    [],
    [
      [[[5, 1, 9, 3]], 4],
      [[[]], null],
    ]
  );
  verifyPipe(
    'modesOf',
    modesOf,
    new ModesOfPipe(),
    [],
    [],
    [
      [[[1, 2, 2, 3, 3]], [2, 3]],
      [[[]], []],
    ]
  );
  verifyPipe(
    'smallestOf',
    smallestOf,
    new SmallestOfPipe(),
    null,
    [],
    [
      [[[4, -2, 7]], -2],
      [[[]], null],
    ]
  );
  verifyPipe(
    'largestOf',
    largestOf,
    new LargestOfPipe(),
    null,
    [],
    [
      [[[4, -2, 7]], 7],
      [[[]], null],
    ]
  );
  verifyPipe(
    'spreadOf',
    spreadOf,
    new SpreadOfPipe(),
    null,
    [],
    [
      [[[4, -2, 7]], 9],
      [[[]], null],
    ]
  );
  verifyPipe(
    'varianceOf',
    varianceOf,
    new VarianceOfPipe(),
    null,
    [],
    [
      [[[2, 4, 4, 4, 5, 5, 7, 9]], 4],
      [[[]], null],
    ]
  );
  verifyPipe(
    'sampleVariance',
    sampleVariance,
    new SampleVariancePipe(),
    null,
    [],
    [
      [[[1, 2, 3, 4]], 1.66666666666667],
      [[[1]], null],
    ]
  );
  verifyPipe(
    'standardDeviation',
    standardDeviation,
    new StandardDeviationPipe(),
    null,
    [],
    [
      [[[2, 4, 4, 4, 5, 5, 7, 9]], 2],
      [[[]], null],
    ]
  );
  verifyPipe(
    'sampleStandardDeviation',
    sampleStandardDeviation,
    new SampleStandardDeviationPipe(),
    null,
    [],
    [
      [[[1, 3, 5]], 2],
      [[[1]], null],
    ]
  );
  verifyPipe(
    'standardError',
    standardError,
    new StandardErrorPipe(),
    null,
    [],
    [
      [[[1, 3, 5, 7]], 1.29099444873581],
      [[[1]], null],
    ]
  );
  verifyPipe(
    'coefficientOfVariation',
    coefficientOfVariation,
    new CoefficientOfVariationPipe(),
    null,
    [],
    [
      [[[2, 4, 4, 4, 5, 5, 7, 9]], 40],
      [[[0]], null],
    ]
  );
  verifyPipe(
    'geometricMean',
    geometricMean,
    new GeometricMeanPipe(),
    null,
    [],
    [
      [[[2, 8]], 4],
      [[[2, 0]], null],
    ]
  );
  verifyPipe(
    'harmonicMean',
    harmonicMean,
    new HarmonicMeanPipe(),
    null,
    [],
    [
      [[[40, 60]], 48],
      [[[40, 0]], null],
    ]
  );
  verifyPipe(
    'rootMeanSquare',
    rootMeanSquare,
    new RootMeanSquarePipe(),
    null,
    [],
    [
      [[[1, 7]], 5],
      [[[]], null],
    ]
  );
  verifyPipe(
    'trimmedMean',
    trimmedMean,
    new TrimmedMeanPipe(),
    null,
    [1],
    [
      [[[1, 2, 3, 4, 100], 20], 3],
      [[[1, 2], 50], null],
    ]
  );
  verifyPipe(
    'meanAbsoluteDeviation',
    meanAbsoluteDeviation,
    new MeanAbsoluteDeviationPipe(),
    null,
    [],
    [
      [[[1, 2, 3, 6]], 1.5],
      [[[]], null],
    ]
  );
  verifyPipe(
    'medianAbsoluteDeviation',
    medianAbsoluteDeviation,
    new MedianAbsoluteDeviationPipe(),
    null,
    [],
    [
      [[[1, 1, 2, 2, 4, 6, 9]], 1],
      [[[]], null],
    ]
  );
  verifyPipe(
    'quartilesOf',
    quartilesOf,
    new QuartilesOfPipe(),
    [],
    [],
    [
      [[[1, 2, 3, 4, 5]], [2, 3, 4]],
      [[[]], []],
    ]
  );
  verifyPipe(
    'interquartileRange',
    interquartileRange,
    new InterquartileRangePipe(),
    null,
    [],
    [
      [[[1, 2, 3, 4, 5]], 2],
      [[[]], null],
    ]
  );
  verifyPipe(
    'fiveNumberSummary',
    fiveNumberSummary,
    new FiveNumberSummaryPipe(),
    [],
    [],
    [
      [[[1, 2, 3, 4, 5]], [1, 2, 3, 4, 5]],
      [[[]], []],
    ]
  );
  verifyPipe(
    'skewnessOf',
    skewnessOf,
    new SkewnessOfPipe(),
    null,
    [],
    [
      [[[1, 2, 3]], 0],
      [[[1, 1, 4]], 0.707106781186548],
      [[[2, 2]], null],
    ]
  );
  verifyPipe(
    'zScores',
    zScores,
    new ZScoresPipe(),
    [],
    [],
    [
      [[[2, 4, 4, 4, 5, 5, 7, 9]], [-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2]],
      [[[1, 1]], []],
    ]
  );
  verifyPipe(
    'normalizeSeries',
    normalizeSeries,
    new NormalizeSeriesPipe(),
    [],
    [],
    [
      [[[10, 15, 20]], [0, 0.5, 1]],
      [[[1, 1]], []],
    ]
  );
  verifyPipe(
    'sharesOfTotal',
    sharesOfTotal,
    new SharesOfTotalPipe(),
    [],
    [],
    [
      [[[1, 1, 2]], [25, 25, 50]],
      [[[0]], []],
    ]
  );
  verifyPipe(
    'wholePercentages',
    wholePercentages,
    new WholePercentagesPipe(),
    [],
    [],
    [
      [[[1, 1, 1]], [34, 33, 33]],
      [[[1, -1]], []],
    ]
  );
  verifyPipe(
    'rankValues',
    rankValues,
    new RankValuesPipe(),
    [],
    [],
    [[[[50, 80, 80, 20]], [3, 1, 1, 4]]]
  );
  verifyPipe(
    'differencesOf',
    differencesOf,
    new DifferencesOfPipe(),
    [],
    [],
    [[[[3, 5, 4]], [2, -1]]]
  );
  verifyPipe(
    'percentChanges',
    percentChanges,
    new PercentChangesPipe(),
    [],
    [],
    [
      [[[100, 110, 99]], [10, -10]],
      [[[0, 1]], []],
    ]
  );
  verifyPipe(
    'runningMaximum',
    runningMaximum,
    new RunningMaximumPipe(),
    [],
    [],
    [[[[1, 3, 2, 5]], [1, 3, 3, 5]]]
  );
  verifyPipe(
    'runningMinimum',
    runningMinimum,
    new RunningMinimumPipe(),
    [],
    [],
    [[[[4, 5, 2, 3]], [4, 4, 2, 2]]]
  );
  verifyPipe(
    'maximumDrawdown',
    maximumDrawdown,
    new MaximumDrawdownPipe(),
    null,
    [],
    [
      [[[100, 120, 90, 130]], 25],
      [[[0]], null],
    ]
  );
  verifyPipe(
    'exponentialSmoothing',
    exponentialSmoothing,
    new ExponentialSmoothingPipe(),
    [],
    [1],
    [
      [
        [[10, 20, 20], 0.5],
        [10, 15, 17.5],
      ],
      [[[10], 2], []],
    ]
  );
  verifyPipe(
    'movingSum',
    movingSum,
    new MovingSumPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3, 4], 2],
        [3, 5, 7],
      ],
      [[[1], 0], []],
    ]
  );
  verifyPipe(
    'movingMedian',
    movingMedian,
    new MovingMedianPipe(),
    [],
    [1],
    [
      [
        [[1, 9, 2, 3], 3],
        [2, 3],
      ],
    ]
  );
  verifyPipe(
    'outliersOf',
    outliersOf,
    new OutliersOfPipe(),
    [],
    [1],
    [
      [[[1, 2, 2, 3, 50]], [50]],
      [[[1], -1], []],
    ]
  );
  verifyPipe(
    'withoutOutliers',
    withoutOutliers,
    new WithoutOutliersPipe(),
    [],
    [1],
    [
      [[[1, 2, 2, 3, 50]], [1, 2, 2, 3]],
      [[[1], -1], []],
    ]
  );
  verifyPipe(
    'correlationWith',
    correlationWith,
    new CorrelationWithPipe(),
    null,
    [],
    [
      [
        [
          [1, 2, 3],
          [2, 4, 6],
        ],
        1,
      ],
      [[[1, 2], [1]], null],
    ]
  );
  verifyPipe(
    'covarianceWith',
    covarianceWith,
    new CovarianceWithPipe(),
    null,
    [],
    [
      [
        [
          [1, 2, 3],
          [2, 4, 6],
        ],
        1.33333333333333,
      ],
      [[[1], [1, 2]], null],
    ]
  );
  verifyPipe(
    'trendSlope',
    trendSlope,
    new TrendSlopePipe(),
    null,
    [],
    [
      [[[1, 3, 5]], 2],
      [[[1]], null],
    ]
  );
  verifyPipe(
    'trendLine',
    trendLine,
    new TrendLinePipe(),
    [],
    [],
    [
      [[[1, 2, 6]], [0.5, 3, 5.5]],
      [[[1]], []],
    ]
  );
  verifyPipe(
    'euclideanDistance',
    euclideanDistance,
    new EuclideanDistancePipe(),
    null,
    [],
    [
      [
        [
          [0, 0],
          [3, 4],
        ],
        5,
      ],
      [[[0], [3, 4]], null],
    ]
  );
  verifyPipe(
    'cosineSimilarity',
    cosineSimilarity,
    new CosineSimilarityPipe(),
    null,
    [],
    [
      [
        [
          [1, 0],
          [3, 4],
        ],
        0.6,
      ],
      [[[0], [1]], null],
    ]
  );
  verifyPipe(
    'meanAbsoluteError',
    meanAbsoluteError,
    new MeanAbsoluteErrorPipe(),
    null,
    [],
    [
      [
        [
          [2, 4],
          [1, 6],
        ],
        1.5,
      ],
      [[[2], []], null],
    ]
  );
  verifyPipe(
    'indexToBase',
    indexToBase,
    new IndexToBasePipe(),
    [],
    [1],
    [
      [[[50, 55, 45]], [100, 110, 90]],
      [[[0, 1]], []],
    ]
  );
  verifyPipe(
    'roundSeries',
    roundSeries,
    new RoundSeriesPipe(),
    [],
    [1],
    [
      [
        [[1.234, 5.678], 1],
        [1.2, 5.7],
      ],
      [[[1], 13], []],
    ]
  );
  verifyPipe(
    'percentileRank',
    percentileRank,
    new PercentileRankPipe(),
    null,
    [1],
    [
      [[[10, 20, 30, 40], 30], 75],
      [[[], 1], null],
    ]
  );
  verifyPipe(
    'indexOfLargest',
    indexOfLargest,
    new IndexOfLargestPipe(),
    null,
    [],
    [
      [[[3, 9, 4]], 1],
      [[[]], null],
    ]
  );
  verifyPipe(
    'indexOfSmallest',
    indexOfSmallest,
    new IndexOfSmallestPipe(),
    null,
    [],
    [
      [[[3, 9, 1]], 2],
      [[[]], null],
    ]
  );
  verifyPipe(
    'downsampleSeries',
    downsampleSeries,
    new DownsampleSeriesPipe(),
    [],
    [1],
    [
      [
        [[1, 3, 5, 7], 2],
        [2, 6],
      ],
      [
        [[1, 3], 5],
        [1, 3],
      ],
      [[[1], 0], []],
    ]
  );
  verifyPipe(
    'giniCoefficient',
    giniCoefficient,
    new GiniCoefficientPipe(),
    null,
    [],
    [
      [[[1, 1, 1]], 0],
      [[[0, 0, 0, 1]], 0.75],
      [[[-1, 1]], null],
    ]
  );
});
