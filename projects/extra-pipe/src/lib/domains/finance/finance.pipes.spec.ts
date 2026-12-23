// Generated from finance.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  simpleInterest,
  futureValue,
  compoundInterest,
  presentValue,
  loanPayment,
  loanInterest,
  loanBalance,
  effectiveAnnualRate,
  savingsGrowth,
  annualGrowthRate,
  returnOnInvestment,
  profitMargin,
  markupPercent,
  priceForMargin,
  breakEvenUnits,
  addTax,
  removeTax,
  includedTax,
  discountedPrice,
  originalPrice,
  savingPercent,
  totalWithTip,
  splitAmount,
  straightLineDepreciation,
  decliningBalance,
  afterInflation,
  yearsToDouble,
  netPresentValue,
  paybackPeriod,
  hourlyToAnnual,
  annualToHourly,
  unitPrice,
  centsToAmount,
  amountToCents,
  exchangeAmount,
} from './finance.functions';
import {
  SimpleInterestPipe,
  FutureValuePipe,
  CompoundInterestPipe,
  PresentValuePipe,
  LoanPaymentPipe,
  LoanInterestPipe,
  LoanBalancePipe,
  EffectiveAnnualRatePipe,
  SavingsGrowthPipe,
  AnnualGrowthRatePipe,
  ReturnOnInvestmentPipe,
  ProfitMarginPipe,
  MarkupPercentPipe,
  PriceForMarginPipe,
  BreakEvenUnitsPipe,
  AddTaxPipe,
  RemoveTaxPipe,
  IncludedTaxPipe,
  DiscountedPricePipe,
  OriginalPricePipe,
  SavingPercentPipe,
  TotalWithTipPipe,
  SplitAmountPipe,
  StraightLineDepreciationPipe,
  DecliningBalancePipe,
  AfterInflationPipe,
  YearsToDoublePipe,
  NetPresentValuePipe,
  PaybackPeriodPipe,
  HourlyToAnnualPipe,
  AnnualToHourlyPipe,
  UnitPricePipe,
  CentsToAmountPipe,
  AmountToCentsPipe,
  ExchangeAmountPipe,
} from './finance.pipes';

describe('finance pipes', () => {
  verifyPipe(
    'simpleInterest',
    simpleInterest,
    new SimpleInterestPipe(),
    null,
    [1, 2, 3],
    [
      [[1000, 5, 3], 150],
      [[1000, NaN, 3], null],
    ]
  );
  verifyPipe(
    'futureValue',
    futureValue,
    new FutureValuePipe(),
    null,
    [1, 2, 3, 4],
    [
      [[1000, 5, 10], 1628.89],
      [[1000, 5, 10, 12], 1647.01],
      [[1000, 5, 10, 0], null],
    ]
  );
  verifyPipe(
    'compoundInterest',
    compoundInterest,
    new CompoundInterestPipe(),
    null,
    [1, 2, 3, 4],
    [
      [[1000, 5, 10], 628.89],
      [[1000, 5, 10, 0.5], null],
    ]
  );
  verifyPipe(
    'presentValue',
    presentValue,
    new PresentValuePipe(),
    null,
    [1, 2, 3],
    [[[1628.89, 5, 10], 1000]]
  );
  verifyPipe(
    'loanPayment',
    loanPayment,
    new LoanPaymentPipe(),
    null,
    [1, 2, 3],
    [
      [[200000, 6, 360], 1199.1],
      [[1200, 0, 12], 100],
      [[1200, 5, 0], null],
    ]
  );
  verifyPipe(
    'loanInterest',
    loanInterest,
    new LoanInterestPipe(),
    null,
    [1, 2, 3],
    [
      [[200000, 6, 360], 231676.38],
      [[1200, 5, -1], null],
    ]
  );
  verifyPipe(
    'loanBalance',
    loanBalance,
    new LoanBalancePipe(),
    null,
    [1, 2, 3, 4],
    [
      [[200000, 6, 360, 60], 186108.71],
      [[1200, 0, 12, 3], 900],
      [[1200, 0, 12, 13], null],
    ]
  );
  verifyPipe(
    'effectiveAnnualRate',
    effectiveAnnualRate,
    new EffectiveAnnualRatePipe(),
    null,
    [1, 2],
    [
      [[12, 12], 12.68],
      [[12, 0], null],
    ]
  );
  verifyPipe(
    'savingsGrowth',
    savingsGrowth,
    new SavingsGrowthPipe(),
    null,
    [1, 2, 3],
    [
      [[100, 6, 12], 1233.56],
      [[100, 0, 12], 1200],
      [[100, 6, 1.5], null],
    ]
  );
  verifyPipe(
    'annualGrowthRate',
    annualGrowthRate,
    new AnnualGrowthRatePipe(),
    null,
    [1, 2, 3],
    [
      [[2000, 1000, 5], 14.87],
      [[2000, 0, 5], null],
    ]
  );
  verifyPipe(
    'returnOnInvestment',
    returnOnInvestment,
    new ReturnOnInvestmentPipe(),
    null,
    [1, 2],
    [
      [[1250, 1000], 25],
      [[1250, 0], null],
    ]
  );
  verifyPipe(
    'profitMargin',
    profitMargin,
    new ProfitMarginPipe(),
    null,
    [1, 2],
    [
      [[100, 60], 40],
      [[0, 60], null],
    ]
  );
  verifyPipe(
    'markupPercent',
    markupPercent,
    new MarkupPercentPipe(),
    null,
    [1, 2],
    [
      [[150, 100], 50],
      [[150, 0], null],
    ]
  );
  verifyPipe(
    'priceForMargin',
    priceForMargin,
    new PriceForMarginPipe(),
    null,
    [1, 2],
    [
      [[60, 40], 100],
      [[60, 100], null],
    ]
  );
  verifyPipe(
    'breakEvenUnits',
    breakEvenUnits,
    new BreakEvenUnitsPipe(),
    null,
    [1, 2],
    [
      [[10000, 25, 15], 1000],
      [[10000, 15, 15], null],
    ]
  );
  verifyPipe(
    'addTax',
    addTax,
    new AddTaxPipe(),
    null,
    [1, 2],
    [[[100, 20], 120]]
  );
  verifyPipe(
    'removeTax',
    removeTax,
    new RemoveTaxPipe(),
    null,
    [1, 2],
    [
      [[120, 20], 100],
      [[120, -100], null],
    ]
  );
  verifyPipe(
    'includedTax',
    includedTax,
    new IncludedTaxPipe(),
    null,
    [1, 2],
    [
      [[120, 20], 20],
      [[120, -100], null],
    ]
  );
  verifyPipe(
    'discountedPrice',
    discountedPrice,
    new DiscountedPricePipe(),
    null,
    [1, 2],
    [
      [[80, 25], 60],
      [[80, 120], null],
    ]
  );
  verifyPipe(
    'originalPrice',
    originalPrice,
    new OriginalPricePipe(),
    null,
    [1, 2],
    [
      [[60, 25], 80],
      [[60, 100], null],
    ]
  );
  verifyPipe(
    'savingPercent',
    savingPercent,
    new SavingPercentPipe(),
    null,
    [1, 2],
    [
      [[60, 80], 25],
      [[60, 0], null],
    ]
  );
  verifyPipe(
    'totalWithTip',
    totalWithTip,
    new TotalWithTipPipe(),
    null,
    [1, 2],
    [[[50, 15], 57.5]]
  );
  verifyPipe(
    'splitAmount',
    splitAmount,
    new SplitAmountPipe(),
    [],
    [1, 2],
    [
      [
        [100, 3],
        [33.34, 33.33, 33.33],
      ],
      [[100, 0], []],
    ]
  );
  verifyPipe(
    'straightLineDepreciation',
    straightLineDepreciation,
    new StraightLineDepreciationPipe(),
    null,
    [1, 2, 3],
    [
      [[10000, 1000, 5], 1800],
      [[10000, 1000, 0], null],
    ]
  );
  verifyPipe(
    'decliningBalance',
    decliningBalance,
    new DecliningBalancePipe(),
    null,
    [1, 2, 3],
    [
      [[10000, 20, 3], 5120],
      [[10000, 120, 3], null],
    ]
  );
  verifyPipe(
    'afterInflation',
    afterInflation,
    new AfterInflationPipe(),
    null,
    [1, 2, 3],
    [
      [[1000, 3, 10], 744.09],
      [[1000, -100, 10], null],
    ]
  );
  verifyPipe(
    'yearsToDouble',
    yearsToDouble,
    new YearsToDoublePipe(),
    null,
    [1],
    [
      [[7], 10.24],
      [[0], null],
    ]
  );
  verifyPipe(
    'netPresentValue',
    netPresentValue,
    new NetPresentValuePipe(),
    null,
    [1, 2],
    [
      [[[-1000, 500, 500, 500], 10], 243.43],
      [[[], 10], null],
    ]
  );
  verifyPipe(
    'paybackPeriod',
    paybackPeriod,
    new PaybackPeriodPipe(),
    null,
    [1],
    [
      [[[-1000, 400, 400, 400]], 2.5],
      [[[-1000, 100]], null],
      [[[5]], 0],
    ]
  );
  verifyPipe(
    'hourlyToAnnual',
    hourlyToAnnual,
    new HourlyToAnnualPipe(),
    null,
    [1, 2, 3],
    [
      [[25], 52000],
      [[25, 0], null],
    ]
  );
  verifyPipe(
    'annualToHourly',
    annualToHourly,
    new AnnualToHourlyPipe(),
    null,
    [1, 2, 3],
    [
      [[52000], 25],
      [[52000, 0], null],
    ]
  );
  verifyPipe(
    'unitPrice',
    unitPrice,
    new UnitPricePipe(),
    null,
    [1, 2],
    [
      [[11.94, 6], 1.99],
      [[11.94, 0], null],
    ]
  );
  verifyPipe(
    'centsToAmount',
    centsToAmount,
    new CentsToAmountPipe(),
    null,
    [1],
    [
      [[1999], 19.99],
      [[1999, 9], null],
    ]
  );
  verifyPipe(
    'amountToCents',
    amountToCents,
    new AmountToCentsPipe(),
    null,
    [1],
    [
      [[19.99], 1999],
      [[1, 9], null],
    ]
  );
  verifyPipe(
    'exchangeAmount',
    exchangeAmount,
    new ExchangeAmountPipe(),
    null,
    [1, 2],
    [
      [[100, 0.92], 92],
      [[100, -1], null],
    ]
  );
});
