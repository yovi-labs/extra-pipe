// Generated from web.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeNumber, MaybeText } from '../../internal/transform';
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
/** Encode text as Base64 (UTF-8). */
@Pipe({ name: 'base64Encode', standalone: true, pure: true })
export class Base64EncodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return base64Encode(value);
  }
}
/** Decode Base64 or Base64URL to UTF-8 text. */
@Pipe({ name: 'base64Decode', standalone: true, pure: true })
export class Base64DecodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return base64Decode(value);
  }
}
/** Encode text as URL-safe Base64 without padding. */
@Pipe({ name: 'base64UrlEncode', standalone: true, pure: true })
export class Base64UrlEncodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return base64UrlEncode(value);
  }
}
/** UTF-8 bytes of text as hexadecimal. */
@Pipe({ name: 'hexEncode', standalone: true, pure: true })
export class HexEncodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return hexEncode(value);
  }
}
/** UTF-8 text from hexadecimal bytes. */
@Pipe({ name: 'hexDecode', standalone: true, pure: true })
export class HexDecodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return hexDecode(value);
  }
}
/** UTF-8 bytes of text as binary groups. */
@Pipe({ name: 'binaryEncode', standalone: true, pure: true })
export class BinaryEncodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return binaryEncode(value);
  }
}
/** Percent-encode text for one URL component. */
@Pipe({ name: 'urlEncode', standalone: true, pure: true })
export class UrlEncodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlEncode(value);
  }
}
/** Decode percent-encoded text. */
@Pipe({ name: 'urlDecode', standalone: true, pure: true })
export class UrlDecodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlDecode(value);
  }
}
/** Escape HTML special characters so markup shows as plain text. */
@Pipe({ name: 'escapeHtml', standalone: true, pure: true })
export class EscapeHtmlPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return escapeHtml(value);
  }
}
/** Turn the five basic HTML entities back into characters; output is text, not safe HTML. */
@Pipe({ name: 'unescapeHtml', standalone: true, pure: true })
export class UnescapeHtmlPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return unescapeHtml(value);
  }
}
/** Unicode code points of text. */
@Pipe({ name: 'codePoints', standalone: true, pure: true })
export class CodePointsPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return codePoints(value);
  }
}
/** Indent JSON text for reading. */
@Pipe({ name: 'prettyJson', standalone: true, pure: true })
export class PrettyJsonPipe implements PipeTransform {
  transform(value: MaybeText, indent = 2): string {
    return prettyJson(value, indent);
  }
}
/** Split one CSV row, honouring quoted fields. */
@Pipe({ name: 'parseCsvRow', standalone: true, pure: true })
export class ParseCsvRowPipe implements PipeTransform {
  transform(value: MaybeText, separator = ','): string[] {
    return parseCsvRow(value, separator);
  }
}
/** Join values into one CSV row, quoting where needed and defusing spreadsheet formulas. */
@Pipe({ name: 'csvRow', standalone: true, pure: true })
export class CsvRowPipe implements PipeTransform {
  transform(
    value: readonly unknown[] | null | undefined,
    separator = ','
  ): string {
    return csvRow(value, separator);
  }
}
/** CRC-32 checksum of text as hexadecimal; not a secure hash. */
@Pipe({ name: 'crc32', standalone: true, pure: true })
export class Crc32Pipe implements PipeTransform {
  transform(value: MaybeText): string {
    return crc32(value);
  }
}
/** Stable 32-bit number for text, useful for picking colors; not a secure hash. */
@Pipe({ name: 'textHash', standalone: true, pure: true })
export class TextHashPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return textHash(value);
  }
}
/** Host name of a URL. */
@Pipe({ name: 'urlHost', standalone: true, pure: true })
export class UrlHostPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlHost(value);
  }
}
/** Path of a URL. */
@Pipe({ name: 'urlPath', standalone: true, pure: true })
export class UrlPathPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlPath(value);
  }
}
/** Protocol of a URL without the colon. */
@Pipe({ name: 'urlProtocol', standalone: true, pure: true })
export class UrlProtocolPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlProtocol(value);
  }
}
/** Protocol, host and port of a URL. */
@Pipe({ name: 'urlOrigin', standalone: true, pure: true })
export class UrlOriginPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlOrigin(value);
  }
}
/** Fragment of a URL without the # sign. */
@Pipe({ name: 'urlFragment', standalone: true, pure: true })
export class UrlFragmentPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return urlFragment(value);
  }
}
/** One decoded query parameter of a URL. */
@Pipe({ name: 'queryParameter', standalone: true, pure: true })
export class QueryParameterPipe implements PipeTransform {
  transform(value: MaybeText, name: string): string {
    return queryParameter(value, name);
  }
}
/** Set one query parameter of a URL. */
@Pipe({ name: 'withQueryParameter', standalone: true, pure: true })
export class WithQueryParameterPipe implements PipeTransform {
  transform(value: MaybeText, name: string, content: string): string {
    return withQueryParameter(value, name, content);
  }
}
/** Remove the query and fragment of a URL. */
@Pipe({ name: 'withoutQuery', standalone: true, pure: true })
export class WithoutQueryPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return withoutQuery(value);
  }
}
/** Remove common tracking parameters from a URL. */
@Pipe({ name: 'withoutTracking', standalone: true, pure: true })
export class WithoutTrackingPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return withoutTracking(value);
  }
}
/** Short readable link without protocol, www or trailing slash. */
@Pipe({ name: 'displayUrl', standalone: true, pure: true })
export class DisplayUrlPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return displayUrl(value);
  }
}
/** Domain part of an email address. */
@Pipe({ name: 'emailDomain', standalone: true, pure: true })
export class EmailDomainPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return emailDomain(value);
  }
}
/** File name from a path or URL. */
@Pipe({ name: 'fileNameOf', standalone: true, pure: true })
export class FileNameOfPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return fileNameOf(value);
  }
}
/** Lowercase file extension without the dot. */
@Pipe({ name: 'fileExtension', standalone: true, pure: true })
export class FileExtensionPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return fileExtension(value);
  }
}
/** File name without folder and extension. */
@Pipe({ name: 'fileBaseName', standalone: true, pure: true })
export class FileBaseNamePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return fileBaseName(value);
  }
}
/** Folder part of a path. */
@Pipe({ name: 'folderOf', standalone: true, pure: true })
export class FolderOfPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return folderOf(value);
  }
}
/** Kind of file judged by its extension. */
@Pipe({ name: 'fileKind', standalone: true, pure: true })
export class FileKindPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return fileKind(value);
  }
}
/** Standard name of an HTTP status code. */
@Pipe({ name: 'httpStatusText', standalone: true, pure: true })
export class HttpStatusTextPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return httpStatusText(value);
  }
}
/** Group an HTTP status code belongs to. */
@Pipe({ name: 'httpStatusKind', standalone: true, pure: true })
export class HttpStatusKindPipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return httpStatusKind(value);
  }
}
/** Video id from a YouTube link. */
@Pipe({ name: 'youtubeId', standalone: true, pure: true })
export class YoutubeIdPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return youtubeId(value);
  }
}
/** Phone link target from a written phone number. */
@Pipe({ name: 'telephoneLink', standalone: true, pure: true })
export class TelephoneLinkPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return telephoneLink(value);
  }
}
/** IPv4 address as a 32-bit number. */
@Pipe({ name: 'ipv4ToNumber', standalone: true, pure: true })
export class Ipv4ToNumberPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return ipv4ToNumber(value);
  }
}
/** IPv4 address from a 32-bit number. */
@Pipe({ name: 'numberToIpv4', standalone: true, pure: true })
export class NumberToIpv4Pipe implements PipeTransform {
  transform(value: MaybeNumber): string {
    return numberToIpv4(value);
  }
}
/** Usable host addresses in an IPv4 network prefix. */
@Pipe({ name: 'subnetHosts', standalone: true, pure: true })
export class SubnetHostsPipe implements PipeTransform {
  transform(value: MaybeNumber): number | null {
    return subnetHosts(value);
  }
}
/** Compare two dotted versions: -1, 0 or 1. */
@Pipe({ name: 'compareVersion', standalone: true, pure: true })
export class CompareVersionPipe implements PipeTransform {
  transform(value: MaybeText, other: string): number | null {
    return compareVersion(value, other);
  }
}
/** Plain text preview of simple Markdown. */
@Pipe({ name: 'stripMarkdown', standalone: true, pure: true })
export class StripMarkdownPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return stripMarkdown(value);
  }
}
/** Remove terminal color codes from log output. */
@Pipe({ name: 'stripAnsi', standalone: true, pure: true })
export class StripAnsiPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return stripAnsi(value);
  }
}
/** Read the claims of a JSON Web Token without checking its signature; never use it to grant access. */
@Pipe({ name: 'jwtClaims', standalone: true, pure: true })
export class JwtClaimsPipe implements PipeTransform {
  transform(value: MaybeText): Record<string, unknown> | null {
    return jwtClaims(value);
  }
}
