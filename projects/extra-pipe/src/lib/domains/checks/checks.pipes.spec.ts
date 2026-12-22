// Generated from checks.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { verifyPipe } from '../../testing/verify-pipe';
import {
  isEmail,
  isWebUrl,
  isSecureUrl,
  isHostname,
  isIpv4,
  isIpv6,
  isPrivateIpv4,
  isIpv4Network,
  isMacAddress,
  isUuid,
  isUlid,
  isObjectId,
  isHexColor,
  isHexadecimal,
  isBase64,
  isJson,
  isJwtShape,
  isSlug,
  isNumericText,
  isAlphabetic,
  isAlphanumeric,
  isAscii,
  isUppercase,
  isLowercase,
  hasEmoji,
  hasRightToLeft,
  passesLuhn,
  isCardNumber,
  cardBrand,
  isIban,
  isBic,
  isIsin,
  isIsbn,
  isEan13,
  isUpcA,
  isIssn,
  isImei,
  isVin,
  isInternationalPhone,
  isUsZipCode,
  isUkPostcode,
  isCanadianPostcode,
  isIsoDate,
  isIsoDateTime,
  isTime24,
  isSemanticVersion,
  isTimeZone,
  isLanguageTag,
  passwordStrength,
  isEan8,
} from './checks.functions';
import {
  IsEmailPipe,
  IsWebUrlPipe,
  IsSecureUrlPipe,
  IsHostnamePipe,
  IsIpv4Pipe,
  IsIpv6Pipe,
  IsPrivateIpv4Pipe,
  IsIpv4NetworkPipe,
  IsMacAddressPipe,
  IsUuidPipe,
  IsUlidPipe,
  IsObjectIdPipe,
  IsHexColorPipe,
  IsHexadecimalPipe,
  IsBase64Pipe,
  IsJsonPipe,
  IsJwtShapePipe,
  IsSlugPipe,
  IsNumericTextPipe,
  IsAlphabeticPipe,
  IsAlphanumericPipe,
  IsAsciiPipe,
  IsUppercasePipe,
  IsLowercasePipe,
  HasEmojiPipe,
  HasRightToLeftPipe,
  PassesLuhnPipe,
  IsCardNumberPipe,
  CardBrandPipe,
  IsIbanPipe,
  IsBicPipe,
  IsIsinPipe,
  IsIsbnPipe,
  IsEan13Pipe,
  IsUpcAPipe,
  IsIssnPipe,
  IsImeiPipe,
  IsVinPipe,
  IsInternationalPhonePipe,
  IsUsZipCodePipe,
  IsUkPostcodePipe,
  IsCanadianPostcodePipe,
  IsIsoDatePipe,
  IsIsoDateTimePipe,
  IsTime24Pipe,
  IsSemanticVersionPipe,
  IsTimeZonePipe,
  IsLanguageTagPipe,
  PasswordStrengthPipe,
  IsEan8Pipe,
} from './checks.pipes';

describe('checks pipes', () => {
  verifyPipe(
    'isEmail',
    isEmail,
    new IsEmailPipe(),
    false,
    [],
    [
      [['ana@example.com'], true],
      [['ana@example'], false],
    ]
  );
  verifyPipe(
    'isWebUrl',
    isWebUrl,
    new IsWebUrlPipe(),
    false,
    [],
    [
      [['https://example.com/a'], true],
      [['javascript:alert(1)'], false],
      [['example'], false],
    ]
  );
  verifyPipe(
    'isSecureUrl',
    isSecureUrl,
    new IsSecureUrlPipe(),
    false,
    [],
    [
      [['https://example.com'], true],
      [['http://example.com'], false],
    ]
  );
  verifyPipe(
    'isHostname',
    isHostname,
    new IsHostnamePipe(),
    false,
    [],
    [
      [['api.example.com'], true],
      [['-bad.com'], false],
    ]
  );
  verifyPipe(
    'isIpv4',
    isIpv4,
    new IsIpv4Pipe(),
    false,
    [],
    [
      [['192.168.0.1'], true],
      [['256.1.1.1'], false],
    ]
  );
  verifyPipe(
    'isIpv6',
    isIpv6,
    new IsIpv6Pipe(),
    false,
    [],
    [
      [['2001:db8::1'], true],
      [['::ffff:10.0.0.1'], true],
      [['1:2:3'], false],
      [['1::2::3'], false],
      [['::1.2.3.999'], false],
      [['xyz'], false],
    ]
  );
  verifyPipe(
    'isPrivateIpv4',
    isPrivateIpv4,
    new IsPrivateIpv4Pipe(),
    false,
    [],
    [
      [['172.20.1.5'], true],
      [['8.8.8.8'], false],
    ]
  );
  verifyPipe(
    'isIpv4Network',
    isIpv4Network,
    new IsIpv4NetworkPipe(),
    false,
    [],
    [
      [['10.0.0.0/8'], true],
      [['10.0.0.0/33'], false],
    ]
  );
  verifyPipe(
    'isMacAddress',
    isMacAddress,
    new IsMacAddressPipe(),
    false,
    [],
    [
      [['00:1B:44:11:3A:B7'], true],
      [['00:1B:44'], false],
    ]
  );
  verifyPipe(
    'isUuid',
    isUuid,
    new IsUuidPipe(),
    false,
    [],
    [
      [['123e4567-e89b-12d3-a456-426614174000'], true],
      [['123e4567'], false],
    ]
  );
  verifyPipe(
    'isUlid',
    isUlid,
    new IsUlidPipe(),
    false,
    [],
    [
      [['01ARZ3NDEKTSV4RRFFQ69G5FAV'], true],
      [['81ARZ3NDEKTSV4RRFFQ69G5FAV'], false],
    ]
  );
  verifyPipe(
    'isObjectId',
    isObjectId,
    new IsObjectIdPipe(),
    false,
    [],
    [
      [['507f1f77bcf86cd799439011'], true],
      [['507f'], false],
    ]
  );
  verifyPipe(
    'isHexColor',
    isHexColor,
    new IsHexColorPipe(),
    false,
    [],
    [
      [['#ff8800'], true],
      [['#ff88'], true],
      [['ff8800'], false],
    ]
  );
  verifyPipe(
    'isHexadecimal',
    isHexadecimal,
    new IsHexadecimalPipe(),
    false,
    [],
    [
      [['DEADbeef'], true],
      [['0x1'], false],
    ]
  );
  verifyPipe(
    'isBase64',
    isBase64,
    new IsBase64Pipe(),
    false,
    [],
    [
      [['Q2Fmw6k='], true],
      [['Q2F'], false],
    ]
  );
  verifyPipe(
    'isJson',
    isJson,
    new IsJsonPipe(),
    false,
    [],
    [
      [['{"a":1}'], true],
      [['{a:1}'], false],
    ]
  );
  verifyPipe(
    'isJwtShape',
    isJwtShape,
    new IsJwtShapePipe(),
    false,
    [],
    [
      [['eyJhbGciOiJub25lIn0.eyJhIjoxfQ.'], true],
      [['a.b'], false],
    ]
  );
  verifyPipe(
    'isSlug',
    isSlug,
    new IsSlugPipe(),
    false,
    [],
    [
      [['my-first-post'], true],
      [['My post'], false],
    ]
  );
  verifyPipe(
    'isNumericText',
    isNumericText,
    new IsNumericTextPipe(),
    false,
    [],
    [
      [['-12.5'], true],
      [['1e5'], false],
      [['12.'], false],
    ]
  );
  verifyPipe(
    'isAlphabetic',
    isAlphabetic,
    new IsAlphabeticPipe(),
    false,
    [],
    [
      [['Été'], true],
      [['a1'], false],
    ]
  );
  verifyPipe(
    'isAlphanumeric',
    isAlphanumeric,
    new IsAlphanumericPipe(),
    false,
    [],
    [
      [['Room12'], true],
      [['Room 12'], false],
    ]
  );
  verifyPipe(
    'isAscii',
    isAscii,
    new IsAsciiPipe(),
    false,
    [],
    [
      [['cafe'], true],
      [['café'], false],
    ]
  );
  verifyPipe(
    'isUppercase',
    isUppercase,
    new IsUppercasePipe(),
    false,
    [],
    [
      [['ABC 1'], true],
      [['Abc'], false],
      [['1'], false],
    ]
  );
  verifyPipe(
    'isLowercase',
    isLowercase,
    new IsLowercasePipe(),
    false,
    [],
    [
      [['abc 1'], true],
      [['Abc'], false],
      [['1'], false],
    ]
  );
  verifyPipe(
    'hasEmoji',
    hasEmoji,
    new HasEmojiPipe(),
    false,
    [],
    [
      [['Nice 👍'], true],
      [['Nice 1'], false],
    ]
  );
  verifyPipe(
    'hasRightToLeft',
    hasRightToLeft,
    new HasRightToLeftPipe(),
    false,
    [],
    [
      [['مرحبا'], true],
      [['hello'], false],
    ]
  );
  verifyPipe(
    'passesLuhn',
    passesLuhn,
    new PassesLuhnPipe(),
    false,
    [],
    [
      [['79927398713'], true],
      [['79927398710'], false],
      [['000'], false],
    ]
  );
  verifyPipe(
    'isCardNumber',
    isCardNumber,
    new IsCardNumberPipe(),
    false,
    [],
    [
      [['4242 4242 4242 4242'], true],
      [['4242 4242 4242 4241'], false],
    ]
  );
  verifyPipe(
    'cardBrand',
    cardBrand,
    new CardBrandPipe(),
    '',
    [],
    [
      [['4242 4242'], 'Visa'],
      [['5555 55'], 'Mastercard'],
      [['34'], 'American Express'],
      [['99'], ''],
    ]
  );
  verifyPipe(
    'isIban',
    isIban,
    new IsIbanPipe(),
    false,
    [],
    [
      [['GB82 WEST 1234 5698 7654 32'], true],
      [['GB82 WEST 1234 5698 7654 33'], false],
      [['GB82'], false],
    ]
  );
  verifyPipe(
    'isBic',
    isBic,
    new IsBicPipe(),
    false,
    [],
    [
      [['DEUTDEFF500'], true],
      [['DEUT'], false],
    ]
  );
  verifyPipe(
    'isIsin',
    isIsin,
    new IsIsinPipe(),
    false,
    [],
    [
      [['US0378331005'], true],
      [['US0378331004'], false],
    ]
  );
  verifyPipe(
    'isIsbn',
    isIsbn,
    new IsIsbnPipe(),
    false,
    [],
    [
      [['978-0-306-40615-7'], true],
      [['0-306-40615-2'], true],
      [['0-306-40615-3'], false],
      [['9780306406158'], false],
    ]
  );
  verifyPipe(
    'isEan13',
    isEan13,
    new IsEan13Pipe(),
    false,
    [],
    [
      [['4006381333931'], true],
      [['4006381333932'], false],
    ]
  );
  verifyPipe(
    'isUpcA',
    isUpcA,
    new IsUpcAPipe(),
    false,
    [],
    [
      [['036000291452'], true],
      [['036000291453'], false],
    ]
  );
  verifyPipe(
    'isIssn',
    isIssn,
    new IsIssnPipe(),
    false,
    [],
    [
      [['0378-5955'], true],
      [['0378-5954'], false],
    ]
  );
  verifyPipe(
    'isImei',
    isImei,
    new IsImeiPipe(),
    false,
    [],
    [
      [['490154203237518'], true],
      [['490154203237519'], false],
    ]
  );
  verifyPipe(
    'isVin',
    isVin,
    new IsVinPipe(),
    false,
    [],
    [
      [['1M8GDM9AXKP042788'], true],
      [['1M8GDM9A1KP042788'], false],
    ]
  );
  verifyPipe(
    'isInternationalPhone',
    isInternationalPhone,
    new IsInternationalPhonePipe(),
    false,
    [],
    [
      [['+212612345678'], true],
      [['0612345678'], false],
    ]
  );
  verifyPipe(
    'isUsZipCode',
    isUsZipCode,
    new IsUsZipCodePipe(),
    false,
    [],
    [
      [['94103-1234'], true],
      [['9410'], false],
    ]
  );
  verifyPipe(
    'isUkPostcode',
    isUkPostcode,
    new IsUkPostcodePipe(),
    false,
    [],
    [
      [['SW1A 1AA'], true],
      [['12345'], false],
    ]
  );
  verifyPipe(
    'isCanadianPostcode',
    isCanadianPostcode,
    new IsCanadianPostcodePipe(),
    false,
    [],
    [
      [['K1A 0B1'], true],
      [['K1A 0O1'], false],
    ]
  );
  verifyPipe(
    'isIsoDate',
    isIsoDate,
    new IsIsoDatePipe(),
    false,
    [],
    [
      [['2028-02-29'], true],
      [['2027-02-29'], false],
      [['29/02/2028'], false],
    ]
  );
  verifyPipe(
    'isIsoDateTime',
    isIsoDateTime,
    new IsIsoDateTimePipe(),
    false,
    [],
    [
      [['2026-12-22T09:30:00Z'], true],
      [['2026-12-22 09:30'], false],
    ]
  );
  verifyPipe(
    'isTime24',
    isTime24,
    new IsTime24Pipe(),
    false,
    [],
    [
      [['23:59'], true],
      [['24:00'], false],
    ]
  );
  verifyPipe(
    'isSemanticVersion',
    isSemanticVersion,
    new IsSemanticVersionPipe(),
    false,
    [],
    [
      [['1.2.3-beta.1'], true],
      [['1.2'], false],
    ]
  );
  verifyPipe(
    'isTimeZone',
    isTimeZone,
    new IsTimeZonePipe(),
    false,
    [],
    [
      [['Africa/Casablanca'], true],
      [['Mars/Base'], false],
    ]
  );
  verifyPipe(
    'isLanguageTag',
    isLanguageTag,
    new IsLanguageTagPipe(),
    false,
    [],
    [
      [['fr-MA'], true],
      [['fr_MA'], false],
    ]
  );
  verifyPipe(
    'passwordStrength',
    passwordStrength,
    new PasswordStrengthPipe(),
    '',
    [],
    [
      [['correct Horse 42 battery'], '4'],
      [['abc'], '1'],
      [[''], '0'],
    ]
  );
  verifyPipe(
    'isEan8',
    isEan8,
    new IsEan8Pipe(),
    false,
    [],
    [
      [['73513537'], true],
      [['73513536'], false],
    ]
  );
});
