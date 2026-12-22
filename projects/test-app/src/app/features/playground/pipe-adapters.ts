import type { PipeSelector } from '../../data/pipe-examples';
import { COLLECTIONS_ADAPTERS } from './collections-adapters';
import { DATES_ADAPTERS } from './dates-adapters';
import { DISPLAY_ADAPTERS } from './display-adapters';
import type { PipeAdapter } from './json-contracts';
import { METRICS_ADAPTERS } from './metrics-adapters';
import { NUMBERS_ADAPTERS } from './numbers-adapters';
import { OBJECTS_ADAPTERS } from './objects-adapters';
import { TEXT_ADAPTERS } from './text-adapters';
import { CALENDAR_ADAPTERS } from './calendar-adapters';
import { CHECKS_ADAPTERS } from './checks-adapters';
import { COLORS_ADAPTERS } from './colors-adapters';
import { FINANCE_ADAPTERS } from './finance-adapters';
import { FORMATS_ADAPTERS } from './formats-adapters';
import { LISTS_ADAPTERS } from './lists-adapters';
import { MATH_ADAPTERS } from './math-adapters';
import { RECORDS_ADAPTERS } from './records-adapters';
import { SCIENCE_ADAPTERS } from './science-adapters';
import { STATISTICS_ADAPTERS } from './statistics-adapters';
import { STRINGS_ADAPTERS } from './strings-adapters';
import { UNITS_ADAPTERS } from './units-adapters';
import { WEB_ADAPTERS } from './web-adapters';

/** Compile-time exhaustive whitelist. No prototype lookup or dynamic code generation. */
const adapters = {
  ...COLLECTIONS_ADAPTERS,
  ...DATES_ADAPTERS,
  ...DISPLAY_ADAPTERS,
  ...METRICS_ADAPTERS,
  ...NUMBERS_ADAPTERS,
  ...OBJECTS_ADAPTERS,
  ...TEXT_ADAPTERS,
  ...CALENDAR_ADAPTERS,
  ...CHECKS_ADAPTERS,
  ...COLORS_ADAPTERS,
  ...FINANCE_ADAPTERS,
  ...FORMATS_ADAPTERS,
  ...LISTS_ADAPTERS,
  ...MATH_ADAPTERS,
  ...RECORDS_ADAPTERS,
  ...SCIENCE_ADAPTERS,
  ...STATISTICS_ADAPTERS,
  ...STRINGS_ADAPTERS,
  ...UNITS_ADAPTERS,
  ...WEB_ADAPTERS,
} satisfies Readonly<Record<PipeSelector, PipeAdapter>>;
export const PIPE_ADAPTERS: ReadonlyMap<string, PipeAdapter> = new Map(Object.entries(adapters));
