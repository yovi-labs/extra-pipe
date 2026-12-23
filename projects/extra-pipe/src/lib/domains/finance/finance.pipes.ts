// Generated from finance.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumber, MaybeNumbers } from '../../internal/transform';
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
/** Interest earned without compounding. */
@Pipe({ name: 'simpleInterest', standalone: true, pure: true })
export class SimpleInterestPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    years: number,
    precision = 2
  ): number | null {
    return simpleInterest(value, annualRate, years, precision);
  }
}
/** Balance after compound growth, compounding once a year unless told otherwise. */
@Pipe({ name: 'futureValue', standalone: true, pure: true })
export class FutureValuePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    years: number,
    periodsPerYear = 1,
    precision = 2
  ): number | null {
    return futureValue(value, annualRate, years, periodsPerYear, precision);
  }
}
/** Interest part of compound growth. */
@Pipe({ name: 'compoundInterest', standalone: true, pure: true })
export class CompoundInterestPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    years: number,
    periodsPerYear = 1,
    precision = 2
  ): number | null {
    return compoundInterest(
      value,
      annualRate,
      years,
      periodsPerYear,
      precision
    );
  }
}
/** What a future amount is worth today. */
@Pipe({ name: 'presentValue', standalone: true, pure: true })
export class PresentValuePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    years: number,
    precision = 2
  ): number | null {
    return presentValue(value, annualRate, years, precision);
  }
}
/** Fixed monthly payment of a loan. */
@Pipe({ name: 'loanPayment', standalone: true, pure: true })
export class LoanPaymentPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    months: number,
    precision = 2
  ): number | null {
    return loanPayment(value, annualRate, months, precision);
  }
}
/** Total interest paid over the life of a loan. */
@Pipe({ name: 'loanInterest', standalone: true, pure: true })
export class LoanInterestPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    months: number,
    precision = 2
  ): number | null {
    return loanInterest(value, annualRate, months, precision);
  }
}
/** Loan balance left after a number of monthly payments. */
@Pipe({ name: 'loanBalance', standalone: true, pure: true })
export class LoanBalancePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    months: number,
    paidMonths: number,
    precision = 2
  ): number | null {
    return loanBalance(value, annualRate, months, paidMonths, precision);
  }
}
/** Yearly rate including the effect of compounding, in percent. */
@Pipe({ name: 'effectiveAnnualRate', standalone: true, pure: true })
export class EffectiveAnnualRatePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    periodsPerYear = 12,
    precision = 2
  ): number | null {
    return effectiveAnnualRate(value, periodsPerYear, precision);
  }
}
/** Balance after saving a fixed amount every month. */
@Pipe({ name: 'savingsGrowth', standalone: true, pure: true })
export class SavingsGrowthPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    annualRate: number,
    months: number,
    precision = 2
  ): number | null {
    return savingsGrowth(value, annualRate, months, precision);
  }
}
/** Compound annual growth rate from a start value, in percent. */
@Pipe({ name: 'annualGrowthRate', standalone: true, pure: true })
export class AnnualGrowthRatePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    startValue: number,
    years: number,
    precision = 2
  ): number | null {
    return annualGrowthRate(value, startValue, years, precision);
  }
}
/** Return on investment in percent, from the final value and the cost. */
@Pipe({ name: 'returnOnInvestment', standalone: true, pure: true })
export class ReturnOnInvestmentPipe implements PipeTransform {
  transform(value: MaybeNumber, cost: number, precision = 2): number | null {
    return returnOnInvestment(value, cost, precision);
  }
}
/** Profit as a percentage of the selling price. */
@Pipe({ name: 'profitMargin', standalone: true, pure: true })
export class ProfitMarginPipe implements PipeTransform {
  transform(value: MaybeNumber, cost: number, precision = 2): number | null {
    return profitMargin(value, cost, precision);
  }
}
/** Profit as a percentage of the cost. */
@Pipe({ name: 'markupPercent', standalone: true, pure: true })
export class MarkupPercentPipe implements PipeTransform {
  transform(value: MaybeNumber, cost: number, precision = 2): number | null {
    return markupPercent(value, cost, precision);
  }
}
/** Selling price that reaches a target margin on a cost. */
@Pipe({ name: 'priceForMargin', standalone: true, pure: true })
export class PriceForMarginPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    marginPercent: number,
    precision = 2
  ): number | null {
    return priceForMargin(value, marginPercent, precision);
  }
}
/** Units to sell before fixed costs are covered. */
@Pipe({ name: 'breakEvenUnits', standalone: true, pure: true })
export class BreakEvenUnitsPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    unitPrice: number,
    unitCost: number
  ): number | null {
    return breakEvenUnits(value, unitPrice, unitCost);
  }
}
/** Price including a tax percentage. */
@Pipe({ name: 'addTax', standalone: true, pure: true })
export class AddTaxPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    taxPercent: number,
    precision = 2
  ): number | null {
    return addTax(value, taxPercent, precision);
  }
}
/** Net price from a tax-inclusive price. */
@Pipe({ name: 'removeTax', standalone: true, pure: true })
export class RemoveTaxPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    taxPercent: number,
    precision = 2
  ): number | null {
    return removeTax(value, taxPercent, precision);
  }
}
/** Tax contained in a tax-inclusive price. */
@Pipe({ name: 'includedTax', standalone: true, pure: true })
export class IncludedTaxPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    taxPercent: number,
    precision = 2
  ): number | null {
    return includedTax(value, taxPercent, precision);
  }
}
/** Price after a percentage discount. */
@Pipe({ name: 'discountedPrice', standalone: true, pure: true })
export class DiscountedPricePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    discountPercent: number,
    precision = 2
  ): number | null {
    return discountedPrice(value, discountPercent, precision);
  }
}
/** Price before a percentage discount was applied. */
@Pipe({ name: 'originalPrice', standalone: true, pure: true })
export class OriginalPricePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    discountPercent: number,
    precision = 2
  ): number | null {
    return originalPrice(value, discountPercent, precision);
  }
}
/** Percentage saved compared with the original price. */
@Pipe({ name: 'savingPercent', standalone: true, pure: true })
export class SavingPercentPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    originalAmount: number,
    precision = 2
  ): number | null {
    return savingPercent(value, originalAmount, precision);
  }
}
/** Bill total including a tip. */
@Pipe({ name: 'totalWithTip', standalone: true, pure: true })
export class TotalWithTipPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    tipPercent: number,
    precision = 2
  ): number | null {
    return totalWithTip(value, tipPercent, precision);
  }
}
/** Split an amount into cents-exact shares that add up to the total. */
@Pipe({ name: 'splitAmount', standalone: true, pure: true })
export class SplitAmountPipe implements PipeTransform {
  transform(value: MaybeNumber, shares: number, fractionDigits = 2): number[] {
    return splitAmount(value, shares, fractionDigits);
  }
}
/** Yearly loss of value in equal steps. */
@Pipe({ name: 'straightLineDepreciation', standalone: true, pure: true })
export class StraightLineDepreciationPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    salvageValue: number,
    years: number,
    precision = 2
  ): number | null {
    return straightLineDepreciation(value, salvageValue, years, precision);
  }
}
/** Value left after yearly depreciation at a fixed percentage. */
@Pipe({ name: 'decliningBalance', standalone: true, pure: true })
export class DecliningBalancePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    ratePercent: number,
    years: number,
    precision = 2
  ): number | null {
    return decliningBalance(value, ratePercent, years, precision);
  }
}
/** Buying power left after years of inflation. */
@Pipe({ name: 'afterInflation', standalone: true, pure: true })
export class AfterInflationPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    inflationPercent: number,
    years: number,
    precision = 2
  ): number | null {
    return afterInflation(value, inflationPercent, years, precision);
  }
}
/** Years for money to double at a yearly rate in percent. */
@Pipe({ name: 'yearsToDouble', standalone: true, pure: true })
export class YearsToDoublePipe implements PipeTransform {
  transform(value: MaybeNumber, precision = 2): number | null {
    return yearsToDouble(value, precision);
  }
}
/** Net present value of cash flows, the first one happening today. */
@Pipe({ name: 'netPresentValue', standalone: true, pure: true })
export class NetPresentValuePipe implements PipeTransform {
  transform(
    value: MaybeNumbers,
    ratePercent: number,
    precision = 2
  ): number | null {
    return netPresentValue(value, ratePercent, precision);
  }
}
/** Periods until cumulative cash flow turns positive, with a partial last period. */
@Pipe({ name: 'paybackPeriod', standalone: true, pure: true })
export class PaybackPeriodPipe implements PipeTransform {
  transform(value: MaybeNumbers, precision = 2): number | null {
    return paybackPeriod(value, precision);
  }
}
/** Yearly salary from an hourly wage. */
@Pipe({ name: 'hourlyToAnnual', standalone: true, pure: true })
export class HourlyToAnnualPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    hoursPerWeek = 40,
    weeksPerYear = 52,
    precision = 2
  ): number | null {
    return hourlyToAnnual(value, hoursPerWeek, weeksPerYear, precision);
  }
}
/** Hourly wage from a yearly salary. */
@Pipe({ name: 'annualToHourly', standalone: true, pure: true })
export class AnnualToHourlyPipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    hoursPerWeek = 40,
    weeksPerYear = 52,
    precision = 2
  ): number | null {
    return annualToHourly(value, hoursPerWeek, weeksPerYear, precision);
  }
}
/** Price of one unit in a pack. */
@Pipe({ name: 'unitPrice', standalone: true, pure: true })
export class UnitPricePipe implements PipeTransform {
  transform(
    value: MaybeNumber,
    quantity: number,
    precision = 2
  ): number | null {
    return unitPrice(value, quantity, precision);
  }
}
/** Whole minor units such as cents to a major amount. */
@Pipe({ name: 'centsToAmount', standalone: true, pure: true })
export class CentsToAmountPipe implements PipeTransform {
  transform(value: MaybeNumber, fractionDigits = 2): number | null {
    return centsToAmount(value, fractionDigits);
  }
}
/** Major amount to whole minor units such as cents. */
@Pipe({ name: 'amountToCents', standalone: true, pure: true })
export class AmountToCentsPipe implements PipeTransform {
  transform(value: MaybeNumber, fractionDigits = 2): number | null {
    return amountToCents(value, fractionDigits);
  }
}
/** Convert an amount with an exchange rate you supply. */
@Pipe({ name: 'exchangeAmount', standalone: true, pure: true })
export class ExchangeAmountPipe implements PipeTransform {
  transform(value: MaybeNumber, rate: number, precision = 2): number | null {
    return exchangeAmount(value, rate, precision);
  }
}
