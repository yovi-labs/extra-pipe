import { getGraphemes } from '../../internal/intl';
import {
  isText,
  listText,
  mapText,
  MaybeText,
  measureText,
  testText,
} from '../../internal/transform';
import { finite, integer } from '../../internal/validation';

const WORD = /[\p{L}\p{N}\p{M}]+(?:['’][\p{L}\p{N}\p{M}]+)*/gu;
const NEWLINE = /\r\n|\r|\n/;
const wordsOf = (value: string): string[] => value.match(WORD) ?? [];
const linesOf = (value: string): string[] => value.split(NEWLINE);
const upperFirst = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1);
/** Words of an identifier or phrase, split at case changes and separators. */
function parts(value: string): string[] {
  return wordsOf(
    value
      .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
      .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
  );
}
function mapLines(
  value: unknown,
  transform: (lines: string[]) => string[]
): string {
  return mapText(value, v => transform(linesOf(v)).join('\n'));
}
function pad(
  value: unknown,
  length: number,
  fill: string,
  place: (text: string, padding: number) => string
): string {
  return integer(length, 0, 10000) && getGraphemes(fill).length === 1
    ? mapText(value, v =>
        place(v, Math.max(0, length - getGraphemes(v).length))
      )
    : '';
}

/** Reverse text without breaking emoji or accents. @example reverseText("abc") // "cba" @example reverseText("a👍🏽b") // "b👍🏽a" */
export function reverseText(value: MaybeText): string {
  return mapText(value, v => getGraphemes(v).reverse().join(''));
}
/** Capitalize every word. @example titleCase("the quick fox") // "The Quick Fox" */
export function titleCase(value: MaybeText): string {
  return mapText(value, v => v.toLowerCase().replace(WORD, upperFirst));
}
/** Headline capitalization that keeps short English words lowercase. @example headlineCase("the lord of the rings") // "The Lord of the Rings" */
export function headlineCase(value: MaybeText): string {
  const small =
    /^(?:a|an|and|as|at|but|by|for|if|in|nor|of|on|or|the|to|vs|via)$/;
  return mapText(value, v => {
    let index = 0;
    const last = wordsOf(v).length - 1;
    return v.toLowerCase().replace(WORD, word => {
      const edge = index === 0 || index === last;
      index++;
      return small.test(word) && !edge ? word : upperFirst(word);
    });
  });
}
/** Capitalize the first letter of every sentence. @example sentenceCase("HELLO THERE. how are you?") // "Hello there. How are you?" */
export function sentenceCase(value: MaybeText): string {
  return mapText(value, v =>
    v
      .toLowerCase()
      .replace(
        /(^\s*|[.!?]\s+)(\p{L})/gu,
        (_, before: string, letter: string) => before + letter.toUpperCase()
      )
  );
}
/** Swap upper and lower case letters. @example swapCase("Hello") // "hELLO" */
export function swapCase(value: MaybeText): string {
  return mapText(value, v =>
    Array.from(v, c =>
      c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()
    ).join('')
  );
}
/** Lowercase only the first letter. @example lowerFirst("HelloWorld") // "helloWorld" */
export function lowerFirst(value: MaybeText): string {
  return mapText(value, v => v.charAt(0).toLowerCase() + v.slice(1));
}
/** Convert text to PascalCase. @example pascalCase("user profile-id") // "UserProfileId" */
export function pascalCase(value: MaybeText): string {
  return mapText(value, v =>
    parts(v)
      .map(word => upperFirst(word.toLowerCase()))
      .join('')
  );
}
/** Convert text to CONSTANT_CASE. @example constantCase("maxRetryCount") // "MAX_RETRY_COUNT" */
export function constantCase(value: MaybeText): string {
  return mapText(value, v => parts(v).join('_').toUpperCase());
}
/** Convert text to dot.case. @example dotCase("userProfileId") // "user.profile.id" */
export function dotCase(value: MaybeText): string {
  return mapText(value, v => parts(v).join('.').toLowerCase());
}
/** Convert text to path/case. @example pathCase("User Profile") // "user/profile" */
export function pathCase(value: MaybeText): string {
  return mapText(value, v => parts(v).join('/').toLowerCase());
}
/** Convert text to an HTTP header style name. @example trainCase("contentType") // "Content-Type" */
export function trainCase(value: MaybeText): string {
  return mapText(value, v =>
    parts(v)
      .map(word => upperFirst(word.toLowerCase()))
      .join('-')
  );
}
/** Pad the start of text to a visible length. @example padStartText("7", 3, "0") // "007" @example padStartText("7", 3, "ab") // "" @example padStartText("7", 3) // "  7" */
export function padStartText(
  value: MaybeText,
  length: number,
  fill = ' '
): string {
  if (!isText(fill)) return '';
  return pad(
    value,
    length,
    fill,
    (text, padding) => fill.repeat(padding) + text
  );
}
/** Pad the end of text to a visible length. @example padEndText("ab", 5, ".") // "ab..." @example padEndText("a", -1) // "" @example padEndText("a", 3) // "a  " */
export function padEndText(
  value: MaybeText,
  length: number,
  fill = ' '
): string {
  if (!isText(fill)) return '';
  return pad(
    value,
    length,
    fill,
    (text, padding) => text + fill.repeat(padding)
  );
}
/** Center text inside a visible length. @example centerText("hi", 6, "*") // "**hi**" @example centerText("a", 3) // " a " */
export function centerText(
  value: MaybeText,
  length: number,
  fill = ' '
): string {
  if (!isText(fill)) return '';
  return pad(
    value,
    length,
    fill,
    (text, padding) =>
      fill.repeat(Math.floor(padding / 2)) +
      text +
      fill.repeat(Math.ceil(padding / 2))
  );
}
/** Repeat text, optionally with a separator. @example repeatText("ab", 3, "-") // "ab-ab-ab" @example repeatText("ab", -1) // "" @example repeatText("ab", 2) // "abab" */
export function repeatText(
  value: MaybeText,
  times: number,
  separator = ''
): string {
  if (!isText(separator)) return '';
  return integer(times, 0, 1000)
    ? mapText(value, v => Array(times).fill(v).join(separator))
    : '';
}
/** Put text before and after a value, skipping empty values. @example surroundText("note", "[", "]") // "[note]" @example surroundText("", "[", "]") // "" @example surroundText("a", "*") // "*a*" */
export function surroundText(
  value: MaybeText,
  before: string,
  after = before
): string {
  if (!isText(before) || !isText(after)) return '';
  return mapText(value, v => (v ? before + v + after : ''));
}
/** Add a prefix unless it is already there. @example ensurePrefix("example.com", "www.") // "www.example.com" @example ensurePrefix("#tag", "#") // "#tag" */
export function ensurePrefix(value: MaybeText, prefix: string): string {
  if (!isText(prefix)) return '';
  return mapText(value, v => (v.startsWith(prefix) ? v : prefix + v));
}
/** Add a suffix unless it is already there. @example ensureSuffix("path", "/") // "path/" @example ensureSuffix("path/", "/") // "path/" */
export function ensureSuffix(value: MaybeText, suffix: string): string {
  if (!isText(suffix)) return '';
  return mapText(value, v => (v.endsWith(suffix) ? v : v + suffix));
}
/** Remove a prefix when present. @example removePrefix("#angular", "#") // "angular" @example removePrefix("angular", "#") // "angular" */
export function removePrefix(value: MaybeText, prefix: string): string {
  if (!isText(prefix)) return '';
  return mapText(value, v =>
    v.startsWith(prefix) ? v.slice(prefix.length) : v
  );
}
/** Remove a suffix when present. @example removeSuffix("report.pdf", ".pdf") // "report" @example removeSuffix("report", ".pdf") // "report" */
export function removeSuffix(value: MaybeText, suffix: string): string {
  if (!isText(suffix)) return '';
  return mapText(value, v =>
    suffix && v.endsWith(suffix) ? v.slice(0, -suffix.length) : v
  );
}
/** Remove all whitespace. @example removeWhitespace(" a b\tc ") // "abc" */
export function removeWhitespace(value: MaybeText): string {
  return mapText(value, v => v.replace(/\s+/g, ''));
}
/** Keep only the digits 0 to 9. @example onlyDigits("+1 (555) 010-99") // "155501099" */
export function onlyDigits(value: MaybeText): string {
  return mapText(value, v => v.replace(/[^0-9]/g, ''));
}
/** Keep only letters of any language. @example onlyLetters("a1-é2") // "aé" */
export function onlyLetters(value: MaybeText): string {
  return mapText(value, v => v.replace(/[^\p{L}\p{M}]/gu, ''));
}
/** Remove punctuation and symbols. @example removePunctuation("Hi, you! (ok)") // "Hi you ok" */
export function removePunctuation(value: MaybeText): string {
  return mapText(value, v => v.replace(/[\p{P}\p{S}]/gu, ''));
}
const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}{2}/u;
/** Remove emoji. @example removeEmoji("Done 🎉👍🏽!") // "Done !" */
export function removeEmoji(value: MaybeText): string {
  return mapText(value, v =>
    getGraphemes(v)
      .filter(item => !EMOJI.test(item))
      .join('')
  );
}
/** List the emoji found in text. @example extractEmoji("Go 🚀 team 🇲🇦") // ["🚀", "🇲🇦"] */
export function extractEmoji(value: MaybeText): string[] {
  return listText(value, v => getGraphemes(v).filter(item => EMOJI.test(item)));
}
/** List the numbers found in text. @example extractNumbers("3 items, -2.5 off") // [3, -2.5] @example extractNumbers("none") // [] */
export function extractNumbers(value: MaybeText): number[] {
  return listText(value, v => v.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
}
/** List the web links found in text. @example extractLinks("See https://a.dev/x, ok") // ["https://a.dev/x"] @example extractLinks("none") // [] */
export function extractLinks(value: MaybeText): string[] {
  return listText(value, v =>
    (v.match(/\bhttps?:\/\/[^\s<>"']+/gi) ?? []).map(link =>
      link.replace(/[.,;:!?)\]]+$/, '')
    )
  );
}
/** List the email addresses found in text. @example extractEmails("Mail a@b.co or c@d.org.") // ["a@b.co", "c@d.org"] */
export function extractEmails(value: MaybeText): string[] {
  return listText(value, v =>
    v
      .split(/[\s<>,;:()"']+/)
      .map(item => item.replace(/\.+$/, ''))
      .filter(item => /^[^@]+@[^@.]+(?:\.[^@.]+)+$/.test(item))
  );
}
/** List hashtags without the # sign. @example extractHashtags("#angular is #fun") // ["angular", "fun"] */
export function extractHashtags(value: MaybeText): string[] {
  return listText(value, v =>
    Array.from(
      v.matchAll(/(?<![\p{L}\p{N}_#])#([\p{L}\p{N}_]+)/gu),
      match => match[1]
    )
  );
}
/** List @mentions without the @ sign. @example extractMentions("Hi @ana and @sam") // ["ana", "sam"] */
export function extractMentions(value: MaybeText): string[] {
  return listText(value, v =>
    Array.from(
      v.matchAll(/(?<![\p{L}\p{N}_@.])@([\p{L}\p{N}_]+)/gu),
      match => match[1]
    )
  );
}
/** Text between two markers. @example textBetween("id=[42];", "[", "]") // "42" @example textBetween("id=42", "[", "]") // "" */
export function textBetween(
  value: MaybeText,
  start: string,
  end: string
): string {
  if (!isText(start) || !isText(end)) return '';
  return mapText(value, v => {
    const from = v.indexOf(start);
    const to = from < 0 ? -1 : v.indexOf(end, from + start.length);
    return to < 0 ? '' : v.slice(from + start.length, to);
  });
}
/** Text before the first marker, or everything without one. @example textBefore("name@site.com", "@") // "name" @example textBefore("name", "@") // "name" */
export function textBefore(value: MaybeText, marker: string): string {
  if (!isText(marker)) return '';
  return mapText(value, v =>
    v.includes(marker) ? v.slice(0, v.indexOf(marker)) : v
  );
}
/** Text after the first marker, or nothing without one. @example textAfter("name@site.com", "@") // "site.com" @example textAfter("name", "@") // "" */
export function textAfter(value: MaybeText, marker: string): string {
  if (!isText(marker)) return '';
  return mapText(value, v =>
    v.includes(marker) ? v.slice(v.indexOf(marker) + marker.length) : ''
  );
}
/** First visible characters. @example firstCharacters("Angular", 3) // "Ang" @example firstCharacters("Angular", -1) // "" @example firstCharacters("ab") // "a" */
export function firstCharacters(value: MaybeText, count = 1): string {
  return integer(count)
    ? mapText(value, v => getGraphemes(v).slice(0, count).join(''))
    : '';
}
/** Last visible characters. @example lastCharacters("4242 1234", 4) // "1234" @example lastCharacters("1", 0) // "" @example lastCharacters("1", -1) // "" @example lastCharacters("ab") // "b" */
export function lastCharacters(value: MaybeText, count = 1): string {
  return integer(count, 1)
    ? mapText(value, v => getGraphemes(v).slice(-count).join(''))
    : '';
}
/** One word by position, counting from 1; negative counts from the end. @example nthWord("one two three", 2) // "two" @example nthWord("one two three", -1) // "three" @example nthWord("one", 5) // "" @example nthWord("one two") // "one" */
export function nthWord(value: MaybeText, position = 1): string {
  if (!finite(position)) return '';
  return mapText(value, v => {
    const words = wordsOf(v);
    return words[position > 0 ? position - 1 : words.length + position] ?? '';
  });
}
/** First sentence of a text. @example firstSentence("One. Two.") // "One." @example firstSentence("No end") // "No end" @example firstSentence("") // "" */
export function firstSentence(value: MaybeText): string {
  return mapText(
    value,
    v => /^.*?[.!?…](?=\s|$)/s.exec(v.trim())?.[0] ?? v.trim()
  );
}
/** Split text into sentences. @example splitSentences("Hi there. How are you?") // ["Hi there.", "How are you?"] */
export function splitSentences(value: MaybeText): string[] {
  return listText(value, v =>
    v
      .trim()
      .split(/(?<=[.!?…])\s+/)
      .filter(Boolean)
  );
}
/** Split text into paragraphs at blank lines. @example splitParagraphs("One\n\nTwo") // ["One", "Two"] */
export function splitParagraphs(value: MaybeText): string[] {
  return listText(value, v =>
    linesOf(v)
      .map(line => line.trimEnd())
      .join('\n')
      .split(/\n{2,}/)
      .map(item => item.trim())
      .filter(Boolean)
  );
}
/** Split text into words without punctuation. @example splitWords("It's fine, really.") // ["It's", "fine", "really"] @example splitWords("!") // [] */
export function splitWords(value: MaybeText): string[] {
  return listText(value, wordsOf);
}
/** Split text into visible characters. @example splitCharacters("né👍🏽") // ["n", "é", "👍🏽"] */
export function splitCharacters(value: MaybeText): string[] {
  return listText(value, getGraphemes);
}
/** Reverse the order of words. @example reverseWords("one two three") // "three two one" */
export function reverseWords(value: MaybeText): string {
  return mapText(value, v => v.trim().split(/\s+/).reverse().join(' '));
}
/** Replace every occurrence of literal text. @example replaceText("a-b-c", "-", "/") // "a/b/c" @example replaceText("abc", "", "x") // "abc" */
export function replaceText(
  value: MaybeText,
  search: string,
  replacement: string
): string {
  if (!isText(search) || !isText(replacement)) return '';
  return mapText(value, v => (search ? v.split(search).join(replacement) : v));
}
/** Count occurrences of literal text. @example countOccurrences("banana", "an") // 2 @example countOccurrences("banana", "") // 0 */
export function countOccurrences(
  value: MaybeText,
  search: string
): number | null {
  if (!isText(search)) return null;
  return measureText(value, v => (search ? v.split(search).length - 1 : 0));
}
/** Number of lines. @example lineCount("a\nb\nc") // 3 @example lineCount("") // 0 */
export function lineCount(value: MaybeText): number | null {
  return measureText(value, v => (v ? linesOf(v).length : 0));
}
/** Size of text in UTF-8 bytes. @example byteLength("é€") // 5 */
export function byteLength(value: MaybeText): number | null {
  return measureText(value, v => new TextEncoder().encode(v).length);
}
/** Characters left before a limit; negative when over it. @example charactersRemaining("Hello", 280) // 275 */
export function charactersRemaining(
  value: MaybeText,
  limit: number
): number | null {
  if (!finite(limit)) return null;
  return measureText(value, v => limit - getGraphemes(v).length);
}
/** Longest word in a text; the first one wins a tie. @example longestWord("a quick brown fox") // "quick" @example longestWord("!") // "" */
export function longestWord(value: MaybeText): string {
  return mapText(value, v =>
    wordsOf(v).reduce(
      (best, word) => (word.length > best.length ? word : best),
      ''
    )
  );
}
/** Indent every line. @example indentLines("a\nb", 2) // "  a\n  b" @example indentLines("a", -1) // "" @example indentLines("a\n\nb") // "  a\n\n  b" */
export function indentLines(value: MaybeText, spaces = 2): string {
  return integer(spaces, 0, 100)
    ? mapLines(value, lines =>
        lines.map(line => (line ? ' '.repeat(spaces) + line : line))
      )
    : '';
}
/** Remove the indentation shared by all lines. @example dedentLines("  a\n    b") // "a\n  b" @example dedentLines("") // "" */
export function dedentLines(value: MaybeText): string {
  return mapLines(value, lines => {
    const widths = lines
      .filter(line => line.trim())
      .map(line => line.length - line.trimStart().length);
    const shared = widths.length ? Math.min(...widths) : 0;
    return lines.map(line => line.slice(shared));
  });
}
/** Number every line. @example numberLines("a\nb") // "1. a\n2. b" @example numberLines("a", 1, ") ") // "1) a" */
export function numberLines(
  value: MaybeText,
  start = 1,
  separator = '. '
): string {
  if (!finite(start) || !isText(separator)) return '';
  return mapLines(value, lines =>
    lines.map((line, i) => `${start + i}${separator}${line}`)
  );
}
/** Remove blank lines. @example removeBlankLines("a\n\n \nb") // "a\nb" */
export function removeBlankLines(value: MaybeText): string {
  return mapLines(value, lines => lines.filter(line => line.trim()));
}
/** Keep the first of each repeated line. @example uniqueLines("a\nb\na") // "a\nb" */
export function uniqueLines(value: MaybeText): string {
  return mapLines(value, lines => [...new Set(lines)]);
}
/** Sort lines alphabetically with natural number order. @example sortLines("b10\nb2\na") // "a\nb2\nb10" */
export function sortLines(value: MaybeText): string {
  return mapLines(value, lines =>
    lines.sort(new Intl.Collator('en', { numeric: true }).compare)
  );
}
/** First lines of a longer text. @example firstLines("a\nb\nc", 2) // "a\nb" @example firstLines("a", -1) // "" @example firstLines("a\nb") // "a" */
export function firstLines(value: MaybeText, count = 1): string {
  return integer(count) ? mapLines(value, lines => lines.slice(0, count)) : '';
}
/** Join lines into one, replacing breaks with a separator. @example joinLines("a\n  b\n\nc") // "a b c" @example joinLines("a\nb", ", ") // "a, b" */
export function joinLines(value: MaybeText, separator = ' '): string {
  if (!isText(separator)) return '';
  return mapText(value, v =>
    linesOf(v)
      .map(line => line.trim())
      .filter(Boolean)
      .join(separator)
  );
}
/** Plural of a regular English noun. @example pluralizeWord("city") // "cities" @example pluralizeWord("box") // "boxes" @example pluralizeWord("day") // "days" */
export function pluralizeWord(value: MaybeText): string {
  return mapText(value, v => {
    if (/[^aeiou]y$/i.test(v)) return v.slice(0, -1) + 'ies';
    if (/(?:s|x|z|ch|sh)$/i.test(v)) return v + 'es';
    return v ? v + 's' : '';
  });
}
/** English possessive form of a name. @example possessive("Ana") // "Ana’s" @example possessive("James") // "James’" @example possessive("") // "" */
export function possessive(value: MaybeText): string {
  return mapText(value, v => (v ? v + (/s$/i.test(v) ? '’' : '’s') : ''));
}
/** Put "a" or "an" in front of an English word, judged by its first letter. @example withArticle("apple") // "an apple" @example withArticle("car") // "a car" @example withArticle("") // "" */
export function withArticle(value: MaybeText): string {
  return mapText(value, v =>
    v ? (/^[aeiou]/i.test(v) ? 'an ' : 'a ') + v : ''
  );
}
/** Acronym from the first letter of each word. @example acronym("World Health Organization") // "WHO" */
export function acronym(value: MaybeText): string {
  return mapText(value, v =>
    wordsOf(v)
      .map(word => word.charAt(0).toUpperCase())
      .join('')
  );
}
/** Shift Latin letters along the alphabet; 13 gives ROT13. @example shiftLetters("Hello", 13) // "Uryyb" @example shiftLetters("abc", -1) // "zab" @example shiftLetters("a", 0.5) // "" @example shiftLetters("ab") // "no" */
export function shiftLetters(value: MaybeText, shift = 13): string {
  if (!integer(shift, -1000, 1000)) return '';
  return mapText(value, v =>
    v.replace(/[a-z]/gi, letter => {
      const base = letter <= 'Z' ? 65 : 97;
      return String.fromCharCode(
        ((((letter.charCodeAt(0) - base + shift) % 26) + 26) % 26) + base
      );
    })
  );
}
const MORSE: Readonly<Record<string, string>> = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
  0: '-----',
  1: '.----',
  2: '..---',
  3: '...--',
  4: '....-',
  5: '.....',
  6: '-....',
  7: '--...',
  8: '---..',
  9: '----.',
};
/** Morse code for Latin letters and digits. @example toMorseCode("SOS 1") // "... --- ... / .----" */
export function toMorseCode(value: MaybeText): string {
  return mapText(value, v =>
    v
      .toUpperCase()
      .trim()
      .split(/\s+/)
      .map(word =>
        [...word].flatMap(c => (/[A-Z0-9]/.test(c) ? [MORSE[c]] : [])).join(' ')
      )
      .join(' / ')
  );
}
/** Text from Morse code. @example fromMorseCode("... --- ... / .----") // "SOS 1" @example fromMorseCode("......") // "" */
export function fromMorseCode(value: MaybeText): string {
  return mapText(value, v =>
    v
      .trim()
      .split(/\s*\/\s*/)
      .map(word =>
        word
          .split(/\s+/)
          .map(
            code => Object.keys(MORSE).find(key => MORSE[key] === code) ?? ''
          )
          .join('')
      )
      .join(' ')
  );
}
const NATO =
  'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(
    ' '
  );
/** Spell Latin letters with the NATO phonetic alphabet. @example natoSpelling("AB1") // "Alfa Bravo 1" */
export function natoSpelling(value: MaybeText): string {
  return mapText(value, v =>
    [...v.toUpperCase().replace(/\s+/g, '')]
      .map(c => NATO[c.charCodeAt(0) - 65] ?? c)
      .join(' ')
  );
}
function editDistance(a: string[], b: string[]): number {
  let row = b.map((_, i) => i + 1);
  a.forEach((left, i) => {
    let corner = i,
      previous = i + 1;
    row = row.map((above, j) => {
      const next = Math.min(
        above + 1,
        previous + 1,
        corner + (left === b[j] ? 0 : 1)
      );
      corner = above;
      previous = next;
      return next;
    });
  });
  return b.length ? row[b.length - 1] : a.length;
}
/** Single-character edits between two texts of up to 1,000 characters. @example editDistanceTo("kitten", "sitting") // 3 @example editDistanceTo("abc", "") // 3 @example editDistanceTo("", "ab") // 2 */
export function editDistanceTo(value: MaybeText, other: string): number | null {
  return isText(value) &&
    value.length <= 1000 &&
    isText(other) &&
    other.length <= 1000
    ? editDistance([...value], [...other])
    : null;
}
/** Similarity of two short texts, from 0 to 100 percent. @example similarityTo("night", "nacht") // 60 @example similarityTo("", "") // 100 */
export function similarityTo(value: MaybeText, other: string): number | null {
  const distance = editDistanceTo(value, other);
  if (distance === null || !isText(value)) return null;
  const longest = Math.max([...value].length, [...other].length);
  return longest ? Math.round((1 - distance / longest) * 100) : 100;
}
/** Whether text contains other text, ignoring case by default. @example containsText("Hello World", "world") // true @example containsText("Hello World", "world", true) // false */
export function containsText(
  value: MaybeText,
  search: string,
  caseSensitive = false
): boolean {
  if (!isText(search)) return false;
  return testText(value, v =>
    caseSensitive
      ? v.includes(search)
      : v.toLowerCase().includes(search.toLowerCase())
  );
}
/** Whether text reads the same backwards, ignoring case and punctuation. @example isPalindrome("Never odd or even") // true @example isPalindrome("abc") // false @example isPalindrome("!") // false */
export function isPalindrome(value: MaybeText): boolean {
  return testText(value, v => {
    const letters = getGraphemes(
      v.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, '')
    );
    return (
      letters.length > 0 && letters.join('') === letters.reverse().join('')
    );
  });
}
/** Whether text is empty or only whitespace; null counts as not blank text. @example isBlank("  ") // true @example isBlank("a") // false */
export function isBlank(value: MaybeText): boolean {
  return testText(value, v => v.trim() === '');
}
/** Curly quotes, proper apostrophes, dashes and ellipses. @example smartPunctuation("\"It's\" -- ok...") // "“It’s” – ok…" */
export function smartPunctuation(value: MaybeText): string {
  return mapText(value, v =>
    v
      .replace(/(^|[\s([{])"/g, '$1“')
      .replace(/"/g, '”')
      .replace(/(^|[\s([{“])'/g, '$1‘')
      .replace(/'/g, '’')
      .replace(/---/g, '—')
      .replace(/--/g, '–')
      .replace(/\.{3}/g, '…')
  );
}
/** Keep the last two words together so a heading never ends in a lone word. @example preventOrphan("A nice short title") // "A nice short\u00a0title" */
export function preventOrphan(value: MaybeText): string {
  return mapText(value, v => {
    const text = v.trimEnd(),
      word = text.split(/\s/).pop() as string,
      rest = text.slice(0, text.length - word.length).trimEnd();
    return rest ? rest + '\u00a0' + word : text;
  });
}
/** Hide the middle of an email address. @example maskEmail("jane.doe@example.com") // "j•••@example.com" @example maskEmail("jane") // "" */
export function maskEmail(value: MaybeText): string {
  return mapText(value, v => {
    const at = v.lastIndexOf('@');
    return at > 0 ? getGraphemes(v)[0] + '•••' + v.slice(at) : '';
  });
}
/** Show only the last four digits of a card number. @example maskCardNumber("4242 4242 4242 4242") // "•••• •••• •••• 4242" @example maskCardNumber("123") // "" */
export function maskCardNumber(value: MaybeText): string {
  return mapText(value, v => {
    const digits = v.replace(/\D/g, '');
    return digits.length >= 12
      ? ('•'.repeat(digits.length - 4) + digits.slice(-4)).replace(
          /.{4}(?=.)/g,
          '$& '
        )
      : '';
  });
}
/** Fallback for empty or missing text. @example fallbackText("", "Not set") // "Not set" @example fallbackText("Ana", "Not set") // "Ana" @nullable @example fallbackText(" ") // "—" */
export function fallbackText(value: MaybeText, fallback = '—'): string {
  return isText(value) && value.trim() ? value : fallback;
}
/** Estimated speaking time in seconds. @example speakingSeconds("one two three four five", 150) // 2 @example speakingSeconds("one", 0) // null @example speakingSeconds("one two") // 1 */
export function speakingSeconds(
  value: MaybeText,
  wordsPerMinute = 130
): number | null {
  return integer(wordsPerMinute, 1, 1000)
    ? measureText(value, v =>
        Math.round((wordsOf(v).length / wordsPerMinute) * 60)
      )
    : null;
}
/** Approximate syllables in English text. @example syllableCount("A simple banana") // 6 @example syllableCount("make") // 1 */
export function syllableCount(value: MaybeText): number | null {
  return measureText(value, v =>
    wordsOf(v.toLowerCase()).reduce((total, word) => {
      const trimmed =
        word.length > 3
          ? word.replace(/(?<![aeiouyl])e$|(?<=[aeiouy]l)e$/, '')
          : word;
      return total + Math.max(1, trimmed.match(/[aeiouy]+/g)?.length ?? 0);
    }, 0)
  );
}
/** Words with how often they appear, most frequent first, ignoring case. @example wordFrequency("The cat and the hat") // [{ word: "the", count: 2 }, { word: "cat", count: 1 }, { word: "and", count: 1 }, { word: "hat", count: 1 }] @example wordFrequency("a b", 1) // [{ word: "a", count: 1 }] @example wordFrequency("a", -1) // [] */
export function wordFrequency(
  value: MaybeText,
  maximum = 10
): { word: string; count: number }[] {
  if (!isText(value) || !integer(maximum)) return [];
  const counts = new Map<string, number>();
  wordsOf(value.toLowerCase()).forEach(word =>
    counts.set(word, (counts.get(word) ?? 0) + 1)
  );
  return Array.from(counts, ([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, maximum);
}
