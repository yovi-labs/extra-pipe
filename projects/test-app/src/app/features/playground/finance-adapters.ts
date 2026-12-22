// Generated from finance.functions.ts by scripts/generate-pipes.mjs. Do not edit.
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
} from 'extra-pipe';
import type { PipeAdapter } from './json-contracts';
import { adapt, arrayOf, nullable, number, optional } from './json-contracts';

export const FINANCE_ADAPTERS = {
  simpleInterest: adapt(
    simpleInterest,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  futureValue: adapt(
    futureValue,
    [nullable(number), number, number, optional(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2], parameters[3]],
  ),
  compoundInterest: adapt(
    compoundInterest,
    [nullable(number), number, number, optional(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2], parameters[3]],
  ),
  presentValue: adapt(
    presentValue,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  loanPayment: adapt(
    loanPayment,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  loanInterest: adapt(
    loanInterest,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  loanBalance: adapt(
    loanBalance,
    [nullable(number), number, number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2], parameters[3]],
  ),
  effectiveAnnualRate: adapt(
    effectiveAnnualRate,
    [nullable(number), optional(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  savingsGrowth: adapt(
    savingsGrowth,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  annualGrowthRate: adapt(
    annualGrowthRate,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  returnOnInvestment: adapt(
    returnOnInvestment,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  profitMargin: adapt(
    profitMargin,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  markupPercent: adapt(
    markupPercent,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  priceForMargin: adapt(
    priceForMargin,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  breakEvenUnits: adapt(breakEvenUnits, [nullable(number), number, number], (value, parameters) => [
    value,
    parameters[0],
    parameters[1],
  ]),
  addTax: adapt(addTax, [nullable(number), number, optional(number)], (value, parameters) => [
    value,
    parameters[0],
    parameters[1],
  ]),
  removeTax: adapt(removeTax, [nullable(number), number, optional(number)], (value, parameters) => [
    value,
    parameters[0],
    parameters[1],
  ]),
  includedTax: adapt(
    includedTax,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  discountedPrice: adapt(
    discountedPrice,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  originalPrice: adapt(
    originalPrice,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  savingPercent: adapt(
    savingPercent,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  totalWithTip: adapt(
    totalWithTip,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  splitAmount: adapt(
    splitAmount,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  straightLineDepreciation: adapt(
    straightLineDepreciation,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  decliningBalance: adapt(
    decliningBalance,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  afterInflation: adapt(
    afterInflation,
    [nullable(number), number, number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  yearsToDouble: adapt(yearsToDouble, [nullable(number), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  netPresentValue: adapt(
    netPresentValue,
    [nullable(arrayOf(number)), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
  paybackPeriod: adapt(
    paybackPeriod,
    [nullable(arrayOf(number)), optional(number)],
    (value, parameters) => [value, parameters[0]],
  ),
  hourlyToAnnual: adapt(
    hourlyToAnnual,
    [nullable(number), optional(number), optional(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  annualToHourly: adapt(
    annualToHourly,
    [nullable(number), optional(number), optional(number), optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1], parameters[2]],
  ),
  unitPrice: adapt(unitPrice, [nullable(number), number, optional(number)], (value, parameters) => [
    value,
    parameters[0],
    parameters[1],
  ]),
  centsToAmount: adapt(centsToAmount, [nullable(number), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  amountToCents: adapt(amountToCents, [nullable(number), optional(number)], (value, parameters) => [
    value,
    parameters[0],
  ]),
  exchangeAmount: adapt(
    exchangeAmount,
    [nullable(number), number, optional(number)],
    (value, parameters) => [value, parameters[0], parameters[1]],
  ),
} satisfies Readonly<Record<string, PipeAdapter>>;
