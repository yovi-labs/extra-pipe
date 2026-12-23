// Generated from web.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  base64Encode,
  base64Decode,
  base64UrlEncode,
  hexEncode,
  hexDecode,
  binaryEncode,
  urlEncode,
  urlDecode,
  escapeHtml,
  unescapeHtml,
  codePoints,
  prettyJson,
  parseCsvRow,
  csvRow,
  crc32,
  textHash,
  urlHost,
  urlPath,
  urlProtocol,
  urlOrigin,
  urlFragment,
  queryParameter,
  withQueryParameter,
  withoutQuery,
  withoutTracking,
  displayUrl,
  emailDomain,
  fileNameOf,
  fileExtension,
  fileBaseName,
  folderOf,
  fileKind,
  httpStatusText,
  httpStatusKind,
  youtubeId,
  telephoneLink,
  ipv4ToNumber,
  numberToIpv4,
  subnetHosts,
  compareVersion,
  stripMarkdown,
  stripAnsi,
  jwtClaims,
} from './web.functions';
import {
  Base64EncodePipe,
  Base64DecodePipe,
  Base64UrlEncodePipe,
  HexEncodePipe,
  HexDecodePipe,
  BinaryEncodePipe,
  UrlEncodePipe,
  UrlDecodePipe,
  EscapeHtmlPipe,
  UnescapeHtmlPipe,
  CodePointsPipe,
  PrettyJsonPipe,
  ParseCsvRowPipe,
  CsvRowPipe,
  Crc32Pipe,
  TextHashPipe,
  UrlHostPipe,
  UrlPathPipe,
  UrlProtocolPipe,
  UrlOriginPipe,
  UrlFragmentPipe,
  QueryParameterPipe,
  WithQueryParameterPipe,
  WithoutQueryPipe,
  WithoutTrackingPipe,
  DisplayUrlPipe,
  EmailDomainPipe,
  FileNameOfPipe,
  FileExtensionPipe,
  FileBaseNamePipe,
  FolderOfPipe,
  FileKindPipe,
  HttpStatusTextPipe,
  HttpStatusKindPipe,
  YoutubeIdPipe,
  TelephoneLinkPipe,
  Ipv4ToNumberPipe,
  NumberToIpv4Pipe,
  SubnetHostsPipe,
  CompareVersionPipe,
  StripMarkdownPipe,
  StripAnsiPipe,
  JwtClaimsPipe,
} from './web.pipes';

describe('web pipes', () => {
  verifyPipe(
    'base64Encode',
    base64Encode,
    new Base64EncodePipe(),
    '',
    [],
    [[['Café'], 'Q2Fmw6k=']]
  );
  verifyPipe(
    'base64Decode',
    base64Decode,
    new Base64DecodePipe(),
    '',
    [],
    [
      [['Q2Fmw6k='], 'Café'],
      [['*'], ''],
      [['_w'], ''],
    ]
  );
  verifyPipe(
    'base64UrlEncode',
    base64UrlEncode,
    new Base64UrlEncodePipe(),
    '',
    [],
    [[['a?>'], 'YT8-']]
  );
  verifyPipe(
    'hexEncode',
    hexEncode,
    new HexEncodePipe(),
    '',
    [],
    [[['Hi'], '4869']]
  );
  verifyPipe(
    'hexDecode',
    hexDecode,
    new HexDecodePipe(),
    '',
    [],
    [
      [['4869'], 'Hi'],
      [['486'], ''],
    ]
  );
  verifyPipe(
    'binaryEncode',
    binaryEncode,
    new BinaryEncodePipe(),
    '',
    [],
    [[['Hi'], '01001000 01101001']]
  );
  verifyPipe(
    'urlEncode',
    urlEncode,
    new UrlEncodePipe(),
    '',
    [],
    [[['a b&c'], 'a%20b%26c']]
  );
  verifyPipe(
    'urlDecode',
    urlDecode,
    new UrlDecodePipe(),
    '',
    [],
    [
      [['a%20b%26c'], 'a b&c'],
      [['%'], ''],
    ]
  );
  verifyPipe(
    'escapeHtml',
    escapeHtml,
    new EscapeHtmlPipe(),
    '',
    [],
    [
      [
        ['<b>"A" & \'B\'</b>'],
        '&lt;b&gt;&quot;A&quot; &amp; &#39;B&#39;&lt;/b&gt;',
      ],
    ]
  );
  verifyPipe(
    'unescapeHtml',
    unescapeHtml,
    new UnescapeHtmlPipe(),
    '',
    [],
    [[['&lt;b&gt; &amp;amp;'], '<b> &amp;']]
  );
  verifyPipe(
    'codePoints',
    codePoints,
    new CodePointsPipe(),
    [],
    [],
    [[['A€'], ['U+0041', 'U+20AC']]]
  );
  verifyPipe(
    'prettyJson',
    prettyJson,
    new PrettyJsonPipe(),
    '',
    [1],
    [
      [['{"a":1}'], '{\n  "a": 1\n}'],
      [['{'], ''],
      [['1', 11], ''],
    ]
  );
  verifyPipe(
    'parseCsvRow',
    parseCsvRow,
    new ParseCsvRowPipe(),
    [],
    [1],
    [
      [['a,"b, ""c""",d'], ['a', 'b, "c"', 'd']],
      [
        ['a;b', ';'],
        ['a', 'b'],
      ],
      [['a', ';;'], []],
    ]
  );
  verifyPipe(
    'csvRow',
    csvRow,
    new CsvRowPipe(),
    '',
    [1],
    [
      [[['a', 'b, c', 3]], 'a,"b, c",3'],
      [[['=1+1', null]], "'=1+1,"],
    ]
  );
  verifyPipe(
    'crc32',
    crc32,
    new Crc32Pipe(),
    '',
    [],
    [[['123456789'], 'cbf43926']]
  );
  verifyPipe(
    'textHash',
    textHash,
    new TextHashPipe(),
    null,
    [],
    [[['hello'], 1335831723]]
  );
  verifyPipe(
    'urlHost',
    urlHost,
    new UrlHostPipe(),
    '',
    [],
    [
      [['https://www.example.com:8080/a'], 'www.example.com'],
      [['example'], ''],
    ]
  );
  verifyPipe(
    'urlPath',
    urlPath,
    new UrlPathPipe(),
    '',
    [],
    [[['https://example.com/docs/intro?x=1'], '/docs/intro']]
  );
  verifyPipe(
    'urlProtocol',
    urlProtocol,
    new UrlProtocolPipe(),
    '',
    [],
    [[['https://example.com'], 'https']]
  );
  verifyPipe(
    'urlOrigin',
    urlOrigin,
    new UrlOriginPipe(),
    '',
    [],
    [
      [['https://example.com:8080/a?b'], 'https://example.com:8080'],
      [['mailto:a@b.co'], ''],
    ]
  );
  verifyPipe(
    'urlFragment',
    urlFragment,
    new UrlFragmentPipe(),
    '',
    [],
    [[['https://example.com/#top'], 'top']]
  );
  verifyPipe(
    'queryParameter',
    queryParameter,
    new QueryParameterPipe(),
    '',
    [1],
    [
      [['https://example.com/?q=a+b', 'q'], 'a b'],
      [['https://example.com/', 'q'], ''],
    ]
  );
  verifyPipe(
    'withQueryParameter',
    withQueryParameter,
    new WithQueryParameterPipe(),
    '',
    [1, 2],
    [
      [
        ['https://example.com/?a=1', 'page', '2'],
        'https://example.com/?a=1&page=2',
      ],
    ]
  );
  verifyPipe(
    'withoutQuery',
    withoutQuery,
    new WithoutQueryPipe(),
    '',
    [],
    [[['https://example.com/a?b=1#c'], 'https://example.com/a']]
  );
  verifyPipe(
    'withoutTracking',
    withoutTracking,
    new WithoutTrackingPipe(),
    '',
    [],
    [
      [
        ['https://example.com/?id=1&utm_source=x&fbclid=y'],
        'https://example.com/?id=1',
      ],
    ]
  );
  verifyPipe(
    'displayUrl',
    displayUrl,
    new DisplayUrlPipe(),
    '',
    [],
    [[['https://www.example.com/docs/'], 'example.com/docs']]
  );
  verifyPipe(
    'emailDomain',
    emailDomain,
    new EmailDomainPipe(),
    '',
    [],
    [
      [['ana@example.com'], 'example.com'],
      [['ana'], ''],
    ]
  );
  verifyPipe(
    'fileNameOf',
    fileNameOf,
    new FileNameOfPipe(),
    '',
    [],
    [
      [['/docs/report.final.pdf'], 'report.final.pdf'],
      [['C:\\a\\b.txt'], 'b.txt'],
    ]
  );
  verifyPipe(
    'fileExtension',
    fileExtension,
    new FileExtensionPipe(),
    '',
    [],
    [
      [['photo.JPG'], 'jpg'],
      [['.env'], ''],
    ]
  );
  verifyPipe(
    'fileBaseName',
    fileBaseName,
    new FileBaseNamePipe(),
    '',
    [],
    [
      [['/docs/report.final.pdf'], 'report.final'],
      [['.env'], '.env'],
    ]
  );
  verifyPipe(
    'folderOf',
    folderOf,
    new FolderOfPipe(),
    '',
    [],
    [
      [['/docs/a/report.pdf'], '/docs/a'],
      [['report.pdf'], ''],
    ]
  );
  verifyPipe(
    'fileKind',
    fileKind,
    new FileKindPipe(),
    '',
    [],
    [
      [['holiday.jpeg'], 'image'],
      [['data.xyz'], 'other'],
      [[''], ''],
    ]
  );
  verifyPipe(
    'httpStatusText',
    httpStatusText,
    new HttpStatusTextPipe(),
    '',
    [],
    [
      [[404], 'Not Found'],
      [[299], ''],
    ]
  );
  verifyPipe(
    'httpStatusKind',
    httpStatusKind,
    new HttpStatusKindPipe(),
    '',
    [],
    [
      [[503], 'server error'],
      [[204], 'success'],
      [[99], ''],
    ]
  );
  verifyPipe(
    'youtubeId',
    youtubeId,
    new YoutubeIdPipe(),
    '',
    [],
    [
      [['https://youtu.be/dQw4w9WgXcQ?t=3'], 'dQw4w9WgXcQ'],
      [['https://www.youtube.com/watch?v=dQw4w9WgXcQ'], 'dQw4w9WgXcQ'],
      [['https://example.com/watch?v=dQw4w9WgXcQ'], ''],
    ]
  );
  verifyPipe(
    'telephoneLink',
    telephoneLink,
    new TelephoneLinkPipe(),
    '',
    [],
    [
      [['+1 (555) 010-9999'], 'tel:+15550109999'],
      [['none'], ''],
    ]
  );
  verifyPipe(
    'ipv4ToNumber',
    ipv4ToNumber,
    new Ipv4ToNumberPipe(),
    null,
    [],
    [
      [['192.168.0.1'], 3232235521],
      [['1.2.3.256'], null],
    ]
  );
  verifyPipe(
    'numberToIpv4',
    numberToIpv4,
    new NumberToIpv4Pipe(),
    '',
    [],
    [
      [[3232235521], '192.168.0.1'],
      [[-1], ''],
    ]
  );
  verifyPipe(
    'subnetHosts',
    subnetHosts,
    new SubnetHostsPipe(),
    null,
    [],
    [
      [[24], 254],
      [[32], 1],
      [[33], null],
    ]
  );
  verifyPipe(
    'compareVersion',
    compareVersion,
    new CompareVersionPipe(),
    null,
    [1],
    [
      [['1.10.0', '1.9.2'], 1],
      [['2.0', '2.0.0'], 0],
      [['1.0.0-beta', '1.0.0'], -1],
      [['x', '1'], null],
    ]
  );
  verifyPipe(
    'stripMarkdown',
    stripMarkdown,
    new StripMarkdownPipe(),
    '',
    [],
    [[['# Hi **you**, see [docs](https://a.dev)'], 'Hi you, see docs']]
  );
  verifyPipe(
    'stripAnsi',
    stripAnsi,
    new StripAnsiPipe(),
    '',
    [],
    [[['\u001b[31mError\u001b[0m'], 'Error']]
  );
  verifyPipe(
    'jwtClaims',
    jwtClaims,
    new JwtClaimsPipe(),
    null,
    [],
    [
      [['eyJhbGciOiJub25lIn0.eyJzdWIiOiI0MiJ9.'], { sub: '42' }],
      [['a.b.c'], null],
    ]
  );
});
