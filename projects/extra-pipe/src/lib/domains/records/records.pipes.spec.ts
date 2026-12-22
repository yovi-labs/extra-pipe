// Generated from records.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  recordKeys,
  recordValues,
  sortKeys,
  withoutNullish,
  toQueryString,
  changedKeys,
  isDeepEqual,
  kindOf,
  booleanLabel,
  largestKey,
  fallbackValue,
  lookupLabel,
} from './records.functions';
import {
  RecordKeysPipe,
  RecordValuesPipe,
  SortKeysPipe,
  WithoutNullishPipe,
  ToQueryStringPipe,
  ChangedKeysPipe,
  IsDeepEqualPipe,
  KindOfPipe,
  BooleanLabelPipe,
  LargestKeyPipe,
  FallbackValuePipe,
  LookupLabelPipe,
} from './records.pipes';

describe('records pipes', () => {
  verifyPipe(
    'recordKeys',
    recordKeys,
    new RecordKeysPipe(),
    [],
    [],
    [[[{ a: 1, b: 2 }], ['a', 'b']]]
  );
  verifyPipe(
    'recordValues',
    recordValues,
    new RecordValuesPipe(),
    [],
    [],
    [[[{ a: 1, b: 2 }], [1, 2]]]
  );
  verifyPipe(
    'sortKeys',
    sortKeys,
    new SortKeysPipe(),
    null,
    [],
    [[[{ b: 1, a: 2 }], { a: 2, b: 1 }]]
  );
  verifyPipe(
    'withoutNullish',
    withoutNullish,
    new WithoutNullishPipe(),
    null,
    [],
    [[[{ a: 1, b: null }], { a: 1 }]]
  );
  verifyPipe(
    'toQueryString',
    toQueryString,
    new ToQueryStringPipe(),
    '',
    [],
    [[[{ q: 'a b', tag: ['x', 'y'], page: null }], 'q=a+b&tag=x&tag=y']]
  );
  verifyPipe(
    'changedKeys',
    changedKeys,
    new ChangedKeysPipe(),
    [],
    [],
    [
      [
        [
          { a: 1, b: 2 },
          { a: 1, b: 3, c: 4 },
        ],
        ['b', 'c'],
      ],
    ]
  );
  verifyPipe(
    'isDeepEqual',
    isDeepEqual,
    new IsDeepEqualPipe(),
    undefined,
    [],
    [
      [[{ a: [1, 2] }, { a: [1, 2] }], true],
      [[{ a: 1 }, { a: 2 }], false],
      [[{ a: 1 }, 1], false],
    ]
  );
  verifyPipe(
    'kindOf',
    kindOf,
    new KindOfPipe(),
    undefined,
    [],
    [
      [[[1]], 'array'],
      [[null], 'null'],
      [['a'], 'string'],
    ]
  );
  verifyPipe(
    'booleanLabel',
    booleanLabel,
    new BooleanLabelPipe(),
    undefined,
    [1, 2, 3],
    [
      [[true], 'Yes'],
      [[false, 'On', 'Off'], 'Off'],
      [[null], '—'],
    ]
  );
  verifyPipe(
    'largestKey',
    largestKey,
    new LargestKeyPipe(),
    '',
    [],
    [
      [[{ a: 3, b: 8, c: 'x' }], 'b'],
      [[{}], ''],
    ]
  );
  verifyPipe(
    'fallbackValue',
    fallbackValue,
    new FallbackValuePipe(),
    undefined,
    [],
    [
      [[null, 0], 0],
      [[5, 0], 5],
    ]
  );
  verifyPipe(
    'lookupLabel',
    lookupLabel,
    new LookupLabelPipe(),
    undefined,
    [2],
    [
      [['paid', { paid: 'Paid', due: 'Payment due' }], 'Paid'],
      [['lost', { paid: 'Paid' }, 'Unknown'], 'Unknown'],
    ]
  );
});
