import {
  isText,
  listText,
  mapInteger,
  mapText,
  MaybeNumber,
  MaybeText,
  measureText,
} from '../../internal/transform';
import { integer, plainRecord } from '../../internal/validation';

const encode = (value: string): number[] =>
  Array.from(new TextEncoder().encode(value));
function decode(bytes: readonly number[]): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(
      new Uint8Array(bytes)
    );
  } catch {
    return '';
  }
}
const toBinary = (bytes: readonly number[]): string =>
  bytes.map(byte => String.fromCharCode(byte)).join('');
function fromBase64(value: string): string {
  const source = value
    .trim()
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .replace(/=+$/, '');
  if (!/^[A-Za-z0-9+/]*$/.test(source) || source.length % 4 === 1) return '';
  return decode(Array.from(atob(source), c => c.charCodeAt(0)));
}
/** Absolute URL, or null. A missing protocol is never guessed. */
function parseUrl(value: string): URL | null {
  try {
    return new URL(value.trim());
  } catch {
    return null;
  }
}
function mapUrl(value: unknown, read: (url: URL) => string): string {
  return mapText(value, v => {
    const url = parseUrl(v);
    return url ? read(url) : '';
  });
}
const lastSegment = (value: string): string =>
  value.split(/[?#]/)[0].split(/[\\/]/).pop() ?? '';

/** Encode text as Base64 (UTF-8). @example base64Encode("Café") // "Q2Fmw6k=" */
export function base64Encode(value: MaybeText): string {
  return mapText(value, v => btoa(toBinary(encode(v))));
}
/** Decode Base64 or Base64URL to UTF-8 text. @example base64Decode("Q2Fmw6k=") // "Café" @example base64Decode("*") // "" @example base64Decode("_w") // "" */
export function base64Decode(value: MaybeText): string {
  return mapText(value, fromBase64);
}
/** Encode text as URL-safe Base64 without padding. @example base64UrlEncode("a?>") // "YT8-" */
export function base64UrlEncode(value: MaybeText): string {
  return mapText(value, v =>
    btoa(toBinary(encode(v)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')
  );
}
/** UTF-8 bytes of text as hexadecimal. @example hexEncode("Hi") // "4869" */
export function hexEncode(value: MaybeText): string {
  return mapText(value, v =>
    encode(v)
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('')
  );
}
/** UTF-8 text from hexadecimal bytes. @example hexDecode("4869") // "Hi" @example hexDecode("486") // "" */
export function hexDecode(value: MaybeText): string {
  return mapText(value, v =>
    /^(?:[0-9a-f]{2})*$/i.test(v)
      ? decode((v.match(/../g) ?? []).map(pair => parseInt(pair, 16)))
      : ''
  );
}
/** UTF-8 bytes of text as binary groups. @example binaryEncode("Hi") // "01001000 01101001" */
export function binaryEncode(value: MaybeText): string {
  return mapText(value, v =>
    encode(v)
      .map(byte => byte.toString(2).padStart(8, '0'))
      .join(' ')
  );
}
/** Percent-encode text for one URL component. @example urlEncode("a b&c") // "a%20b%26c" */
export function urlEncode(value: MaybeText): string {
  return mapText(value, v =>
    encodeURIComponent(
      v.replace(
        /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,
        '\uFFFD'
      )
    )
  );
}
/** Decode percent-encoded text. @example urlDecode("a%20b%26c") // "a b&c" @example urlDecode("%") // "" */
export function urlDecode(value: MaybeText): string {
  return mapText(value, v => {
    try {
      return decodeURIComponent(v);
    } catch {
      return '';
    }
  });
}
/** Escape HTML special characters so markup shows as plain text. @example escapeHtml("<b>\"A\" & 'B'</b>") // "&lt;b&gt;&quot;A&quot; &amp; &#39;B&#39;&lt;/b&gt;" */
export function escapeHtml(value: MaybeText): string {
  return mapText(value, v =>
    v.replace(
      /[&<>"']/g,
      c => `&${{ '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot' }[c] ?? '#39'};`
    )
  );
}
/** Turn the five basic HTML entities back into characters; output is text, not safe HTML. @example unescapeHtml("&lt;b&gt; &amp;amp;") // "<b> &amp;" */
export function unescapeHtml(value: MaybeText): string {
  return mapText(value, v =>
    v.replace(
      /&(amp|lt|gt|quot|#39);/g,
      (_, name: string) =>
        ({ amp: '&', lt: '<', gt: '>', quot: '"' })[name] ?? "'"
    )
  );
}
/** Unicode code points of text. @example codePoints("A€") // ["U+0041", "U+20AC"] */
export function codePoints(value: MaybeText): string[] {
  return listText(value, v =>
    Array.from(
      v,
      c =>
        'U+' +
        (c.codePointAt(0) as number).toString(16).toUpperCase().padStart(4, '0')
    )
  );
}
/** Indent JSON text for reading. @example prettyJson("{\"a\":1}") // "{\n  \"a\": 1\n}" @example prettyJson("{") // "" @example prettyJson("1", 11) // "" */
export function prettyJson(value: MaybeText, indent = 2): string {
  if (!integer(indent, 0, 10)) return '';
  return mapText(value, v => {
    try {
      return JSON.stringify(JSON.parse(v), null, indent);
    } catch {
      return '';
    }
  });
}
/** Split one CSV row, honouring quoted fields. @example parseCsvRow("a,\"b, \"\"c\"\"\",d") // ["a", "b, \"c\"", "d"] @example parseCsvRow("a;b", ";") // ["a", "b"] @example parseCsvRow("a", ";;") // [] */
export function parseCsvRow(value: MaybeText, separator = ','): string[] {
  if (!isText(separator)) return [];
  if (separator.length !== 1) return [];
  return listText(value, v => {
    const fields = [''];
    let quoted = false;
    for (let i = 0; i < v.length; i++) {
      const c = v[i];
      if (c === '"') {
        if (quoted && v[i + 1] === '"') {
          fields[fields.length - 1] += '"';
          i++;
        } else quoted = !quoted;
      } else if (c === separator && !quoted) fields.push('');
      else fields[fields.length - 1] += c;
    }
    return fields;
  });
}
/** Join values into one CSV row, quoting where needed and defusing spreadsheet formulas. @example csvRow(["a", "b, c", 3]) // "a,\"b, c\",3" @example csvRow(["=1+1", null]) // "'=1+1," */
export function csvRow(
  value: readonly unknown[] | null | undefined,
  separator = ','
): string {
  if (!isText(separator)) return '';
  if (!Array.isArray(value) || separator.length !== 1) return '';
  return value
    .map((item: unknown) => {
      const text = item === null || item === undefined ? '' : String(item),
        safe =
          typeof item === 'string' && /^[=+\-@\t\r]/.test(text)
            ? "'" + text
            : text;
      return safe.includes(separator) || /["\r\n]/.test(safe)
        ? `"${safe.replace(/"/g, '""')}"`
        : safe;
    })
    .join(separator);
}
/** CRC-32 checksum of text as hexadecimal; not a secure hash. @example crc32("123456789") // "cbf43926" */
export function crc32(value: MaybeText): string {
  return mapText(value, v => {
    let crc = -1;
    for (const byte of encode(v)) {
      crc ^= byte;
      for (let i = 0; i < 8; i++)
        crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    return ((crc ^ -1) >>> 0).toString(16).padStart(8, '0');
  });
}
/** Stable 32-bit number for text, useful for picking colors; not a secure hash. @example textHash("hello") // 1335831723 */
export function textHash(value: MaybeText): number | null {
  return measureText(
    value,
    v =>
      encode(v).reduce(
        (hash, byte) => Math.imul(hash ^ byte, 16777619),
        -2128831035
      ) >>> 0
  );
}
/** Host name of a URL. @example urlHost("https://www.example.com:8080/a") // "www.example.com" @example urlHost("example") // "" */
export function urlHost(value: MaybeText): string {
  return mapUrl(value, url => url.hostname);
}
/** Path of a URL. @example urlPath("https://example.com/docs/intro?x=1") // "/docs/intro" */
export function urlPath(value: MaybeText): string {
  return mapUrl(value, url => url.pathname);
}
/** Protocol of a URL without the colon. @example urlProtocol("https://example.com") // "https" */
export function urlProtocol(value: MaybeText): string {
  return mapUrl(value, url => url.protocol.slice(0, -1));
}
/** Protocol, host and port of a URL. @example urlOrigin("https://example.com:8080/a?b") // "https://example.com:8080" @example urlOrigin("mailto:a@b.co") // "" */
export function urlOrigin(value: MaybeText): string {
  return mapUrl(value, url => (url.origin === 'null' ? '' : url.origin));
}
/** Fragment of a URL without the # sign. @example urlFragment("https://example.com/#top") // "top" */
export function urlFragment(value: MaybeText): string {
  return mapUrl(value, url => url.hash.slice(1));
}
/** One decoded query parameter of a URL. @example queryParameter("https://example.com/?q=a+b", "q") // "a b" @example queryParameter("https://example.com/", "q") // "" */
export function queryParameter(value: MaybeText, name: string): string {
  if (!isText(name)) return '';
  return mapUrl(value, url => url.searchParams.get(name) ?? '');
}
/** Set one query parameter of a URL. @example withQueryParameter("https://example.com/?a=1", "page", "2") // "https://example.com/?a=1&page=2" */
export function withQueryParameter(
  value: MaybeText,
  name: string,
  content: string
): string {
  if (!isText(name) || !isText(content)) return '';
  return mapUrl(value, url => {
    url.searchParams.set(name, content);
    return url.href;
  });
}
/** Remove the query and fragment of a URL. @example withoutQuery("https://example.com/a?b=1#c") // "https://example.com/a" */
export function withoutQuery(value: MaybeText): string {
  return mapUrl(value, url => {
    url.search = '';
    url.hash = '';
    return url.href;
  });
}
/** Remove common tracking parameters from a URL. @example withoutTracking("https://example.com/?id=1&utm_source=x&fbclid=y") // "https://example.com/?id=1" */
export function withoutTracking(value: MaybeText): string {
  return mapUrl(value, url => {
    const names: string[] = [];
    url.searchParams.forEach((_, name) => names.push(name));
    for (const name of names)
      if (
        /^(?:utm_.+|fbclid|gclid|dclid|msclkid|igshid|mc_[ce]id|yclid)$/i.test(
          name
        )
      )
        url.searchParams.delete(name);
    return url.href;
  });
}
/** Short readable link without protocol, www or trailing slash. @example displayUrl("https://www.example.com/docs/") // "example.com/docs" */
export function displayUrl(value: MaybeText): string {
  return mapUrl(value, url =>
    (url.host.replace(/^www\./, '') + url.pathname + url.search).replace(
      /\/$/,
      ''
    )
  );
}
/** Domain part of an email address. @example emailDomain("ana@example.com") // "example.com" @example emailDomain("ana") // "" */
export function emailDomain(value: MaybeText): string {
  return mapText(value, v =>
    v.lastIndexOf('@') > 0 ? v.slice(v.lastIndexOf('@') + 1).toLowerCase() : ''
  );
}
/** File name from a path or URL. @example fileNameOf("/docs/report.final.pdf") // "report.final.pdf" @example fileNameOf("C:\\a\\b.txt") // "b.txt" */
export function fileNameOf(value: MaybeText): string {
  return mapText(value, lastSegment);
}
/** Lowercase file extension without the dot. @example fileExtension("photo.JPG") // "jpg" @example fileExtension(".env") // "" */
export function fileExtension(value: MaybeText): string {
  return mapText(
    value,
    v => /[^.]\.([^.]+)$/.exec(lastSegment(v))?.[1].toLowerCase() ?? ''
  );
}
/** File name without folder and extension. @example fileBaseName("/docs/report.final.pdf") // "report.final" @example fileBaseName(".env") // ".env" */
export function fileBaseName(value: MaybeText): string {
  return mapText(value, v => lastSegment(v).replace(/(?<=[^.])\.[^.]+$/, ''));
}
/** Folder part of a path. @example folderOf("/docs/a/report.pdf") // "/docs/a" @example folderOf("report.pdf") // "" */
export function folderOf(value: MaybeText): string {
  return mapText(value, v =>
    v.slice(
      0,
      Math.max(0, v.length - (v.split(/[\\/]/).pop() as string).length - 1)
    )
  );
}
const KINDS: Readonly<Record<string, string>> = {
  image: 'jpg jpeg png gif webp avif svg bmp ico tif tiff heic',
  video: 'mp4 mov webm mkv avi m4v',
  audio: 'mp3 wav ogg flac m4a aac',
  document: 'pdf doc docx odt rtf txt md',
  spreadsheet: 'xls xlsx ods csv tsv',
  presentation: 'ppt pptx odp key',
  archive: 'zip rar 7z tar gz tgz bz2',
  code: 'js ts jsx tsx json html css scss py java cs go rs php rb sh sql xml yml yaml',
};
/** Kind of file judged by its extension. @example fileKind("holiday.jpeg") // "image" @example fileKind("data.xyz") // "other" @example fileKind("") // "" */
export function fileKind(value: MaybeText): string {
  return mapText(value, v => {
    const extension = fileExtension(v);
    return v
      ? (Object.keys(KINDS).find(kind =>
          KINDS[kind].split(' ').includes(extension)
        ) ?? 'other')
      : '';
  });
}
const STATUS: Readonly<Record<number, string>> = {
  100: 'Continue',
  101: 'Switching Protocols',
  200: 'OK',
  201: 'Created',
  202: 'Accepted',
  204: 'No Content',
  206: 'Partial Content',
  301: 'Moved Permanently',
  302: 'Found',
  303: 'See Other',
  304: 'Not Modified',
  307: 'Temporary Redirect',
  308: 'Permanent Redirect',
  400: 'Bad Request',
  401: 'Unauthorized',
  402: 'Payment Required',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  406: 'Not Acceptable',
  408: 'Request Timeout',
  409: 'Conflict',
  410: 'Gone',
  413: 'Content Too Large',
  415: 'Unsupported Media Type',
  418: "I'm a teapot",
  422: 'Unprocessable Content',
  425: 'Too Early',
  429: 'Too Many Requests',
  451: 'Unavailable For Legal Reasons',
  500: 'Internal Server Error',
  501: 'Not Implemented',
  502: 'Bad Gateway',
  503: 'Service Unavailable',
  504: 'Gateway Timeout',
};
/** Standard name of an HTTP status code. @example httpStatusText(404) // "Not Found" @example httpStatusText(299) // "" */
export function httpStatusText(value: MaybeNumber): string {
  return integer(value) ? (STATUS[value] ?? '') : '';
}
/** Group an HTTP status code belongs to. @example httpStatusKind(503) // "server error" @example httpStatusKind(204) // "success" @example httpStatusKind(99) // "" */
export function httpStatusKind(value: MaybeNumber): string {
  return integer(value, 100, 599)
    ? [
        'informational',
        'success',
        'redirection',
        'client error',
        'server error',
      ][Math.floor(value / 100) - 1]
    : '';
}
/** Video id from a YouTube link. @example youtubeId("https://youtu.be/dQw4w9WgXcQ?t=3") // "dQw4w9WgXcQ" @example youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ") // "dQw4w9WgXcQ" @example youtubeId("https://example.com/watch?v=dQw4w9WgXcQ") // "" */
export function youtubeId(value: MaybeText): string {
  return mapUrl(value, url => {
    const host = url.hostname.replace(/^(?:www|m|music)\./, '');
    const id =
      host === 'youtu.be'
        ? url.pathname.slice(1)
        : host === 'youtube.com' || host === 'youtube-nocookie.com'
          ? (url.searchParams.get('v') ??
            /^\/(?:embed|shorts|live)\/([^/]+)/.exec(url.pathname)?.[1] ??
            '')
          : '';
    return /^[\w-]{11}$/.test(id) ? id : '';
  });
}
/** Phone link target from a written phone number. @example telephoneLink("+1 (555) 010-9999") // "tel:+15550109999" @example telephoneLink("none") // "" */
export function telephoneLink(value: MaybeText): string {
  return mapText(value, v => {
    const digits = v.replace(/\D/g, '');
    return digits
      ? 'tel:' + (v.trim().startsWith('+') ? '+' : '') + digits
      : '';
  });
}
/** IPv4 address as a 32-bit number. @example ipv4ToNumber("192.168.0.1") // 3232235521 @example ipv4ToNumber("1.2.3.256") // null */
export function ipv4ToNumber(value: MaybeText): number | null {
  return measureText(value, v => {
    const bytes = v.split('.');
    return bytes.length === 4 &&
      bytes.every(
        byte => /^(?:0|[1-9]\d{0,2})$/.test(byte) && Number(byte) < 256
      )
      ? bytes.reduce((total, byte) => total * 256 + Number(byte), 0)
      : null;
  });
}
/** IPv4 address from a 32-bit number. @example numberToIpv4(3232235521) // "192.168.0.1" @example numberToIpv4(-1) // "" */
export function numberToIpv4(value: MaybeNumber): string {
  return integer(value, 0, 4294967295)
    ? [24, 16, 8, 0].map(shift => (value >>> shift) & 255).join('.')
    : '';
}
/** Usable host addresses in an IPv4 network prefix. @example subnetHosts(24) // 254 @example subnetHosts(32) // 1 @example subnetHosts(33) // null */
export function subnetHosts(value: MaybeNumber): number | null {
  return mapInteger(
    value,
    v => (v >= 31 ? 2 ** (32 - v) : 2 ** (32 - v) - 2),
    0,
    32
  );
}
/** Compare two dotted versions: -1, 0 or 1. @example compareVersion("1.10.0", "1.9.2") // 1 @example compareVersion("2.0", "2.0.0") // 0 @example compareVersion("1.0.0-beta", "1.0.0") // -1 @example compareVersion("x", "1") // null */
export function compareVersion(value: MaybeText, other: string): number | null {
  const pattern = /^v?(\d+(?:\.\d+){0,3})(?:-([0-9A-Za-z.-]+))?(?:\+.*)?$/;
  const a = isText(value) ? pattern.exec(value) : null,
    b = isText(other) ? pattern.exec(other) : null;
  if (!a || !b) return null;
  const left = a[1].split('.').map(Number),
    right = b[1].split('.').map(Number);
  for (let i = 0; i < 4; i++) {
    const gap = (left[i] ?? 0) - (right[i] ?? 0);
    if (gap) return Math.sign(gap);
  }
  if (a[2] === b[2]) return 0;
  if (!a[2] || !b[2]) return a[2] ? -1 : 1;
  return new Intl.Collator('en', { numeric: true }).compare(a[2], b[2]) < 0
    ? -1
    : 1;
}
/** Plain text preview of simple Markdown. @example stripMarkdown("# Hi **you**, see [docs](https://a.dev)") // "Hi you, see docs" */
export function stripMarkdown(value: MaybeText): string {
  return mapText(value, v =>
    v
      .replace(/^```[^\n]*\n?/gm, '')
      .replace(/!?\[([^\]\n]{0,500})\]\([^)\n]{0,2000}\)/g, '$1')
      .replace(/^ {0,3}(?:#{1,6} |> ?|[-*+] |\d+\. )/gm, '')
      .replace(
        /\*\*([^*\n]+)\*\*|__([^_\n]+)__|\*([^*\n]+)\*|~~([^~\n]+)~~|`([^`\n]+)`/g,
        (_, ...groups: (string | undefined)[]) =>
          groups.slice(0, 5).find(Boolean) ?? ''
      )
      .trim()
  );
}
/** Remove terminal color codes from log output. @example stripAnsi("\u001b[31mError\u001b[0m") // "Error" */
export function stripAnsi(value: MaybeText): string {
  return mapText(value, v =>
    v
      .split('\u001b[')
      .map((part, i) => (i ? part.replace(/^[0-9;?]*[A-Za-z]/, '') : part))
      .join('')
  );
}
/** Read the claims of a JSON Web Token without checking its signature; never use it to grant access. @example jwtClaims("eyJhbGciOiJub25lIn0.eyJzdWIiOiI0MiJ9.") // { sub: "42" } @example jwtClaims("a.b.c") // null */
export function jwtClaims(value: MaybeText): Record<string, unknown> | null {
  const segments = isText(value) ? value.split('.') : [];
  if (segments.length !== 3) return null;
  try {
    const claims: unknown = JSON.parse(fromBase64(segments[1]));
    return plainRecord(claims) ? claims : null;
  } catch {
    return null;
  }
}
