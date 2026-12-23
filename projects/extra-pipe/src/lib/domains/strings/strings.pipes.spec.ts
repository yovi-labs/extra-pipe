// Generated from strings.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  reverseText,
  titleCase,
  headlineCase,
  sentenceCase,
  swapCase,
  lowerFirst,
  pascalCase,
  constantCase,
  dotCase,
  pathCase,
  trainCase,
  padStartText,
  padEndText,
  centerText,
  repeatText,
  surroundText,
  ensurePrefix,
  ensureSuffix,
  removePrefix,
  removeSuffix,
  removeWhitespace,
  onlyDigits,
  onlyLetters,
  removePunctuation,
  removeEmoji,
  extractEmoji,
  extractNumbers,
  extractLinks,
  extractEmails,
  extractHashtags,
  extractMentions,
  textBetween,
  textBefore,
  textAfter,
  firstCharacters,
  lastCharacters,
  nthWord,
  firstSentence,
  splitSentences,
  splitParagraphs,
  splitWords,
  splitCharacters,
  reverseWords,
  replaceText,
  countOccurrences,
  lineCount,
  byteLength,
  charactersRemaining,
  longestWord,
  indentLines,
  dedentLines,
  numberLines,
  removeBlankLines,
  uniqueLines,
  sortLines,
  firstLines,
  joinLines,
  pluralizeWord,
  possessive,
  withArticle,
  acronym,
  shiftLetters,
  toMorseCode,
  fromMorseCode,
  natoSpelling,
  editDistanceTo,
  similarityTo,
  containsText,
  isPalindrome,
  isBlank,
  smartPunctuation,
  preventOrphan,
  maskEmail,
  maskCardNumber,
  fallbackText,
  speakingSeconds,
  syllableCount,
  wordFrequency,
} from './strings.functions';
import {
  ReverseTextPipe,
  TitleCasePipe,
  HeadlineCasePipe,
  SentenceCasePipe,
  SwapCasePipe,
  LowerFirstPipe,
  PascalCasePipe,
  ConstantCasePipe,
  DotCasePipe,
  PathCasePipe,
  TrainCasePipe,
  PadStartTextPipe,
  PadEndTextPipe,
  CenterTextPipe,
  RepeatTextPipe,
  SurroundTextPipe,
  EnsurePrefixPipe,
  EnsureSuffixPipe,
  RemovePrefixPipe,
  RemoveSuffixPipe,
  RemoveWhitespacePipe,
  OnlyDigitsPipe,
  OnlyLettersPipe,
  RemovePunctuationPipe,
  RemoveEmojiPipe,
  ExtractEmojiPipe,
  ExtractNumbersPipe,
  ExtractLinksPipe,
  ExtractEmailsPipe,
  ExtractHashtagsPipe,
  ExtractMentionsPipe,
  TextBetweenPipe,
  TextBeforePipe,
  TextAfterPipe,
  FirstCharactersPipe,
  LastCharactersPipe,
  NthWordPipe,
  FirstSentencePipe,
  SplitSentencesPipe,
  SplitParagraphsPipe,
  SplitWordsPipe,
  SplitCharactersPipe,
  ReverseWordsPipe,
  ReplaceTextPipe,
  CountOccurrencesPipe,
  LineCountPipe,
  ByteLengthPipe,
  CharactersRemainingPipe,
  LongestWordPipe,
  IndentLinesPipe,
  DedentLinesPipe,
  NumberLinesPipe,
  RemoveBlankLinesPipe,
  UniqueLinesPipe,
  SortLinesPipe,
  FirstLinesPipe,
  JoinLinesPipe,
  PluralizeWordPipe,
  PossessivePipe,
  WithArticlePipe,
  AcronymPipe,
  ShiftLettersPipe,
  ToMorseCodePipe,
  FromMorseCodePipe,
  NatoSpellingPipe,
  EditDistanceToPipe,
  SimilarityToPipe,
  ContainsTextPipe,
  IsPalindromePipe,
  IsBlankPipe,
  SmartPunctuationPipe,
  PreventOrphanPipe,
  MaskEmailPipe,
  MaskCardNumberPipe,
  FallbackTextPipe,
  SpeakingSecondsPipe,
  SyllableCountPipe,
  WordFrequencyPipe,
} from './strings.pipes';

describe('strings pipes', () => {
  verifyPipe(
    'reverseText',
    reverseText,
    new ReverseTextPipe(),
    '',
    [],
    [
      [['abc'], 'cba'],
      [['a👍🏽b'], 'b👍🏽a'],
    ]
  );
  verifyPipe(
    'titleCase',
    titleCase,
    new TitleCasePipe(),
    '',
    [],
    [[['the quick fox'], 'The Quick Fox']]
  );
  verifyPipe(
    'headlineCase',
    headlineCase,
    new HeadlineCasePipe(),
    '',
    [],
    [[['the lord of the rings'], 'The Lord of the Rings']]
  );
  verifyPipe(
    'sentenceCase',
    sentenceCase,
    new SentenceCasePipe(),
    '',
    [],
    [[['HELLO THERE. how are you?'], 'Hello there. How are you?']]
  );
  verifyPipe(
    'swapCase',
    swapCase,
    new SwapCasePipe(),
    '',
    [],
    [[['Hello'], 'hELLO']]
  );
  verifyPipe(
    'lowerFirst',
    lowerFirst,
    new LowerFirstPipe(),
    '',
    [],
    [[['HelloWorld'], 'helloWorld']]
  );
  verifyPipe(
    'pascalCase',
    pascalCase,
    new PascalCasePipe(),
    '',
    [],
    [[['user profile-id'], 'UserProfileId']]
  );
  verifyPipe(
    'constantCase',
    constantCase,
    new ConstantCasePipe(),
    '',
    [],
    [[['maxRetryCount'], 'MAX_RETRY_COUNT']]
  );
  verifyPipe(
    'dotCase',
    dotCase,
    new DotCasePipe(),
    '',
    [],
    [[['userProfileId'], 'user.profile.id']]
  );
  verifyPipe(
    'pathCase',
    pathCase,
    new PathCasePipe(),
    '',
    [],
    [[['User Profile'], 'user/profile']]
  );
  verifyPipe(
    'trainCase',
    trainCase,
    new TrainCasePipe(),
    '',
    [],
    [[['contentType'], 'Content-Type']]
  );
  verifyPipe(
    'padStartText',
    padStartText,
    new PadStartTextPipe(),
    '',
    [1, 2],
    [
      [['7', 3, '0'], '007'],
      [['7', 3, 'ab'], ''],
      [['7', 3], '  7'],
    ]
  );
  verifyPipe(
    'padEndText',
    padEndText,
    new PadEndTextPipe(),
    '',
    [1, 2],
    [
      [['ab', 5, '.'], 'ab...'],
      [['a', -1], ''],
      [['a', 3], 'a  '],
    ]
  );
  verifyPipe(
    'centerText',
    centerText,
    new CenterTextPipe(),
    '',
    [1, 2],
    [
      [['hi', 6, '*'], '**hi**'],
      [['a', 3], ' a '],
    ]
  );
  verifyPipe(
    'repeatText',
    repeatText,
    new RepeatTextPipe(),
    '',
    [1, 2],
    [
      [['ab', 3, '-'], 'ab-ab-ab'],
      [['ab', -1], ''],
      [['ab', 2], 'abab'],
    ]
  );
  verifyPipe(
    'surroundText',
    surroundText,
    new SurroundTextPipe(),
    '',
    [1, 2],
    [
      [['note', '[', ']'], '[note]'],
      [['', '[', ']'], ''],
      [['a', '*'], '*a*'],
    ]
  );
  verifyPipe(
    'ensurePrefix',
    ensurePrefix,
    new EnsurePrefixPipe(),
    '',
    [1],
    [
      [['example.com', 'www.'], 'www.example.com'],
      [['#tag', '#'], '#tag'],
    ]
  );
  verifyPipe(
    'ensureSuffix',
    ensureSuffix,
    new EnsureSuffixPipe(),
    '',
    [1],
    [
      [['path', '/'], 'path/'],
      [['path/', '/'], 'path/'],
    ]
  );
  verifyPipe(
    'removePrefix',
    removePrefix,
    new RemovePrefixPipe(),
    '',
    [1],
    [
      [['#angular', '#'], 'angular'],
      [['angular', '#'], 'angular'],
    ]
  );
  verifyPipe(
    'removeSuffix',
    removeSuffix,
    new RemoveSuffixPipe(),
    '',
    [1],
    [
      [['report.pdf', '.pdf'], 'report'],
      [['report', '.pdf'], 'report'],
    ]
  );
  verifyPipe(
    'removeWhitespace',
    removeWhitespace,
    new RemoveWhitespacePipe(),
    '',
    [],
    [[[' a b\tc '], 'abc']]
  );
  verifyPipe(
    'onlyDigits',
    onlyDigits,
    new OnlyDigitsPipe(),
    '',
    [],
    [[['+1 (555) 010-99'], '155501099']]
  );
  verifyPipe(
    'onlyLetters',
    onlyLetters,
    new OnlyLettersPipe(),
    '',
    [],
    [[['a1-é2'], 'aé']]
  );
  verifyPipe(
    'removePunctuation',
    removePunctuation,
    new RemovePunctuationPipe(),
    '',
    [],
    [[['Hi, you! (ok)'], 'Hi you ok']]
  );
  verifyPipe(
    'removeEmoji',
    removeEmoji,
    new RemoveEmojiPipe(),
    '',
    [],
    [[['Done 🎉👍🏽!'], 'Done !']]
  );
  verifyPipe(
    'extractEmoji',
    extractEmoji,
    new ExtractEmojiPipe(),
    [],
    [],
    [[['Go 🚀 team 🇲🇦'], ['🚀', '🇲🇦']]]
  );
  verifyPipe(
    'extractNumbers',
    extractNumbers,
    new ExtractNumbersPipe(),
    [],
    [],
    [
      [['3 items, -2.5 off'], [3, -2.5]],
      [['none'], []],
    ]
  );
  verifyPipe(
    'extractLinks',
    extractLinks,
    new ExtractLinksPipe(),
    [],
    [],
    [
      [['See https://a.dev/x, ok'], ['https://a.dev/x']],
      [['none'], []],
    ]
  );
  verifyPipe(
    'extractEmails',
    extractEmails,
    new ExtractEmailsPipe(),
    [],
    [],
    [[['Mail a@b.co or c@d.org.'], ['a@b.co', 'c@d.org']]]
  );
  verifyPipe(
    'extractHashtags',
    extractHashtags,
    new ExtractHashtagsPipe(),
    [],
    [],
    [[['#angular is #fun'], ['angular', 'fun']]]
  );
  verifyPipe(
    'extractMentions',
    extractMentions,
    new ExtractMentionsPipe(),
    [],
    [],
    [[['Hi @ana and @sam'], ['ana', 'sam']]]
  );
  verifyPipe(
    'textBetween',
    textBetween,
    new TextBetweenPipe(),
    '',
    [1, 2],
    [
      [['id=[42];', '[', ']'], '42'],
      [['id=42', '[', ']'], ''],
    ]
  );
  verifyPipe(
    'textBefore',
    textBefore,
    new TextBeforePipe(),
    '',
    [1],
    [
      [['name@site.com', '@'], 'name'],
      [['name', '@'], 'name'],
    ]
  );
  verifyPipe(
    'textAfter',
    textAfter,
    new TextAfterPipe(),
    '',
    [1],
    [
      [['name@site.com', '@'], 'site.com'],
      [['name', '@'], ''],
    ]
  );
  verifyPipe(
    'firstCharacters',
    firstCharacters,
    new FirstCharactersPipe(),
    '',
    [1],
    [
      [['Angular', 3], 'Ang'],
      [['Angular', -1], ''],
      [['ab'], 'a'],
    ]
  );
  verifyPipe(
    'lastCharacters',
    lastCharacters,
    new LastCharactersPipe(),
    '',
    [1],
    [
      [['4242 1234', 4], '1234'],
      [['1', 0], ''],
      [['1', -1], ''],
      [['ab'], 'b'],
    ]
  );
  verifyPipe(
    'nthWord',
    nthWord,
    new NthWordPipe(),
    '',
    [1],
    [
      [['one two three', 2], 'two'],
      [['one two three', -1], 'three'],
      [['one', 5], ''],
      [['one two'], 'one'],
    ]
  );
  verifyPipe(
    'firstSentence',
    firstSentence,
    new FirstSentencePipe(),
    '',
    [],
    [
      [['One. Two.'], 'One.'],
      [['No end'], 'No end'],
      [[''], ''],
    ]
  );
  verifyPipe(
    'splitSentences',
    splitSentences,
    new SplitSentencesPipe(),
    [],
    [],
    [[['Hi there. How are you?'], ['Hi there.', 'How are you?']]]
  );
  verifyPipe(
    'splitParagraphs',
    splitParagraphs,
    new SplitParagraphsPipe(),
    [],
    [],
    [[['One\n\nTwo'], ['One', 'Two']]]
  );
  verifyPipe(
    'splitWords',
    splitWords,
    new SplitWordsPipe(),
    [],
    [],
    [
      [["It's fine, really."], ["It's", 'fine', 'really']],
      [['!'], []],
    ]
  );
  verifyPipe(
    'splitCharacters',
    splitCharacters,
    new SplitCharactersPipe(),
    [],
    [],
    [[['né👍🏽'], ['n', 'é', '👍🏽']]]
  );
  verifyPipe(
    'reverseWords',
    reverseWords,
    new ReverseWordsPipe(),
    '',
    [],
    [[['one two three'], 'three two one']]
  );
  verifyPipe(
    'replaceText',
    replaceText,
    new ReplaceTextPipe(),
    '',
    [1, 2],
    [
      [['a-b-c', '-', '/'], 'a/b/c'],
      [['abc', '', 'x'], 'abc'],
    ]
  );
  verifyPipe(
    'countOccurrences',
    countOccurrences,
    new CountOccurrencesPipe(),
    null,
    [1],
    [
      [['banana', 'an'], 2],
      [['banana', ''], 0],
    ]
  );
  verifyPipe(
    'lineCount',
    lineCount,
    new LineCountPipe(),
    null,
    [],
    [
      [['a\nb\nc'], 3],
      [[''], 0],
    ]
  );
  verifyPipe(
    'byteLength',
    byteLength,
    new ByteLengthPipe(),
    null,
    [],
    [[['é€'], 5]]
  );
  verifyPipe(
    'charactersRemaining',
    charactersRemaining,
    new CharactersRemainingPipe(),
    null,
    [1],
    [[['Hello', 280], 275]]
  );
  verifyPipe(
    'longestWord',
    longestWord,
    new LongestWordPipe(),
    '',
    [],
    [
      [['a quick brown fox'], 'quick'],
      [['!'], ''],
    ]
  );
  verifyPipe(
    'indentLines',
    indentLines,
    new IndentLinesPipe(),
    '',
    [1],
    [
      [['a\nb', 2], '  a\n  b'],
      [['a', -1], ''],
      [['a\n\nb'], '  a\n\n  b'],
    ]
  );
  verifyPipe(
    'dedentLines',
    dedentLines,
    new DedentLinesPipe(),
    '',
    [],
    [
      [['  a\n    b'], 'a\n  b'],
      [[''], ''],
    ]
  );
  verifyPipe(
    'numberLines',
    numberLines,
    new NumberLinesPipe(),
    '',
    [1, 2],
    [
      [['a\nb'], '1. a\n2. b'],
      [['a', 1, ') '], '1) a'],
    ]
  );
  verifyPipe(
    'removeBlankLines',
    removeBlankLines,
    new RemoveBlankLinesPipe(),
    '',
    [],
    [[['a\n\n \nb'], 'a\nb']]
  );
  verifyPipe(
    'uniqueLines',
    uniqueLines,
    new UniqueLinesPipe(),
    '',
    [],
    [[['a\nb\na'], 'a\nb']]
  );
  verifyPipe(
    'sortLines',
    sortLines,
    new SortLinesPipe(),
    '',
    [],
    [[['b10\nb2\na'], 'a\nb2\nb10']]
  );
  verifyPipe(
    'firstLines',
    firstLines,
    new FirstLinesPipe(),
    '',
    [1],
    [
      [['a\nb\nc', 2], 'a\nb'],
      [['a', -1], ''],
      [['a\nb'], 'a'],
    ]
  );
  verifyPipe(
    'joinLines',
    joinLines,
    new JoinLinesPipe(),
    '',
    [1],
    [
      [['a\n  b\n\nc'], 'a b c'],
      [['a\nb', ', '], 'a, b'],
    ]
  );
  verifyPipe(
    'pluralizeWord',
    pluralizeWord,
    new PluralizeWordPipe(),
    '',
    [],
    [
      [['city'], 'cities'],
      [['box'], 'boxes'],
      [['day'], 'days'],
    ]
  );
  verifyPipe(
    'possessive',
    possessive,
    new PossessivePipe(),
    '',
    [],
    [
      [['Ana'], 'Ana’s'],
      [['James'], 'James’'],
      [[''], ''],
    ]
  );
  verifyPipe(
    'withArticle',
    withArticle,
    new WithArticlePipe(),
    '',
    [],
    [
      [['apple'], 'an apple'],
      [['car'], 'a car'],
      [[''], ''],
    ]
  );
  verifyPipe(
    'acronym',
    acronym,
    new AcronymPipe(),
    '',
    [],
    [[['World Health Organization'], 'WHO']]
  );
  verifyPipe(
    'shiftLetters',
    shiftLetters,
    new ShiftLettersPipe(),
    '',
    [1],
    [
      [['Hello', 13], 'Uryyb'],
      [['abc', -1], 'zab'],
      [['a', 0.5], ''],
      [['ab'], 'no'],
    ]
  );
  verifyPipe(
    'toMorseCode',
    toMorseCode,
    new ToMorseCodePipe(),
    '',
    [],
    [[['SOS 1'], '... --- ... / .----']]
  );
  verifyPipe(
    'fromMorseCode',
    fromMorseCode,
    new FromMorseCodePipe(),
    '',
    [],
    [
      [['... --- ... / .----'], 'SOS 1'],
      [['......'], ''],
    ]
  );
  verifyPipe(
    'natoSpelling',
    natoSpelling,
    new NatoSpellingPipe(),
    '',
    [],
    [[['AB1'], 'Alfa Bravo 1']]
  );
  verifyPipe(
    'editDistanceTo',
    editDistanceTo,
    new EditDistanceToPipe(),
    null,
    [1],
    [
      [['kitten', 'sitting'], 3],
      [['abc', ''], 3],
      [['', 'ab'], 2],
    ]
  );
  verifyPipe(
    'similarityTo',
    similarityTo,
    new SimilarityToPipe(),
    null,
    [1],
    [
      [['night', 'nacht'], 60],
      [['', ''], 100],
    ]
  );
  verifyPipe(
    'containsText',
    containsText,
    new ContainsTextPipe(),
    false,
    [1],
    [
      [['Hello World', 'world'], true],
      [['Hello World', 'world', true], false],
    ]
  );
  verifyPipe(
    'isPalindrome',
    isPalindrome,
    new IsPalindromePipe(),
    false,
    [],
    [
      [['Never odd or even'], true],
      [['abc'], false],
      [['!'], false],
    ]
  );
  verifyPipe(
    'isBlank',
    isBlank,
    new IsBlankPipe(),
    false,
    [],
    [
      [['  '], true],
      [['a'], false],
    ]
  );
  verifyPipe(
    'smartPunctuation',
    smartPunctuation,
    new SmartPunctuationPipe(),
    '',
    [],
    [[['"It\'s" -- ok...'], '“It’s” – ok…']]
  );
  verifyPipe(
    'preventOrphan',
    preventOrphan,
    new PreventOrphanPipe(),
    '',
    [],
    [[['A nice short title'], 'A nice short\u00a0title']]
  );
  verifyPipe(
    'maskEmail',
    maskEmail,
    new MaskEmailPipe(),
    '',
    [],
    [
      [['jane.doe@example.com'], 'j•••@example.com'],
      [['jane'], ''],
    ]
  );
  verifyPipe(
    'maskCardNumber',
    maskCardNumber,
    new MaskCardNumberPipe(),
    '',
    [],
    [
      [['4242 4242 4242 4242'], '•••• •••• •••• 4242'],
      [['123'], ''],
    ]
  );
  verifyPipe(
    'fallbackText',
    fallbackText,
    new FallbackTextPipe(),
    undefined,
    [1],
    [
      [['', 'Not set'], 'Not set'],
      [['Ana', 'Not set'], 'Ana'],
      [[' '], '—'],
    ]
  );
  verifyPipe(
    'speakingSeconds',
    speakingSeconds,
    new SpeakingSecondsPipe(),
    null,
    [1],
    [
      [['one two three four five', 150], 2],
      [['one', 0], null],
      [['one two'], 1],
    ]
  );
  verifyPipe(
    'syllableCount',
    syllableCount,
    new SyllableCountPipe(),
    null,
    [],
    [
      [['A simple banana'], 6],
      [['make'], 1],
    ]
  );
  verifyPipe(
    'wordFrequency',
    wordFrequency,
    new WordFrequencyPipe(),
    [],
    [1],
    [
      [
        ['The cat and the hat'],
        [
          { word: 'the', count: 2 },
          { word: 'cat', count: 1 },
          { word: 'and', count: 1 },
          { word: 'hat', count: 1 },
        ],
      ],
      [['a b', 1], [{ word: 'a', count: 1 }]],
      [['a', -1], []],
    ]
  );
});
