import { getGraphemes, resolveLocale } from '../../internal/intl';
import { integer } from '../../internal/validation';
import { MatchSegment } from './text.types';

interface WordSegment {
  segment: string;
  index: number;
  isWordLike?: boolean;
}
type WordSegmenter = new (
  locale: string,
  options: { granularity: 'word' }
) => { segment(value: string): Iterable<WordSegment> };
function words(value: string, locale: string): WordSegment[] {
  const Segmenter = (Intl as typeof Intl & { Segmenter?: WordSegmenter })
    .Segmenter;
  if (Segmenter)
    return Array.from(
      new Segmenter(resolveLocale(locale, 'en-US'), {
        granularity: 'word',
      }).segment(value)
    ).filter(item => item.isWordLike);
  return Array.from(
    value.matchAll(/[\p{L}\p{N}\p{M}]+(?:['’][\p{L}\p{N}\p{M}]+)*/gu),
    item => ({ segment: item[0], index: item.index as number })
  );
}
export function wordCount(
  value: string | null | undefined,
  locale = 'en-US'
): number | null {
  return typeof value === 'string' ? words(value, locale).length : null;
}
export function truncateWords(
  value: string | null | undefined,
  maximumWords = 20,
  suffix = '…',
  locale = 'en-US'
): string {
  if (
    typeof value !== 'string' ||
    !integer(maximumWords, 0, 100000) ||
    typeof suffix !== 'string'
  )
    return '';
  if (maximumWords === 0) return '';
  const tokens = words(value, locale);
  if (tokens.length <= maximumWords) return value;
  const last = tokens[maximumWords - 1];
  return value.slice(0, last.index + last.segment.length).trimEnd() + suffix;
}
export function wrapWords(
  value: string | null | undefined,
  maximumColumns = 80
): string {
  if (typeof value !== 'string' || !integer(maximumColumns, 1, 10000))
    return '';
  return value
    .split(/\r\n|\r|\n/)
    .map(paragraph => {
      const tokens = paragraph.trim().split(/\s+/u).filter(Boolean);
      const lines: string[] = [];
      let line = '';
      let lineLength = 0;
      for (const token of tokens) {
        const tokenLength = getGraphemes(token).length;
        if (line && lineLength + 1 + tokenLength > maximumColumns) {
          lines.push(line);
          line = token;
          lineLength = tokenLength;
        } else {
          lineLength += tokenLength + (line ? 1 : 0);
          line = line ? line + ' ' + token : token;
        }
      }
      if (line) lines.push(line);
      return lines.join('\n');
    })
    .join('\n');
}
export function readingTime(
  value: string | null | undefined,
  wordsPerMinute = 200,
  locale = 'en-US'
): string {
  if (typeof value !== 'string' || !integer(wordsPerMinute, 1, 10000))
    return '';
  const minutes = Math.ceil(words(value, locale).length / wordsPerMinute);
  return new Intl.NumberFormat(resolveLocale(locale, 'en-US'), {
    style: 'unit',
    unit: 'minute',
    unitDisplay: 'short',
    maximumFractionDigits: 0,
  }).format(minutes);
}
export function normalizeWhitespace(value: string | null | undefined): string {
  return typeof value === 'string' ? value.replace(/\s+/gu, ' ').trim() : '';
}
export function stripDiacritics(value: string | null | undefined): string {
  return typeof value === 'string'
    ? value
        .normalize('NFD')
        .replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
        .normalize('NFC')
    : '';
}
export function excerpt(
  value: string | null | undefined,
  query: string,
  maximumLength = 80,
  suffix = '…'
): string {
  if (
    typeof value !== 'string' ||
    typeof query !== 'string' ||
    !query ||
    !integer(maximumLength, 0, 10000) ||
    typeof suffix !== 'string'
  )
    return '';
  const graphemes = getGraphemes(value);
  if (!maximumLength) return '';
  const index = value.indexOf(query);
  if (index < 0) return '';
  if (graphemes.length <= maximumLength) return value;
  let offset = 0,
    match = 0;
  for (let i = 0; i < graphemes.length; i++) {
    if (offset + graphemes[i].length > index) {
      match = i;
      break;
    }
    offset += graphemes[i].length;
  }
  const marker = getGraphemes(suffix);
  const room = Math.max(0, maximumLength - marker.length * 2);
  if (!room) return marker.slice(0, maximumLength).join('');
  const start = Math.max(
    0,
    Math.min(graphemes.length - room, match - Math.floor(room / 2))
  );
  const end = start + room;
  return (start ? marker : [])
    .concat(graphemes.slice(start, end), end < graphemes.length ? marker : [])
    .join('');
}
export function highlightMatches(
  value: string | null | undefined,
  query: string
): MatchSegment[] {
  if (typeof value !== 'string' || typeof query !== 'string') return [];
  if (!query) return value ? [{ text: value, matched: false }] : [];
  const result: MatchSegment[] = [];
  const boundaries = new Set<number>([0]);
  let boundary = 0;
  for (const segment of getGraphemes(value)) {
    boundary += segment.length;
    boundaries.add(boundary);
  }
  let offset = 0,
    search = 0;
  while (search < value.length) {
    const index = value.indexOf(query, search);
    if (index < 0) break;
    if (!boundaries.has(index) || !boundaries.has(index + query.length)) {
      search = index + 1;
      continue;
    }
    if (index > offset)
      result.push({ text: value.slice(offset, index), matched: false });
    result.push({
      text: value.slice(index, index + query.length),
      matched: true,
    });
    offset = index + query.length;
    search = offset;
  }
  if (offset < value.length)
    result.push({ text: value.slice(offset), matched: false });
  return result;
}
export function humanizeIdentifier(value: string | null | undefined): string {
  return typeof value === 'string'
    ? value
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/[_\-\s]+/g, ' ')
        .trim()
    : '';
}
export function escapeRegExp(value: string | null | undefined): string {
  return typeof value === 'string'
    ? value.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g, '\\$&')
    : '';
}
export function graphemeCount(value: string | null | undefined): number | null {
  return typeof value === 'string' ? getGraphemes(value).length : null;
}
export function splitLines(value: string | null | undefined): string[] {
  return typeof value === 'string' ? value.split(/\r\n|\r|\n/) : [];
}
const WORD_PARTS = /\p{Lu}+(?![\p{Ll}])|\p{Lu}?\p{Ll}+|[\p{L}\p{M}]+|\p{N}+/gu;
/** Words split on non-alphanumerics and lower→upper boundaries, joined as lowerCamelCase. */
export function camelCase(value: string | null | undefined): string {
  if (typeof value !== 'string' || value.length > 10_000) return '';
  const parts = value.match(WORD_PARTS) ?? [];
  return parts
    .map((part, index) => {
      const lower = part.toLocaleLowerCase('en-US');
      return index === 0
        ? lower
        : lower.charAt(0).toLocaleUpperCase('en-US') + lower.slice(1);
    })
    .join('');
}
const HTML_ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  '#39': "'",
  apos: "'",
  nbsp: '\u00a0',
};
/**
 * Plain text from an HTML string: tags, comments and script/style content are removed and a
 * few common entities decoded. A display helper, not a sanitizer: never bind the result to innerHTML.
 */
export function stripHtml(value: string | null | undefined): string {
  if (typeof value !== 'string' || value.length > 200_000) return '';
  let result = '',
    i = 0;
  while (i < value.length) {
    if (value[i] !== '<' || !/[A-Za-z!/?]/.test(value[i + 1] ?? '')) {
      result += value[i++];
      continue;
    }
    if (value.startsWith('<!--', i)) {
      const end = value.indexOf('-->', i + 4);
      i = end < 0 ? value.length : end + 3;
      continue;
    }
    let quote = '',
      j = i + 1;
    for (; j < value.length; j++) {
      const char = value[j];
      if (quote) {
        if (char === quote) quote = '';
      } else if (char === '"' || char === "'") quote = char;
      else if (char === '>') break;
    }
    const tag = value
      .slice(i + 1, j)
      .match(/^([A-Za-z]+)/)?.[1]
      ?.toLowerCase();
    const selfClosing = value[j - 1] === '/';
    i = j + 1;
    if ((tag === 'script' || tag === 'style') && !selfClosing) {
      const close = new RegExp('</' + tag + '[^>]*>', 'gi');
      close.lastIndex = i;
      const match = close.exec(value);
      i = match ? match.index + match[0].length : value.length;
    }
  }
  return result.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, name: string) => HTML_ENTITIES[name]);
}
/** Lowercase words joined by hyphens; splits camelCase and keeps Unicode letters (unlike slugify, which strips accents). */
export function kebabCase(value: string | null | undefined): string {
  if (typeof value !== 'string' || value.length > 10_000) return '';
  return (value.match(WORD_PARTS) ?? [])
    .map(part => part.toLocaleLowerCase('en-US'))
    .join('-');
}
