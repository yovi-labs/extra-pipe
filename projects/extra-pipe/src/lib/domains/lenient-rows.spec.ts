import { resetDiagnostics } from '../internal/diagnostics';
import {
  countBy,
  filterBy,
  groupBy,
  indexBy,
  mergeBy,
  pluck,
} from './collections/collections.functions';
import {
  averageBy,
  extentBy,
  maxBy,
  minBy,
  percentileBy,
  sumBy,
  summarizeBy,
  weightedAverageBy,
} from './metrics/metrics.functions';

class Order {
  constructor(
    public id: number,
    public total: number | null,
    public team = 'A'
  ) {}
  get label(): string {
    return 'order-' + this.id;
  }
}

describe('class instances as rows', () => {
  const orders = [new Order(1, 10), new Order(2, 30, 'B'), new Order(3, 20)];

  it('reads own data fields in read-only collection pipes', () => {
    expect(pluck(orders, 'id')).toEqual([1, 2, 3]);
    expect(filterBy(orders, 'team', 'A')).toEqual([orders[0], orders[2]]);
    expect(countBy(orders, 'team')).toEqual([
      { key: 'A', count: 2 },
      { key: 'B', count: 1 },
    ]);
    expect(indexBy(orders, 'id').get(2)).toBe(orders[1]);
    expect(groupBy(orders, 'team')[0].items[0]).toBe(orders[0]);
  });

  it('keeps getters inert and still rejects non-object items', () => {
    expect(pluck(orders, 'label' as never)).toEqual([
      undefined,
      undefined,
      undefined,
    ]);
    expect(pluck([new Date()] as never, 'id' as never)).toEqual([]);
    expect(pluck([[1]] as never, 'id' as never)).toEqual([]);
    expect(pluck([null] as never, 'id' as never)).toEqual([]);
  });

  it('keeps mergeBy strict because it rebuilds rows as plain objects', () => {
    expect(mergeBy(orders, [{ id: 1 }], 'id' as never)).toEqual([]);
    expect(mergeBy([{ id: 1, a: 1 }], [{ id: 1, b: 2 }], 'id')).toEqual([
      { id: 1, a: 1, b: 2 },
    ]);
  });

  it('works for metrics', () => {
    const data = [new Order(1, 10), new Order(2, 30)];
    expect(sumBy(data, 'total')).toBe(40);
    expect(maxBy(data, 'total')).toBe(data[1]);
  });
});

describe('skipInvalid metrics', () => {
  const rows = [
    { v: 10, w: 1 },
    { v: null, w: 5 },
    { v: 30, w: 3 },
    { v: NaN, w: 1 },
    { w: 1 },
  ] as { v?: number | null; w: number }[];

  it('returns null by default when any field is not finite', () => {
    expect(sumBy(rows, 'v')).toBeNull();
    expect(averageBy(rows, 'v')).toBeNull();
    expect(minBy(rows, 'v')).toBeNull();
    expect(maxBy(rows, 'v')).toBeNull();
    expect(extentBy(rows, 'v')).toBeNull();
    expect(summarizeBy(rows, 'v')).toBeNull();
    expect(percentileBy(rows, 'v')).toBeNull();
    expect(weightedAverageBy(rows, 'v', 'w')).toBeNull();
    expect(sumBy(rows, 'v', { skipInvalid: false })).toBeNull();
  });

  it('ignores invalid rows when asked and keeps row identity', () => {
    const options = { skipInvalid: true };
    expect(sumBy(rows, 'v', options)).toBe(40);
    expect(averageBy(rows, 'v', options)).toBe(20);
    expect(minBy(rows, 'v', options)).toBe(rows[0]);
    expect(maxBy(rows, 'v', options)).toBe(rows[2]);
    expect(extentBy(rows, 'v', options)).toEqual([10, 30]);
    expect(summarizeBy(rows, 'v', options)).toEqual({
      count: 2,
      sum: 40,
      mean: 20,
      min: 10,
      max: 30,
    });
    expect(percentileBy(rows, 'v', 50, options)).toBe(20);
    expect(weightedAverageBy(rows, 'v', 'w', options)).toBe(
      (10 * 1 + 30 * 3) / 4
    );
  });

  it('still returns null when nothing valid remains or the input is invalid', () => {
    const options = { skipInvalid: true };
    expect(sumBy([{ v: null }], 'v', options)).toBe(0);
    expect(averageBy([{ v: null }], 'v', options)).toBeNull();
    expect(maxBy([{ v: null }], 'v', options)).toBeNull();
    expect(
      weightedAverageBy([{ v: null, w: 1 }], 'v', 'w', options)
    ).toBeNull();
    expect(sumBy(null, 'v' as never, options)).toBeNull();
    expect(sumBy([null] as never, 'v' as never, options)).toBeNull();
  });

  it('never lets skipInvalid hide negative weights', () => {
    expect(
      weightedAverageBy([{ v: 1, w: -1 }], 'v', 'w', { skipInvalid: true })
    ).toBeNull();
  });
});

describe('dev-mode diagnostics', () => {
  let warn: jasmine.Spy;
  beforeEach(() => {
    resetDiagnostics();
    warn = spyOn(console, 'warn');
  });

  it('explains why a pipe produced nothing, once per distinct problem', () => {
    pluck('nope' as never, 'id' as never);
    pluck('nope' as never, 'id' as never);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.calls.mostRecent().args[0]).toBe(
      '[extra-pipe] pluck: expected an array, received string.'
    );
    pluck([{ id: 1 }, 7] as never, 'id' as never);
    expect(warn.calls.mostRecent().args[0]).toContain(
      'item at index 1 is 7'
    );
  });

  it('names the offending field and points to skipInvalid', () => {
    sumBy([{ n: 1 }, { n: null }], 'n');
    expect(warn.calls.mostRecent().args[0]).toContain('field "n" at index 1');
    expect(warn.calls.mostRecent().args[0]).toContain('skipInvalid');
    resetDiagnostics();
    sumBy([{ n: NaN }], 'n');
    expect(warn.calls.mostRecent().args[0]).toContain('is NaN');
  });

  it('stays silent for null/undefined (async pipe loading) and for valid input', () => {
    pluck(null, 'id' as never);
    pluck(undefined, 'id' as never);
    sumBy(null, 'n' as never);
    groupBy(undefined, 'id' as never);
    mergeBy(null, [], 'id' as never);
    pluck([{ id: 1 }], 'id');
    sumBy([{ n: 1 }], 'n', { skipInvalid: true });
    expect(warn).not.toHaveBeenCalled();
  });

  it('explains mergeBy needing plain objects', () => {
    mergeBy([new Order(1, 1)] as never, [], 'id' as never);
    expect(warn.calls.mostRecent().args[0]).toContain('plain object');
    resetDiagnostics();
    mergeBy('x' as never, [], 'id' as never);
    expect(warn.calls.mostRecent().args[0]).toContain('array of plain objects');
  });
});
