import { COLLECTIONS_EXAMPLES } from './examples/collections.examples';
import { DATES_EXAMPLES } from './examples/dates.examples';
import { DISPLAY_EXAMPLES } from './examples/display.examples';
import { METRICS_EXAMPLES } from './examples/metrics.examples';
import { NUMBERS_EXAMPLES } from './examples/numbers.examples';
import { OBJECTS_EXAMPLES } from './examples/objects.examples';
import { TEXT_EXAMPLES } from './examples/text.examples';
import { CALENDAR_EXAMPLES } from './examples/calendar.examples';
import { CHECKS_EXAMPLES } from './examples/checks.examples';
import { COLORS_EXAMPLES } from './examples/colors.examples';
import { FINANCE_EXAMPLES } from './examples/finance.examples';
import { FORMATS_EXAMPLES } from './examples/formats.examples';
import { LISTS_EXAMPLES } from './examples/lists.examples';
import { MATH_EXAMPLES } from './examples/math.examples';
import { RECORDS_EXAMPLES } from './examples/records.examples';
import { SCIENCE_EXAMPLES } from './examples/science.examples';
import { STATISTICS_EXAMPLES } from './examples/statistics.examples';
import { STRINGS_EXAMPLES } from './examples/strings.examples';
import { UNITS_EXAMPLES } from './examples/units.examples';
import { WEB_EXAMPLES } from './examples/web.examples';
import type { PipeExample } from './pipe-example.model';

export const PIPE_EXAMPLES = [
  ...COLLECTIONS_EXAMPLES,
  ...DATES_EXAMPLES,
  ...DISPLAY_EXAMPLES,
  ...METRICS_EXAMPLES,
  ...NUMBERS_EXAMPLES,
  ...OBJECTS_EXAMPLES,
  ...TEXT_EXAMPLES,
  ...CALENDAR_EXAMPLES,
  ...CHECKS_EXAMPLES,
  ...COLORS_EXAMPLES,
  ...FINANCE_EXAMPLES,
  ...FORMATS_EXAMPLES,
  ...LISTS_EXAMPLES,
  ...MATH_EXAMPLES,
  ...RECORDS_EXAMPLES,
  ...SCIENCE_EXAMPLES,
  ...STATISTICS_EXAMPLES,
  ...STRINGS_EXAMPLES,
  ...UNITS_EXAMPLES,
  ...WEB_EXAMPLES,
] as const;
export type PipeSelector = (typeof PIPE_EXAMPLES)[number]['selector'];
export const EXAMPLES_BY_SELECTOR: ReadonlyMap<string, PipeExample> = new Map(
  PIPE_EXAMPLES.map((example) => [example.selector, example]),
);
