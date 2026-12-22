// Generated from lists.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  itemAt,
  takeFirst,
  takeLast,
  skipFirst,
  reverseItems,
  rotateItems,
  uniqueValues,
  duplicateValues,
  withoutValue,
  sharedValues,
  missingValues,
  insertItem,
  moveItem,
  everyNthItem,
  intersperse,
  interleave,
  splitIntoColumns,
  transposeRows,
  sortNumbers,
  sortTexts,
  shuffleItems,
  joinPresent,
  joinWithMore,
  countItems,
  mostCommonValue,
  hasSameItems,
  compactRanges,
  countUpTo,
  pageWindow,
  searchBy,
  betweenBy,
  presentBy,
  topBy,
} from './lists.functions';
import {
  ItemAtPipe,
  TakeFirstPipe,
  TakeLastPipe,
  SkipFirstPipe,
  ReverseItemsPipe,
  RotateItemsPipe,
  UniqueValuesPipe,
  DuplicateValuesPipe,
  WithoutValuePipe,
  SharedValuesPipe,
  MissingValuesPipe,
  InsertItemPipe,
  MoveItemPipe,
  EveryNthItemPipe,
  InterspersePipe,
  InterleavePipe,
  SplitIntoColumnsPipe,
  TransposeRowsPipe,
  SortNumbersPipe,
  SortTextsPipe,
  ShuffleItemsPipe,
  JoinPresentPipe,
  JoinWithMorePipe,
  CountItemsPipe,
  MostCommonValuePipe,
  HasSameItemsPipe,
  CompactRangesPipe,
  CountUpToPipe,
  PageWindowPipe,
  SearchByPipe,
  BetweenByPipe,
  PresentByPipe,
  TopByPipe,
} from './lists.pipes';

describe('lists pipes', () => {
  verifyPipe(
    'itemAt',
    itemAt,
    new ItemAtPipe(),
    null,
    [1],
    [
      [[['a', 'b', 'c'], -1], 'c'],
      [[['a'], 5], null],
      [[['a', 'b']], 'a'],
    ]
  );
  verifyPipe(
    'takeFirst',
    takeFirst,
    new TakeFirstPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3], 2],
        [1, 2],
      ],
      [[[1], -1], []],
      [[[1, 2]], [1]],
    ]
  );
  verifyPipe(
    'takeLast',
    takeLast,
    new TakeLastPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3], 2],
        [2, 3],
      ],
      [[[1], 0], []],
      [[[1, 2]], [2]],
    ]
  );
  verifyPipe(
    'skipFirst',
    skipFirst,
    new SkipFirstPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3], 1],
        [2, 3],
      ],
      [[[1], -1], []],
      [[[1, 2]], [2]],
    ]
  );
  verifyPipe(
    'reverseItems',
    reverseItems,
    new ReverseItemsPipe(),
    [],
    [],
    [[[[1, 2, 3]], [3, 2, 1]]]
  );
  verifyPipe(
    'rotateItems',
    rotateItems,
    new RotateItemsPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3, 4], 1],
        [2, 3, 4, 1],
      ],
      [
        [[1, 2, 3], -1],
        [3, 1, 2],
      ],
      [[[1, 2, 3]], [2, 3, 1]],
    ]
  );
  verifyPipe(
    'uniqueValues',
    uniqueValues,
    new UniqueValuesPipe(),
    [],
    [],
    [[[[1, 2, 1, 3]], [1, 2, 3]]]
  );
  verifyPipe(
    'duplicateValues',
    duplicateValues,
    new DuplicateValuesPipe(),
    [],
    [],
    [[[['a', 'b', 'a']], ['a']]]
  );
  verifyPipe(
    'withoutValue',
    withoutValue,
    new WithoutValuePipe(),
    [],
    [],
    [[[[1, 2, 1], 1], [2]]]
  );
  verifyPipe(
    'sharedValues',
    sharedValues,
    new SharedValuesPipe(),
    [],
    [],
    [
      [
        [
          [1, 2, 3],
          [2, 3, 4],
        ],
        [2, 3],
      ],
    ]
  );
  verifyPipe(
    'missingValues',
    missingValues,
    new MissingValuesPipe(),
    [],
    [],
    [
      [
        [[1, 2, 3], [2]],
        [1, 3],
      ],
    ]
  );
  verifyPipe(
    'insertItem',
    insertItem,
    new InsertItemPipe(),
    [],
    [1],
    [
      [
        [[1, 3], 1, 2],
        [1, 2, 3],
      ],
    ]
  );
  verifyPipe(
    'moveItem',
    moveItem,
    new MoveItemPipe(),
    [],
    [1, 2],
    [
      [
        [['a', 'b', 'c'], 0, 2],
        ['b', 'c', 'a'],
      ],
      [
        [['a', 'b'], 5, 0],
        ['a', 'b'],
      ],
    ]
  );
  verifyPipe(
    'everyNthItem',
    everyNthItem,
    new EveryNthItemPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3, 4, 5], 2],
        [1, 3, 5],
      ],
      [[[1], 0], []],
      [[[1, 2, 3]], [1, 3]],
    ]
  );
  verifyPipe(
    'intersperse',
    intersperse,
    new InterspersePipe(),
    [],
    [],
    [
      [
        [[1, 2, 3], 0],
        [1, 0, 2, 0, 3],
      ],
    ]
  );
  verifyPipe(
    'interleave',
    interleave,
    new InterleavePipe(),
    [],
    [],
    [
      [
        [
          [1, 2, 3],
          ['a', 'b'],
        ],
        [1, 'a', 2, 'b', 3],
      ],
    ]
  );
  verifyPipe(
    'splitIntoColumns',
    splitIntoColumns,
    new SplitIntoColumnsPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3, 4, 5], 2],
        [
          [1, 2, 3],
          [4, 5],
        ],
      ],
      [[[1], 0], []],
      [[[1, 2]], [[1], [2]]],
    ]
  );
  verifyPipe(
    'transposeRows',
    transposeRows,
    new TransposeRowsPipe(),
    [],
    [],
    [
      [
        [
          [
            [1, 2],
            [3, 4],
          ],
        ],
        [
          [1, 3],
          [2, 4],
        ],
      ],
      [[[]], []],
    ]
  );
  verifyPipe(
    'sortNumbers',
    sortNumbers,
    new SortNumbersPipe(),
    [],
    [],
    [
      [[[10, 9, 1]], [1, 9, 10]],
      [
        [[10, 9, 1], 'desc'],
        [10, 9, 1],
      ],
    ]
  );
  verifyPipe(
    'sortTexts',
    sortTexts,
    new SortTextsPipe('en-US'),
    [],
    [],
    [[[['file10', 'File2', 'a']], ['a', 'File2', 'file10']]]
  );
  verifyPipe(
    'shuffleItems',
    shuffleItems,
    new ShuffleItemsPipe(),
    [],
    [1],
    [
      [
        [[1, 2, 3, 4, 5], 7],
        [4, 2, 3, 5, 1],
      ],
      [[[]], []],
    ]
  );
  verifyPipe(
    'joinPresent',
    joinPresent,
    new JoinPresentPipe(),
    '',
    [1],
    [[[['Rabat', null, '', 'Morocco'], ', '], 'Rabat, Morocco']]
  );
  verifyPipe(
    'joinWithMore',
    joinWithMore,
    new JoinWithMorePipe(),
    '',
    [1, 2],
    [
      [[['Ana', 'Sam', 'Lee', 'Kim'], 2], 'Ana, Sam +2'],
      [[['Ana'], 2], 'Ana'],
      [[['Ana'], -1], ''],
      [[['Ana', 'Sam']], 'Ana, Sam'],
    ]
  );
  verifyPipe(
    'countItems',
    countItems,
    new CountItemsPipe(),
    null,
    [],
    [
      [[[1, 2, 3]], 3],
      [['abc'], 3],
      [[5], null],
      [[new Set(['a'])], 1],
    ]
  );
  verifyPipe(
    'mostCommonValue',
    mostCommonValue,
    new MostCommonValuePipe(),
    null,
    [],
    [
      [[['a', 'b', 'b']], 'b'],
      [[[]], null],
    ]
  );
  verifyPipe(
    'hasSameItems',
    hasSameItems,
    new HasSameItemsPipe(),
    false,
    [],
    [
      [
        [
          [1, 2],
          [2, 1],
        ],
        true,
      ],
      [
        [
          [1, 1],
          [1, 2],
        ],
        false,
      ],
      [[[1], [1, 2]], false],
    ]
  );
  verifyPipe(
    'compactRanges',
    compactRanges,
    new CompactRangesPipe(),
    '',
    [],
    [
      [[[1, 2, 3, 5, 8, 9]], '1–3, 5, 8–9'],
      [[[]], ''],
    ]
  );
  verifyPipe(
    'countUpTo',
    countUpTo,
    new CountUpToPipe(),
    [],
    [],
    [
      [[4], [1, 2, 3, 4]],
      [[-1], []],
    ]
  );
  verifyPipe(
    'pageWindow',
    pageWindow,
    new PageWindowPipe(),
    [],
    [1, 2],
    [
      [
        [5, 10],
        [1, 0, 4, 5, 6, 0, 10],
      ],
      [
        [1, 3],
        [1, 2, 3],
      ],
      [[4, 3], []],
    ]
  );
  verifyPipe(
    'searchBy',
    searchBy,
    new SearchByPipe(),
    [],
    [2],
    [
      [[[{ name: 'Ana' }, { name: 'Sam' }], 'name', 'an'], [{ name: 'Ana' }]],
      [[[{ id: 12 }, { id: 7 }], 'id', '2'], [{ id: 12 }]],
    ]
  );
  verifyPipe(
    'betweenBy',
    betweenBy,
    new BetweenByPipe(),
    [],
    [2, 3],
    [[[[{ price: 5 }, { price: 15 }], 'price', 10, 20], [{ price: 15 }]]]
  );
  verifyPipe(
    'presentBy',
    presentBy,
    new PresentByPipe(),
    [],
    [],
    [
      [[[{ email: 'a@b.co' }, { email: '' }], 'email'], [{ email: 'a@b.co' }]],
      [[[{ id: null }, { id: 0 }], 'id'], [{ id: 0 }]],
    ]
  );
  verifyPipe(
    'topBy',
    topBy,
    new TopByPipe(),
    [],
    [2],
    [
      [
        [[{ score: 1 }, { score: 9 }, { score: 5 }], 'score', 2],
        [{ score: 9 }, { score: 5 }],
      ],
      [[[{ score: 1 }], 'score', -1], []],
      [
        [[{ score: 1 }, { score: 2 }], 'score'],
        [{ score: 2 }, { score: 1 }],
      ],
    ]
  );
});
