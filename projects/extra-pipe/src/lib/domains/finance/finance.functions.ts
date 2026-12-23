import {
  convertWith,
  MaybeNumber,
  MaybeNumbers,
} from '../../internal/transform';
import { finite, integer, numbers } from '../../internal/validation';

function growth(rate: number, periods: number): number {
  return (1 + rate / 100) ** periods;
}
/** Interest earned without compounding. @example simpleInterest(1000, 5, 3) // 150 @example simpleInterest(1000, NaN, 3) // null */
export function simpleInterest(
  value: MaybeNumber,
  annualRate: number,
  years: number,
  precision = 2
): number | null {
  if (!finite(annualRate) || !finite(years)) return null;
  return convertWith(value, v => (v * annualRate * years) / 100, precision);
}
/** Balance after compound growth, compounding once a year unless told otherwise. @example futureValue(1000, 5, 10) // 1628.89 @example futureValue(1000, 5, 10, 12) // 1647.01 @example futureValue(1000, 5, 10, 0) // null */
export function futureValue(
  value: MaybeNumber,
  annualRate: number,
  years: number,
  periodsPerYear = 1,
  precision = 2
): number | null {
  if (!finite(annualRate) || !finite(years)) return null;
  return integer(periodsPerYear, 1, 366)
    ? convertWith(
        value,
        v => v * growth(annualRate / periodsPerYear, years * periodsPerYear),
        precision
      )
    : null;
}
/** Interest part of compound growth. @example compoundInterest(1000, 5, 10) // 628.89 @example compoundInterest(1000, 5, 10, 0.5) // null */
export function compoundInterest(
  value: MaybeNumber,
  annualRate: number,
  years: number,
  periodsPerYear = 1,
  precision = 2
): number | null {
  if (!finite(annualRate) || !finite(years)) return null;
  return integer(periodsPerYear, 1, 366)
    ? convertWith(
        value,
        v =>
          v * growth(annualRate / periodsPerYear, years * periodsPerYear) - v,
        precision
      )
    : null;
}
/** What a future amount is worth today. @example presentValue(1628.89, 5, 10) // 1000 */
export function presentValue(
  value: MaybeNumber,
  annualRate: number,
  years: number,
  precision = 2
): number | null {
  if (!finite(annualRate) || !finite(years)) return null;
  return convertWith(value, v => v / growth(annualRate, years), precision);
}
function payment(
  principal: number,
  annualRate: number,
  months: number
): number {
  const rate = annualRate / 1200;
  return rate === 0
    ? principal / months
    : (principal * rate) / (1 - (1 + rate) ** -months);
}
/** Fixed monthly payment of a loan. @example loanPayment(200000, 6, 360) // 1199.1 @example loanPayment(1200, 0, 12) // 100 @example loanPayment(1200, 5, 0) // null */
export function loanPayment(
  value: MaybeNumber,
  annualRate: number,
  months: number,
  precision = 2
): number | null {
  if (!finite(annualRate)) return null;
  return integer(months, 1, 1200)
    ? convertWith(value, v => payment(v, annualRate, months), precision)
    : null;
}
/** Total interest paid over the life of a loan. @example loanInterest(200000, 6, 360) // 231676.38 @example loanInterest(1200, 5, -1) // null */
export function loanInterest(
  value: MaybeNumber,
  annualRate: number,
  months: number,
  precision = 2
): number | null {
  if (!finite(annualRate)) return null;
  return integer(months, 1, 1200)
    ? convertWith(
        value,
        v => payment(v, annualRate, months) * months - v,
        precision
      )
    : null;
}
/** Loan balance left after a number of monthly payments. @example loanBalance(200000, 6, 360, 60) // 186108.71 @example loanBalance(1200, 0, 12, 3) // 900 @example loanBalance(1200, 0, 12, 13) // null */
export function loanBalance(
  value: MaybeNumber,
  annualRate: number,
  months: number,
  paidMonths: number,
  precision = 2
): number | null {
  if (!finite(annualRate)) return null;
  if (!integer(months, 1, 1200) || !integer(paidMonths, 0, months)) return null;
  return convertWith(
    value,
    v => {
      const rate = annualRate / 1200,
        grown = (1 + rate) ** paidMonths,
        paid = payment(v, annualRate, months);
      return rate === 0
        ? v - paid * paidMonths
        : v * grown - (paid * (grown - 1)) / rate;
    },
    precision
  );
}
/** Yearly rate including the effect of compounding, in percent. @example effectiveAnnualRate(12, 12) // 12.68 @example effectiveAnnualRate(12, 0) // null */
export function effectiveAnnualRate(
  value: MaybeNumber,
  periodsPerYear = 12,
  precision = 2
): number | null {
  return integer(periodsPerYear, 1, 366)
    ? convertWith(
        value,
        v => (growth(v / periodsPerYear, periodsPerYear) - 1) * 100,
        precision
      )
    : null;
}
/** Balance after saving a fixed amount every month. @example savingsGrowth(100, 6, 12) // 1233.56 @example savingsGrowth(100, 0, 12) // 1200 @example savingsGrowth(100, 6, 1.5) // null */
export function savingsGrowth(
  value: MaybeNumber,
  annualRate: number,
  months: number,
  precision = 2
): number | null {
  if (!finite(annualRate)) return null;
  if (!integer(months, 0, 1200)) return null;
  const rate = annualRate / 1200;
  return convertWith(
    value,
    v => (rate === 0 ? v * months : (v * ((1 + rate) ** months - 1)) / rate),
    precision
  );
}
/** Compound annual growth rate from a start value, in percent. @example annualGrowthRate(2000, 1000, 5) // 14.87 @example annualGrowthRate(2000, 0, 5) // null */
export function annualGrowthRate(
  value: MaybeNumber,
  startValue: number,
  years: number,
  precision = 2
): number | null {
  if (!finite(startValue) || !finite(years)) return null;
  return startValue > 0 && years > 0
    ? convertWith(
        value,
        v => ((v / startValue) ** (1 / years) - 1) * 100,
        precision
      )
    : null;
}
/** Return on investment in percent, from the final value and the cost. @example returnOnInvestment(1250, 1000) // 25 @example returnOnInvestment(1250, 0) // null */
export function returnOnInvestment(
  value: MaybeNumber,
  cost: number,
  precision = 2
): number | null {
  if (!finite(cost)) return null;
  return convertWith(value, v => ((v - cost) / cost) * 100, precision);
}
/** Profit as a percentage of the selling price. @example profitMargin(100, 60) // 40 @example profitMargin(0, 60) // null */
export function profitMargin(
  value: MaybeNumber,
  cost: number,
  precision = 2
): number | null {
  if (!finite(cost)) return null;
  return convertWith(value, v => ((v - cost) / v) * 100, precision);
}
/** Profit as a percentage of the cost. @example markupPercent(150, 100) // 50 @example markupPercent(150, 0) // null */
export function markupPercent(
  value: MaybeNumber,
  cost: number,
  precision = 2
): number | null {
  if (!finite(cost)) return null;
  return convertWith(value, v => ((v - cost) / cost) * 100, precision);
}
/** Selling price that reaches a target margin on a cost. @example priceForMargin(60, 40) // 100 @example priceForMargin(60, 100) // null */
export function priceForMargin(
  value: MaybeNumber,
  marginPercent: number,
  precision = 2
): number | null {
  if (!finite(marginPercent)) return null;
  return marginPercent < 100
    ? convertWith(value, v => v / (1 - marginPercent / 100), precision)
    : null;
}
/** Units to sell before fixed costs are covered. @example breakEvenUnits(10000, 25, 15) // 1000 @example breakEvenUnits(10000, 15, 15) // null */
export function breakEvenUnits(
  value: MaybeNumber,
  unitPrice: number,
  unitCost: number
): number | null {
  if (!finite(unitPrice) || !finite(unitCost)) return null;
  return unitPrice > unitCost
    ? convertWith(value, v => Math.ceil(v / (unitPrice - unitCost)))
    : null;
}
/** Price including a tax percentage. @example addTax(100, 20) // 120 */
export function addTax(
  value: MaybeNumber,
  taxPercent: number,
  precision = 2
): number | null {
  if (!finite(taxPercent)) return null;
  return convertWith(value, v => v * (1 + taxPercent / 100), precision);
}
/** Net price from a tax-inclusive price. @example removeTax(120, 20) // 100 @example removeTax(120, -100) // null */
export function removeTax(
  value: MaybeNumber,
  taxPercent: number,
  precision = 2
): number | null {
  if (!finite(taxPercent)) return null;
  return convertWith(value, v => v / (1 + taxPercent / 100), precision);
}
/** Tax contained in a tax-inclusive price. @example includedTax(120, 20) // 20 @example includedTax(120, -100) // null */
export function includedTax(
  value: MaybeNumber,
  taxPercent: number,
  precision = 2
): number | null {
  if (!finite(taxPercent)) return null;
  return convertWith(value, v => v - v / (1 + taxPercent / 100), precision);
}
/** Price after a percentage discount. @example discountedPrice(80, 25) // 60 @example discountedPrice(80, 120) // null */
export function discountedPrice(
  value: MaybeNumber,
  discountPercent: number,
  precision = 2
): number | null {
  if (!finite(discountPercent)) return null;
  return discountPercent >= 0 && discountPercent <= 100
    ? convertWith(value, v => v * (1 - discountPercent / 100), precision)
    : null;
}
/** Price before a percentage discount was applied. @example originalPrice(60, 25) // 80 @example originalPrice(60, 100) // null */
export function originalPrice(
  value: MaybeNumber,
  discountPercent: number,
  precision = 2
): number | null {
  if (!finite(discountPercent)) return null;
  return discountPercent >= 0 && discountPercent < 100
    ? convertWith(value, v => v / (1 - discountPercent / 100), precision)
    : null;
}
/** Percentage saved compared with the original price. @example savingPercent(60, 80) // 25 @example savingPercent(60, 0) // null */
export function savingPercent(
  value: MaybeNumber,
  originalAmount: number,
  precision = 2
): number | null {
  if (!finite(originalAmount)) return null;
  return originalAmount > 0
    ? convertWith(value, v => (1 - v / originalAmount) * 100, precision)
    : null;
}
/** Bill total including a tip. @example totalWithTip(50, 15) // 57.5 */
export function totalWithTip(
  value: MaybeNumber,
  tipPercent: number,
  precision = 2
): number | null {
  if (!finite(tipPercent)) return null;
  return convertWith(value, v => v * (1 + tipPercent / 100), precision);
}
/** Split an amount into cents-exact shares that add up to the total. @example splitAmount(100, 3) // [33.34, 33.33, 33.33] @example splitAmount(100, 0) // [] */
export function splitAmount(
  value: MaybeNumber,
  shares: number,
  fractionDigits = 2
): number[] {
  if (
    !finite(value) ||
    !integer(shares, 1, 1000) ||
    !integer(fractionDigits, 0, 4)
  )
    return [];
  const scale = 10 ** fractionDigits,
    total = Math.round(Math.abs(value) * scale),
    base = Math.floor(total / shares),
    extra = total - base * shares,
    sign = value < 0 ? -1 : 1;
  return Array.from(
    { length: shares },
    (_, i) => (sign * (base + (i < extra ? 1 : 0))) / scale
  );
}
/** Yearly loss of value in equal steps. @example straightLineDepreciation(10000, 1000, 5) // 1800 @example straightLineDepreciation(10000, 1000, 0) // null */
export function straightLineDepreciation(
  value: MaybeNumber,
  salvageValue: number,
  years: number,
  precision = 2
): number | null {
  if (!finite(salvageValue) || !finite(years)) return null;
  return years > 0
    ? convertWith(value, v => (v - salvageValue) / years, precision)
    : null;
}
/** Value left after yearly depreciation at a fixed percentage. @example decliningBalance(10000, 20, 3) // 5120 @example decliningBalance(10000, 120, 3) // null */
export function decliningBalance(
  value: MaybeNumber,
  ratePercent: number,
  years: number,
  precision = 2
): number | null {
  if (!finite(ratePercent) || !finite(years)) return null;
  return ratePercent >= 0 && ratePercent <= 100
    ? convertWith(value, v => v * growth(-ratePercent, years), precision)
    : null;
}
/** Buying power left after years of inflation. @example afterInflation(1000, 3, 10) // 744.09 @example afterInflation(1000, -100, 10) // null */
export function afterInflation(
  value: MaybeNumber,
  inflationPercent: number,
  years: number,
  precision = 2
): number | null {
  if (!finite(inflationPercent) || !finite(years)) return null;
  return convertWith(
    value,
    v => v / growth(inflationPercent, years),
    precision
  );
}
/** Years for money to double at a yearly rate in percent. @example yearsToDouble(7) // 10.24 @example yearsToDouble(0) // null */
export function yearsToDouble(
  value: MaybeNumber,
  precision = 2
): number | null {
  return convertWith(
    value,
    v => (v > 0 ? Math.log(2) / Math.log(1 + v / 100) : null),
    precision
  );
}
/** Net present value of cash flows, the first one happening today. @example netPresentValue([-1000, 500, 500, 500], 10) // 243.43 @example netPresentValue([], 10) // null */
export function netPresentValue(
  value: MaybeNumbers,
  ratePercent: number,
  precision = 2
): number | null {
  if (!finite(ratePercent)) return null;
  if (!numbers(value) || value.length === 0) return null;
  return convertWith(
    0,
    () =>
      value.reduce(
        (sum, flow, year) => sum + flow / growth(ratePercent, year),
        0
      ),
    precision
  );
}
/** Periods until cumulative cash flow turns positive, with a partial last period. @example paybackPeriod([-1000, 400, 400, 400]) // 2.5 @example paybackPeriod([-1000, 100]) // null @example paybackPeriod([5]) // 0 */
export function paybackPeriod(
  value: MaybeNumbers,
  precision = 2
): number | null {
  if (!numbers(value)) return null;
  let balance = 0;
  for (const [period, flow] of value.entries()) {
    if (balance + flow >= 0)
      return convertWith(
        balance,
        b => (period === 0 ? 0 : period - 1 - b / flow),
        precision
      );
    balance += flow;
  }
  return null;
}
/** Yearly salary from an hourly wage. @example hourlyToAnnual(25) // 52000 @example hourlyToAnnual(25, 0) // null */
export function hourlyToAnnual(
  value: MaybeNumber,
  hoursPerWeek = 40,
  weeksPerYear = 52,
  precision = 2
): number | null {
  if (!finite(hoursPerWeek) || !finite(weeksPerYear)) return null;
  return hoursPerWeek > 0 && weeksPerYear > 0
    ? convertWith(value, v => v * hoursPerWeek * weeksPerYear, precision)
    : null;
}
/** Hourly wage from a yearly salary. @example annualToHourly(52000) // 25 @example annualToHourly(52000, 0) // null */
export function annualToHourly(
  value: MaybeNumber,
  hoursPerWeek = 40,
  weeksPerYear = 52,
  precision = 2
): number | null {
  if (!finite(hoursPerWeek) || !finite(weeksPerYear)) return null;
  return hoursPerWeek > 0 && weeksPerYear > 0
    ? convertWith(value, v => v / hoursPerWeek / weeksPerYear, precision)
    : null;
}
/** Price of one unit in a pack. @example unitPrice(11.94, 6) // 1.99 @example unitPrice(11.94, 0) // null */
export function unitPrice(
  value: MaybeNumber,
  quantity: number,
  precision = 2
): number | null {
  if (!finite(quantity)) return null;
  return quantity > 0 ? convertWith(value, v => v / quantity, precision) : null;
}
/** Whole minor units such as cents to a major amount. @example centsToAmount(1999) // 19.99 @example centsToAmount(1999, 9) // null */
export function centsToAmount(
  value: MaybeNumber,
  fractionDigits = 2
): number | null {
  return integer(fractionDigits, 0, 4)
    ? convertWith(value, v => v / 10 ** fractionDigits)
    : null;
}
/** Major amount to whole minor units such as cents. @example amountToCents(19.99) // 1999 @example amountToCents(1, 9) // null */
export function amountToCents(
  value: MaybeNumber,
  fractionDigits = 2
): number | null {
  return integer(fractionDigits, 0, 4)
    ? convertWith(value, v => v * 10 ** fractionDigits, 0)
    : null;
}
/** Convert an amount with an exchange rate you supply. @example exchangeAmount(100, 0.92) // 92 @example exchangeAmount(100, -1) // null */
export function exchangeAmount(
  value: MaybeNumber,
  rate: number,
  precision = 2
): number | null {
  if (!finite(rate)) return null;
  return rate > 0 ? convertWith(value, v => v * rate, precision) : null;
}
