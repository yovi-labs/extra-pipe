// Generated from checks.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeText } from '../../internal/transform';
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
/** Whether text looks like an email address. */
@Pipe({ name: 'isEmail', standalone: true, pure: true })
export class IsEmailPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isEmail(value);
  }
}
/** Whether text is an absolute http or https URL. */
@Pipe({ name: 'isWebUrl', standalone: true, pure: true })
export class IsWebUrlPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isWebUrl(value);
  }
}
/** Whether text is an absolute https URL. */
@Pipe({ name: 'isSecureUrl', standalone: true, pure: true })
export class IsSecureUrlPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isSecureUrl(value);
  }
}
/** Whether text is a valid host name. */
@Pipe({ name: 'isHostname', standalone: true, pure: true })
export class IsHostnamePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isHostname(value);
  }
}
/** Whether text is an IPv4 address. */
@Pipe({ name: 'isIpv4', standalone: true, pure: true })
export class IsIpv4Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIpv4(value);
  }
}
/** Whether text is an IPv6 address. */
@Pipe({ name: 'isIpv6', standalone: true, pure: true })
export class IsIpv6Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIpv6(value);
  }
}
/** Whether an IPv4 address belongs to a private network range. */
@Pipe({ name: 'isPrivateIpv4', standalone: true, pure: true })
export class IsPrivateIpv4Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isPrivateIpv4(value);
  }
}
/** Whether text is an IPv4 network such as 10.0.0.0/8. */
@Pipe({ name: 'isIpv4Network', standalone: true, pure: true })
export class IsIpv4NetworkPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIpv4Network(value);
  }
}
/** Whether text is a MAC address. */
@Pipe({ name: 'isMacAddress', standalone: true, pure: true })
export class IsMacAddressPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isMacAddress(value);
  }
}
/** Whether text is a UUID. */
@Pipe({ name: 'isUuid', standalone: true, pure: true })
export class IsUuidPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isUuid(value);
  }
}
/** Whether text is a ULID. */
@Pipe({ name: 'isUlid', standalone: true, pure: true })
export class IsUlidPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isUlid(value);
  }
}
/** Whether text is a MongoDB ObjectId. */
@Pipe({ name: 'isObjectId', standalone: true, pure: true })
export class IsObjectIdPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isObjectId(value);
  }
}
/** Whether text is a hexadecimal CSS color. */
@Pipe({ name: 'isHexColor', standalone: true, pure: true })
export class IsHexColorPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isHexColor(value);
  }
}
/** Whether text contains only hexadecimal digits. */
@Pipe({ name: 'isHexadecimal', standalone: true, pure: true })
export class IsHexadecimalPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isHexadecimal(value);
  }
}
/** Whether text is padded Base64. */
@Pipe({ name: 'isBase64', standalone: true, pure: true })
export class IsBase64Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isBase64(value);
  }
}
/** Whether text is valid JSON. */
@Pipe({ name: 'isJson', standalone: true, pure: true })
export class IsJsonPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isJson(value);
  }
}
/** Whether text has the shape of a JSON Web Token; the signature is not checked. */
@Pipe({ name: 'isJwtShape', standalone: true, pure: true })
export class IsJwtShapePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isJwtShape(value);
  }
}
/** Whether text is a lowercase URL slug. */
@Pipe({ name: 'isSlug', standalone: true, pure: true })
export class IsSlugPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isSlug(value);
  }
}
/** Whether text is a plain decimal number. */
@Pipe({ name: 'isNumericText', standalone: true, pure: true })
export class IsNumericTextPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isNumericText(value);
  }
}
/** Whether text contains only letters of any language. */
@Pipe({ name: 'isAlphabetic', standalone: true, pure: true })
export class IsAlphabeticPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isAlphabetic(value);
  }
}
/** Whether text contains only letters and digits of any language. */
@Pipe({ name: 'isAlphanumeric', standalone: true, pure: true })
export class IsAlphanumericPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isAlphanumeric(value);
  }
}
/** Whether text uses only ASCII characters. */
@Pipe({ name: 'isAscii', standalone: true, pure: true })
export class IsAsciiPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isAscii(value);
  }
}
/** Whether text has letters and none are lowercase. */
@Pipe({ name: 'isUppercase', standalone: true, pure: true })
export class IsUppercasePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isUppercase(value);
  }
}
/** Whether text has letters and none are uppercase. */
@Pipe({ name: 'isLowercase', standalone: true, pure: true })
export class IsLowercasePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isLowercase(value);
  }
}
/** Whether text contains an emoji. */
@Pipe({ name: 'hasEmoji', standalone: true, pure: true })
export class HasEmojiPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return hasEmoji(value);
  }
}
/** Whether text contains right-to-left script. */
@Pipe({ name: 'hasRightToLeft', standalone: true, pure: true })
export class HasRightToLeftPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return hasRightToLeft(value);
  }
}
/** Whether digits pass the Luhn checksum. */
@Pipe({ name: 'passesLuhn', standalone: true, pure: true })
export class PassesLuhnPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return passesLuhn(value);
  }
}
/** Whether text looks like a payment card number; it does not prove the card exists. */
@Pipe({ name: 'isCardNumber', standalone: true, pure: true })
export class IsCardNumberPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isCardNumber(value);
  }
}
/** Payment card brand from the first digits. */
@Pipe({ name: 'cardBrand', standalone: true, pure: true })
export class CardBrandPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return cardBrand(value);
  }
}
/** Whether an IBAN has a valid shape and checksum. */
@Pipe({ name: 'isIban', standalone: true, pure: true })
export class IsIbanPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIban(value);
  }
}
/** Whether text is a BIC or SWIFT bank code. */
@Pipe({ name: 'isBic', standalone: true, pure: true })
export class IsBicPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isBic(value);
  }
}
/** Whether an ISIN security code has a valid checksum. */
@Pipe({ name: 'isIsin', standalone: true, pure: true })
export class IsIsinPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIsin(value);
  }
}
/** Whether an ISBN-10 or ISBN-13 has a valid checksum. */
@Pipe({ name: 'isIsbn', standalone: true, pure: true })
export class IsIsbnPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIsbn(value);
  }
}
/** Whether an EAN-13 barcode has a valid checksum. */
@Pipe({ name: 'isEan13', standalone: true, pure: true })
export class IsEan13Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isEan13(value);
  }
}
/** Whether a UPC-A barcode has a valid checksum. */
@Pipe({ name: 'isUpcA', standalone: true, pure: true })
export class IsUpcAPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isUpcA(value);
  }
}
/** Whether an ISSN has a valid checksum. */
@Pipe({ name: 'isIssn', standalone: true, pure: true })
export class IsIssnPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIssn(value);
  }
}
/** Whether a phone IMEI has a valid checksum. */
@Pipe({ name: 'isImei', standalone: true, pure: true })
export class IsImeiPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isImei(value);
  }
}
/** Whether a North American vehicle identification number has a valid check digit. */
@Pipe({ name: 'isVin', standalone: true, pure: true })
export class IsVinPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isVin(value);
  }
}
/** Whether text is an international phone number in E.164 form. */
@Pipe({ name: 'isInternationalPhone', standalone: true, pure: true })
export class IsInternationalPhonePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isInternationalPhone(value);
  }
}
/** Whether text is a US ZIP or ZIP+4 code. */
@Pipe({ name: 'isUsZipCode', standalone: true, pure: true })
export class IsUsZipCodePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isUsZipCode(value);
  }
}
/** Whether text has the shape of a UK postcode. */
@Pipe({ name: 'isUkPostcode', standalone: true, pure: true })
export class IsUkPostcodePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isUkPostcode(value);
  }
}
/** Whether text has the shape of a Canadian postal code. */
@Pipe({ name: 'isCanadianPostcode', standalone: true, pure: true })
export class IsCanadianPostcodePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isCanadianPostcode(value);
  }
}
/** Whether text is a real calendar date written as YYYY-MM-DD. */
@Pipe({ name: 'isIsoDate', standalone: true, pure: true })
export class IsIsoDatePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIsoDate(value);
  }
}
/** Whether text is an ISO 8601 date and time with a time zone. */
@Pipe({ name: 'isIsoDateTime', standalone: true, pure: true })
export class IsIsoDateTimePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isIsoDateTime(value);
  }
}
/** Whether text is a 24-hour time. */
@Pipe({ name: 'isTime24', standalone: true, pure: true })
export class IsTime24Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isTime24(value);
  }
}
/** Whether text is a semantic version. */
@Pipe({ name: 'isSemanticVersion', standalone: true, pure: true })
export class IsSemanticVersionPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isSemanticVersion(value);
  }
}
/** Whether the runtime knows an IANA time zone. */
@Pipe({ name: 'isTimeZone', standalone: true, pure: true })
export class IsTimeZonePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isTimeZone(value);
  }
}
/** Whether text is a well-formed language tag. */
@Pipe({ name: 'isLanguageTag', standalone: true, pure: true })
export class IsLanguageTagPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isLanguageTag(value);
  }
}
/** Simple password strength hint from 0 (empty) to 4 (strong), based on length and variety. */
@Pipe({ name: 'passwordStrength', standalone: true, pure: true })
export class PasswordStrengthPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return passwordStrength(value);
  }
}
/** Whether an EAN-8 barcode has a valid checksum. */
@Pipe({ name: 'isEan8', standalone: true, pure: true })
export class IsEan8Pipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isEan8(value);
  }
}
