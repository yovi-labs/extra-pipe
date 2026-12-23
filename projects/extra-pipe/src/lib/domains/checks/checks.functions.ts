import { mapText, MaybeText, testText } from '../../internal/transform';

const compact = (value: string): string => value.replace(/[\s-]/g, '');
function luhn(value: string): boolean {
  if (!/^\d+$/.test(value) || /^0+$/.test(value)) return false;
  return (
    [...value].reverse().reduce((total, digit, i) => {
      const doubled = Number(digit) * (i % 2 ? 2 : 1);
      return total + (doubled > 9 ? doubled - 9 : doubled);
    }, 0) %
      10 ===
    0
  );
}
/** GS1 check digit shared by EAN, UPC and ISBN-13. */
function gs1(value: string, length: number): boolean {
  return (
    value.length === length &&
    /^\d+$/.test(value) &&
    [...value]
      .reverse()
      .reduce((total, digit, i) => total + Number(digit) * (i % 2 ? 3 : 1), 0) %
      10 ===
      0
  );
}
/** Remainder by 97 of a long alphanumeric code, letters counting from A = 10. */
const mod97 = (value: string): number =>
  [...value].reduce((rest, c) => {
    const digit = parseInt(c, 36);
    return (rest * (digit > 9 ? 100 : 10) + digit) % 97;
  }, 0);
const ipv4 = (value: string): boolean =>
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?!$)|$)){4}$/.test(value);
function ipv6(value: string): boolean {
  if (!/^[0-9a-f:.]{2,45}$/i.test(value) || value.includes(':::')) return false;
  const halves = value.split('::');
  if (halves.length > 2) return false;
  const groups = halves.flatMap(half => (half ? half.split(':') : []));
  const embedded = groups.length > 0 && groups[groups.length - 1].includes('.');
  if (embedded && !ipv4(groups.pop() as string)) return false;
  const count = groups.length + (embedded ? 2 : 0);
  return (
    groups.every(group => /^[0-9a-f]{1,4}$/i.test(group)) &&
    (halves.length === 2 ? count < 8 : count === 8)
  );
}
function hostname(value: string): boolean {
  return (
    value.length <= 253 &&
    value
      .split('.')
      .every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
  );
}
function webUrl(value: string, protocols: readonly string[]): boolean {
  try {
    return !/\s/.test(value) && protocols.includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
function calendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d\d)-(\d\d)$/.exec(value);
  if (!match) return false;
  const date = new Date(value + 'T00:00:00Z');
  return (
    !Number.isNaN(date.getTime()) && date.getUTCDate() === Number(match[3])
  );
}
function intl(create: () => unknown): boolean {
  try {
    create();
    return true;
  } catch {
    return false;
  }
}

/** Whether text looks like an email address. @example isEmail("ana@example.com") // true @example isEmail("ana@example") // false */
export function isEmail(value: MaybeText): boolean {
  return testText(value, v => {
    const at = v.lastIndexOf('@'),
      name = v.slice(0, at),
      domain = v.slice(at + 1);
    return (
      at > 0 &&
      at <= 64 &&
      /^[\w!#$%&'*+/=?^`{|}~-]+(?:\.[\w!#$%&'*+/=?^`{|}~-]+)*$/.test(name) &&
      domain.includes('.') &&
      hostname(domain)
    );
  });
}
/** Whether text is an absolute http or https URL. @example isWebUrl("https://example.com/a") // true @example isWebUrl("javascript:alert(1)") // false @example isWebUrl("example") // false */
export function isWebUrl(value: MaybeText): boolean {
  return testText(value, v => webUrl(v, ['http:', 'https:']));
}
/** Whether text is an absolute https URL. @example isSecureUrl("https://example.com") // true @example isSecureUrl("http://example.com") // false */
export function isSecureUrl(value: MaybeText): boolean {
  return testText(value, v => webUrl(v, ['https:']));
}
/** Whether text is a valid host name. @example isHostname("api.example.com") // true @example isHostname("-bad.com") // false */
export function isHostname(value: MaybeText): boolean {
  return testText(value, hostname);
}
/** Whether text is an IPv4 address. @example isIpv4("192.168.0.1") // true @example isIpv4("256.1.1.1") // false */
export function isIpv4(value: MaybeText): boolean {
  return testText(value, ipv4);
}
/** Whether text is an IPv6 address. @example isIpv6("2001:db8::1") // true @example isIpv6("::ffff:10.0.0.1") // true @example isIpv6("1:2:3") // false @example isIpv6("1::2::3") // false @example isIpv6("::1.2.3.999") // false @example isIpv6("xyz") // false */
export function isIpv6(value: MaybeText): boolean {
  return testText(value, ipv6);
}
/** Whether an IPv4 address belongs to a private network range. @example isPrivateIpv4("172.20.1.5") // true @example isPrivateIpv4("8.8.8.8") // false */
export function isPrivateIpv4(value: MaybeText): boolean {
  return testText(
    value,
    v => ipv4(v) && /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(v)
  );
}
/** Whether text is an IPv4 network such as 10.0.0.0/8. @example isIpv4Network("10.0.0.0/8") // true @example isIpv4Network("10.0.0.0/33") // false */
export function isIpv4Network(value: MaybeText): boolean {
  return testText(
    value,
    v =>
      /\/(?:[0-9]|[12]\d|3[0-2])$/.test(v) && ipv4(v.slice(0, v.indexOf('/')))
  );
}
/** Whether text is a MAC address. @example isMacAddress("00:1B:44:11:3A:B7") // true @example isMacAddress("00:1B:44") // false */
export function isMacAddress(value: MaybeText): boolean {
  return testText(value, v =>
    /^[0-9a-f]{2}([:-])(?:[0-9a-f]{2}\1){4}[0-9a-f]{2}$/i.test(v)
  );
}
/** Whether text is a UUID. @example isUuid("123e4567-e89b-12d3-a456-426614174000") // true @example isUuid("123e4567") // false */
export function isUuid(value: MaybeText): boolean {
  return testText(value, v =>
    /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(v)
  );
}
/** Whether text is a ULID. @example isUlid("01ARZ3NDEKTSV4RRFFQ69G5FAV") // true @example isUlid("81ARZ3NDEKTSV4RRFFQ69G5FAV") // false */
export function isUlid(value: MaybeText): boolean {
  return testText(value, v => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/i.test(v));
}
/** Whether text is a MongoDB ObjectId. @example isObjectId("507f1f77bcf86cd799439011") // true @example isObjectId("507f") // false */
export function isObjectId(value: MaybeText): boolean {
  return testText(value, v => /^[0-9a-f]{24}$/i.test(v));
}
/** Whether text is a hexadecimal CSS color. @example isHexColor("#ff8800") // true @example isHexColor("#ff88") // true @example isHexColor("ff8800") // false */
export function isHexColor(value: MaybeText): boolean {
  return testText(value, v =>
    /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)
  );
}
/** Whether text contains only hexadecimal digits. @example isHexadecimal("DEADbeef") // true @example isHexadecimal("0x1") // false */
export function isHexadecimal(value: MaybeText): boolean {
  return testText(value, v => /^[0-9a-f]+$/i.test(v));
}
/** Whether text is padded Base64. @example isBase64("Q2Fmw6k=") // true @example isBase64("Q2F") // false */
export function isBase64(value: MaybeText): boolean {
  return testText(
    value,
    v => v.length > 0 && v.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(v)
  );
}
/** Whether text is valid JSON. @example isJson("{\"a\":1}") // true @example isJson("{a:1}") // false */
export function isJson(value: MaybeText): boolean {
  return testText(value, v => intl(() => JSON.parse(v)));
}
/** Whether text has the shape of a JSON Web Token; the signature is not checked. @example isJwtShape("eyJhbGciOiJub25lIn0.eyJhIjoxfQ.") // true @example isJwtShape("a.b") // false */
export function isJwtShape(value: MaybeText): boolean {
  return testText(value, v => /^eyJ[\w-]+\.eyJ[\w-]+\.[\w-]*$/.test(v));
}
/** Whether text is a lowercase URL slug. @example isSlug("my-first-post") // true @example isSlug("My post") // false */
export function isSlug(value: MaybeText): boolean {
  return testText(value, v => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v));
}
/** Whether text is a plain decimal number. @example isNumericText("-12.5") // true @example isNumericText("1e5") // false @example isNumericText("12.") // false */
export function isNumericText(value: MaybeText): boolean {
  return testText(value, v => /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(v));
}
/** Whether text contains only letters of any language. @example isAlphabetic("Été") // true @example isAlphabetic("a1") // false */
export function isAlphabetic(value: MaybeText): boolean {
  return testText(value, v => /^[\p{L}\p{M}]+$/u.test(v));
}
/** Whether text contains only letters and digits of any language. @example isAlphanumeric("Room12") // true @example isAlphanumeric("Room 12") // false */
export function isAlphanumeric(value: MaybeText): boolean {
  return testText(value, v => /^[\p{L}\p{M}\p{N}]+$/u.test(v));
}
/** Whether text uses only ASCII characters. @example isAscii("cafe") // true @example isAscii("café") // false */
export function isAscii(value: MaybeText): boolean {
  return testText(value, v => [...v].every(c => c.charCodeAt(0) < 128));
}
/** Whether text has letters and none are lowercase. @example isUppercase("ABC 1") // true @example isUppercase("Abc") // false @example isUppercase("1") // false */
export function isUppercase(value: MaybeText): boolean {
  return testText(value, v => v === v.toUpperCase() && v !== v.toLowerCase());
}
/** Whether text has letters and none are uppercase. @example isLowercase("abc 1") // true @example isLowercase("Abc") // false @example isLowercase("1") // false */
export function isLowercase(value: MaybeText): boolean {
  return testText(value, v => v === v.toLowerCase() && v !== v.toUpperCase());
}
/** Whether text contains an emoji. @example hasEmoji("Nice 👍") // true @example hasEmoji("Nice 1") // false */
export function hasEmoji(value: MaybeText): boolean {
  return testText(value, v =>
    /\p{Extended_Pictographic}|\p{Regional_Indicator}{2}/u.test(v)
  );
}
/** Whether text contains right-to-left script. @example hasRightToLeft("مرحبا") // true @example hasRightToLeft("hello") // false */
export function hasRightToLeft(value: MaybeText): boolean {
  return testText(value, v =>
    /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}]/u.test(
      v
    )
  );
}
/** Whether digits pass the Luhn checksum. @example passesLuhn("79927398713") // true @example passesLuhn("79927398710") // false @example passesLuhn("000") // false */
export function passesLuhn(value: MaybeText): boolean {
  return testText(value, v => luhn(compact(v)));
}
/** Whether text looks like a payment card number; it does not prove the card exists. @example isCardNumber("4242 4242 4242 4242") // true @example isCardNumber("4242 4242 4242 4241") // false */
export function isCardNumber(value: MaybeText): boolean {
  return testText(
    value,
    v => /^\d{12,19}$/.test(compact(v)) && luhn(compact(v))
  );
}
/** Payment card brand from the first digits. @example cardBrand("4242 4242") // "Visa" @example cardBrand("5555 55") // "Mastercard" @example cardBrand("34") // "American Express" @example cardBrand("99") // "" */
export function cardBrand(value: MaybeText): string {
  return mapText(value, v => {
    const digits = compact(v);
    const brands: readonly (readonly [RegExp, string])[] = [
      [/^4/, 'Visa'],
      [/^(?:5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/, 'Mastercard'],
      [/^3[47]/, 'American Express'],
      [/^(?:6011|65|64[4-9])/, 'Discover'],
      [/^35(?:2[89]|[3-8])/, 'JCB'],
      [/^3(?:0[0-5]|[68])/, 'Diners Club'],
      [/^62/, 'UnionPay'],
    ];
    return brands.find(([pattern]) => pattern.test(digits))?.[1] ?? '';
  });
}
/** Whether an IBAN has a valid shape and checksum. @example isIban("GB82 WEST 1234 5698 7654 32") // true @example isIban("GB82 WEST 1234 5698 7654 33") // false @example isIban("GB82") // false */
export function isIban(value: MaybeText): boolean {
  return testText(value, v => {
    const code = compact(v).toUpperCase();
    return (
      /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(code) &&
      mod97(code.slice(4) + code.slice(0, 4)) === 1
    );
  });
}
/** Whether text is a BIC or SWIFT bank code. @example isBic("DEUTDEFF500") // true @example isBic("DEUT") // false */
export function isBic(value: MaybeText): boolean {
  return testText(value, v => /^[A-Z]{6}[A-Z0-9]{2}(?:[A-Z0-9]{3})?$/.test(v));
}
/** Whether an ISIN security code has a valid checksum. @example isIsin("US0378331005") // true @example isIsin("US0378331004") // false */
export function isIsin(value: MaybeText): boolean {
  return testText(
    value,
    v =>
      /^[A-Z]{2}[A-Z0-9]{9}\d$/.test(v) &&
      luhn([...v].map(c => parseInt(c, 36)).join(''))
  );
}
/** Whether an ISBN-10 or ISBN-13 has a valid checksum. @example isIsbn("978-0-306-40615-7") // true @example isIsbn("0-306-40615-2") // true @example isIsbn("0-306-40615-3") // false @example isIsbn("9780306406158") // false */
export function isIsbn(value: MaybeText): boolean {
  return testText(value, v => {
    const code = compact(v).toUpperCase();
    if (/^\d{9}[\dX]$/.test(code))
      return (
        [...code].reduce(
          (total, c, i) => total + (c === 'X' ? 10 : Number(c)) * (10 - i),
          0
        ) %
          11 ===
        0
      );
    return /^97[89]/.test(code) && gs1(code, 13);
  });
}
/** Whether an EAN-13 barcode has a valid checksum. @example isEan13("4006381333931") // true @example isEan13("4006381333932") // false */
export function isEan13(value: MaybeText): boolean {
  return testText(value, v => gs1(v, 13));
}
/** Whether a UPC-A barcode has a valid checksum. @example isUpcA("036000291452") // true @example isUpcA("036000291453") // false */
export function isUpcA(value: MaybeText): boolean {
  return testText(value, v => gs1(v, 12));
}
/** Whether an ISSN has a valid checksum. @example isIssn("0378-5955") // true @example isIssn("0378-5954") // false */
export function isIssn(value: MaybeText): boolean {
  return testText(
    value,
    v =>
      /^\d{4}-\d{3}[\dX]$/.test(v) &&
      [...v.replace('-', '')].reduce(
        (total, c, i) => total + (c === 'X' ? 10 : Number(c)) * (8 - i),
        0
      ) %
        11 ===
        0
  );
}
/** Whether a phone IMEI has a valid checksum. @example isImei("490154203237518") // true @example isImei("490154203237519") // false */
export function isImei(value: MaybeText): boolean {
  return testText(value, v => /^\d{15}$/.test(compact(v)) && luhn(compact(v)));
}
/** Whether a North American vehicle identification number has a valid check digit. @example isVin("1M8GDM9AXKP042788") // true @example isVin("1M8GDM9A1KP042788") // false */
export function isVin(value: MaybeText): boolean {
  return testText(value, v => {
    const code = v.toUpperCase();
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(code)) return false;
    const weights = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2],
      letters = 'ABCDEFGH..JKLMN.P.R..STUVWXYZ';
    const total =
      [...code].reduce((sum, c, i) => {
        const at = letters.indexOf(c);
        const digit = at < 0 ? Number(c) : at < 20 ? (at % 10) + 1 : at - 19;
        return sum + digit * weights[i];
      }, 0) % 11;
    return code[8] === (total === 10 ? 'X' : String(total));
  });
}
/** Whether text is an international phone number in E.164 form. @example isInternationalPhone("+212612345678") // true @example isInternationalPhone("0612345678") // false */
export function isInternationalPhone(value: MaybeText): boolean {
  return testText(value, v => /^\+[1-9]\d{6,14}$/.test(v));
}
/** Whether text is a US ZIP or ZIP+4 code. @example isUsZipCode("94103-1234") // true @example isUsZipCode("9410") // false */
export function isUsZipCode(value: MaybeText): boolean {
  return testText(value, v => /^\d{5}(?:-\d{4})?$/.test(v));
}
/** Whether text has the shape of a UK postcode. @example isUkPostcode("SW1A 1AA") // true @example isUkPostcode("12345") // false */
export function isUkPostcode(value: MaybeText): boolean {
  return testText(value, v =>
    /^(?:GIR ?0AA|[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/i.test(v)
  );
}
/** Whether text has the shape of a Canadian postal code. @example isCanadianPostcode("K1A 0B1") // true @example isCanadianPostcode("K1A 0O1") // false */
export function isCanadianPostcode(value: MaybeText): boolean {
  return testText(value, v =>
    /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i.test(v)
  );
}
/** Whether text is a real calendar date written as YYYY-MM-DD. @example isIsoDate("2028-02-29") // true @example isIsoDate("2027-02-29") // false @example isIsoDate("29/02/2028") // false */
export function isIsoDate(value: MaybeText): boolean {
  return testText(value, calendarDate);
}
/** Whether text is an ISO 8601 date and time with a time zone. @example isIsoDateTime("2026-12-22T09:30:00Z") // true @example isIsoDateTime("2026-12-22 09:30") // false */
export function isIsoDateTime(value: MaybeText): boolean {
  return testText(
    value,
    v =>
      /^.{10}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,9})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(
        v
      ) && calendarDate(v.slice(0, 10))
  );
}
/** Whether text is a 24-hour time. @example isTime24("23:59") // true @example isTime24("24:00") // false */
export function isTime24(value: MaybeText): boolean {
  return testText(value, v =>
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(v)
  );
}
/** Whether text is a semantic version. @example isSemanticVersion("1.2.3-beta.1") // true @example isSemanticVersion("1.2") // false */
export function isSemanticVersion(value: MaybeText): boolean {
  return testText(value, v =>
    /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[a-z-][0-9a-z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-z-][0-9a-z-]*))*)?(?:\+[0-9a-z-]+(?:\.[0-9a-z-]+)*)?$/i.test(
      v
    )
  );
}
/** Whether the runtime knows an IANA time zone. @example isTimeZone("Africa/Casablanca") // true @example isTimeZone("Mars/Base") // false */
export function isTimeZone(value: MaybeText): boolean {
  return testText(
    value,
    v => v !== '' && intl(() => new Intl.DateTimeFormat('en', { timeZone: v }))
  );
}
/** Whether text is a well-formed language tag. @example isLanguageTag("fr-MA") // true @example isLanguageTag("fr_MA") // false */
export function isLanguageTag(value: MaybeText): boolean {
  return testText(value, v => intl(() => new Intl.Locale(v)));
}
/** Simple password strength hint from 0 (empty) to 4 (strong), based on length and variety. @example passwordStrength("correct Horse 42 battery") // "4" @example passwordStrength("abc") // "1" @example passwordStrength("") // "0" */
export function passwordStrength(value: MaybeText): string {
  return mapText(value, v => {
    const variety = [/\p{Ll}/u, /\p{Lu}/u, /\p{N}/u, /[^\p{L}\p{N}]/u].filter(
      pattern => pattern.test(v)
    ).length;
    if (v.length < 8) return v ? '1' : '0';
    return String(
      Math.min(
        4,
        1 +
          (v.length >= 12 ? 1 : 0) +
          (v.length >= 16 ? 1 : 0) +
          (variety >= 3 ? 1 : 0)
      )
    );
  });
}
/** Whether an EAN-8 barcode has a valid checksum. @example isEan8("73513537") // true @example isEan8("73513536") // false */
export function isEan8(value: MaybeText): boolean {
  return testText(value, v => gs1(v, 8));
}
