// Generated from strings.functions.ts by scripts/generate-pipes.mjs. Do not edit.
import { Pipe, PipeTransform } from '@angular/core';
import { MaybeText } from '../../internal/transform';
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
/** Reverse text without breaking emoji or accents. */
@Pipe({ name: 'reverseText', standalone: true, pure: true })
export class ReverseTextPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return reverseText(value);
  }
}
/** Capitalize every word. */
@Pipe({ name: 'titleCase', standalone: true, pure: true })
export class TitleCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return titleCase(value);
  }
}
/** Headline capitalization that keeps short English words lowercase. */
@Pipe({ name: 'headlineCase', standalone: true, pure: true })
export class HeadlineCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return headlineCase(value);
  }
}
/** Capitalize the first letter of every sentence. */
@Pipe({ name: 'sentenceCase', standalone: true, pure: true })
export class SentenceCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return sentenceCase(value);
  }
}
/** Swap upper and lower case letters. */
@Pipe({ name: 'swapCase', standalone: true, pure: true })
export class SwapCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return swapCase(value);
  }
}
/** Lowercase only the first letter. */
@Pipe({ name: 'lowerFirst', standalone: true, pure: true })
export class LowerFirstPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return lowerFirst(value);
  }
}
/** Convert text to PascalCase. */
@Pipe({ name: 'pascalCase', standalone: true, pure: true })
export class PascalCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return pascalCase(value);
  }
}
/** Convert text to CONSTANT_CASE. */
@Pipe({ name: 'constantCase', standalone: true, pure: true })
export class ConstantCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return constantCase(value);
  }
}
/** Convert text to dot.case. */
@Pipe({ name: 'dotCase', standalone: true, pure: true })
export class DotCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return dotCase(value);
  }
}
/** Convert text to path/case. */
@Pipe({ name: 'pathCase', standalone: true, pure: true })
export class PathCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return pathCase(value);
  }
}
/** Convert text to an HTTP header style name. */
@Pipe({ name: 'trainCase', standalone: true, pure: true })
export class TrainCasePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return trainCase(value);
  }
}
/** Pad the start of text to a visible length. */
@Pipe({ name: 'padStartText', standalone: true, pure: true })
export class PadStartTextPipe implements PipeTransform {
  transform(value: MaybeText, length: number, fill = ' '): string {
    return padStartText(value, length, fill);
  }
}
/** Pad the end of text to a visible length. */
@Pipe({ name: 'padEndText', standalone: true, pure: true })
export class PadEndTextPipe implements PipeTransform {
  transform(value: MaybeText, length: number, fill = ' '): string {
    return padEndText(value, length, fill);
  }
}
/** Center text inside a visible length. */
@Pipe({ name: 'centerText', standalone: true, pure: true })
export class CenterTextPipe implements PipeTransform {
  transform(value: MaybeText, length: number, fill = ' '): string {
    return centerText(value, length, fill);
  }
}
/** Repeat text, optionally with a separator. */
@Pipe({ name: 'repeatText', standalone: true, pure: true })
export class RepeatTextPipe implements PipeTransform {
  transform(value: MaybeText, times: number, separator = ''): string {
    return repeatText(value, times, separator);
  }
}
/** Put text before and after a value, skipping empty values. */
@Pipe({ name: 'surroundText', standalone: true, pure: true })
export class SurroundTextPipe implements PipeTransform {
  transform(value: MaybeText, before: string, after = before): string {
    return surroundText(value, before, after);
  }
}
/** Add a prefix unless it is already there. */
@Pipe({ name: 'ensurePrefix', standalone: true, pure: true })
export class EnsurePrefixPipe implements PipeTransform {
  transform(value: MaybeText, prefix: string): string {
    return ensurePrefix(value, prefix);
  }
}
/** Add a suffix unless it is already there. */
@Pipe({ name: 'ensureSuffix', standalone: true, pure: true })
export class EnsureSuffixPipe implements PipeTransform {
  transform(value: MaybeText, suffix: string): string {
    return ensureSuffix(value, suffix);
  }
}
/** Remove a prefix when present. */
@Pipe({ name: 'removePrefix', standalone: true, pure: true })
export class RemovePrefixPipe implements PipeTransform {
  transform(value: MaybeText, prefix: string): string {
    return removePrefix(value, prefix);
  }
}
/** Remove a suffix when present. */
@Pipe({ name: 'removeSuffix', standalone: true, pure: true })
export class RemoveSuffixPipe implements PipeTransform {
  transform(value: MaybeText, suffix: string): string {
    return removeSuffix(value, suffix);
  }
}
/** Remove all whitespace. */
@Pipe({ name: 'removeWhitespace', standalone: true, pure: true })
export class RemoveWhitespacePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return removeWhitespace(value);
  }
}
/** Keep only the digits 0 to 9. */
@Pipe({ name: 'onlyDigits', standalone: true, pure: true })
export class OnlyDigitsPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return onlyDigits(value);
  }
}
/** Keep only letters of any language. */
@Pipe({ name: 'onlyLetters', standalone: true, pure: true })
export class OnlyLettersPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return onlyLetters(value);
  }
}
/** Remove punctuation and symbols. */
@Pipe({ name: 'removePunctuation', standalone: true, pure: true })
export class RemovePunctuationPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return removePunctuation(value);
  }
}
/** Remove emoji. */
@Pipe({ name: 'removeEmoji', standalone: true, pure: true })
export class RemoveEmojiPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return removeEmoji(value);
  }
}
/** List the emoji found in text. */
@Pipe({ name: 'extractEmoji', standalone: true, pure: true })
export class ExtractEmojiPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return extractEmoji(value);
  }
}
/** List the numbers found in text. */
@Pipe({ name: 'extractNumbers', standalone: true, pure: true })
export class ExtractNumbersPipe implements PipeTransform {
  transform(value: MaybeText): number[] {
    return extractNumbers(value);
  }
}
/** List the web links found in text. */
@Pipe({ name: 'extractLinks', standalone: true, pure: true })
export class ExtractLinksPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return extractLinks(value);
  }
}
/** List the email addresses found in text. */
@Pipe({ name: 'extractEmails', standalone: true, pure: true })
export class ExtractEmailsPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return extractEmails(value);
  }
}
/** List hashtags without the # sign. */
@Pipe({ name: 'extractHashtags', standalone: true, pure: true })
export class ExtractHashtagsPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return extractHashtags(value);
  }
}
/** List @mentions without the @ sign. */
@Pipe({ name: 'extractMentions', standalone: true, pure: true })
export class ExtractMentionsPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return extractMentions(value);
  }
}
/** Text between two markers. */
@Pipe({ name: 'textBetween', standalone: true, pure: true })
export class TextBetweenPipe implements PipeTransform {
  transform(value: MaybeText, start: string, end: string): string {
    return textBetween(value, start, end);
  }
}
/** Text before the first marker, or everything without one. */
@Pipe({ name: 'textBefore', standalone: true, pure: true })
export class TextBeforePipe implements PipeTransform {
  transform(value: MaybeText, marker: string): string {
    return textBefore(value, marker);
  }
}
/** Text after the first marker, or nothing without one. */
@Pipe({ name: 'textAfter', standalone: true, pure: true })
export class TextAfterPipe implements PipeTransform {
  transform(value: MaybeText, marker: string): string {
    return textAfter(value, marker);
  }
}
/** First visible characters. */
@Pipe({ name: 'firstCharacters', standalone: true, pure: true })
export class FirstCharactersPipe implements PipeTransform {
  transform(value: MaybeText, count = 1): string {
    return firstCharacters(value, count);
  }
}
/** Last visible characters. */
@Pipe({ name: 'lastCharacters', standalone: true, pure: true })
export class LastCharactersPipe implements PipeTransform {
  transform(value: MaybeText, count = 1): string {
    return lastCharacters(value, count);
  }
}
/** One word by position, counting from 1; negative counts from the end. */
@Pipe({ name: 'nthWord', standalone: true, pure: true })
export class NthWordPipe implements PipeTransform {
  transform(value: MaybeText, position = 1): string {
    return nthWord(value, position);
  }
}
/** First sentence of a text. */
@Pipe({ name: 'firstSentence', standalone: true, pure: true })
export class FirstSentencePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return firstSentence(value);
  }
}
/** Split text into sentences. */
@Pipe({ name: 'splitSentences', standalone: true, pure: true })
export class SplitSentencesPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return splitSentences(value);
  }
}
/** Split text into paragraphs at blank lines. */
@Pipe({ name: 'splitParagraphs', standalone: true, pure: true })
export class SplitParagraphsPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return splitParagraphs(value);
  }
}
/** Split text into words without punctuation. */
@Pipe({ name: 'splitWords', standalone: true, pure: true })
export class SplitWordsPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return splitWords(value);
  }
}
/** Split text into visible characters. */
@Pipe({ name: 'splitCharacters', standalone: true, pure: true })
export class SplitCharactersPipe implements PipeTransform {
  transform(value: MaybeText): string[] {
    return splitCharacters(value);
  }
}
/** Reverse the order of words. */
@Pipe({ name: 'reverseWords', standalone: true, pure: true })
export class ReverseWordsPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return reverseWords(value);
  }
}
/** Replace every occurrence of literal text. */
@Pipe({ name: 'replaceText', standalone: true, pure: true })
export class ReplaceTextPipe implements PipeTransform {
  transform(value: MaybeText, search: string, replacement: string): string {
    return replaceText(value, search, replacement);
  }
}
/** Count occurrences of literal text. */
@Pipe({ name: 'countOccurrences', standalone: true, pure: true })
export class CountOccurrencesPipe implements PipeTransform {
  transform(value: MaybeText, search: string): number | null {
    return countOccurrences(value, search);
  }
}
/** Number of lines. */
@Pipe({ name: 'lineCount', standalone: true, pure: true })
export class LineCountPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return lineCount(value);
  }
}
/** Size of text in UTF-8 bytes. */
@Pipe({ name: 'byteLength', standalone: true, pure: true })
export class ByteLengthPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return byteLength(value);
  }
}
/** Characters left before a limit; negative when over it. */
@Pipe({ name: 'charactersRemaining', standalone: true, pure: true })
export class CharactersRemainingPipe implements PipeTransform {
  transform(value: MaybeText, limit: number): number | null {
    return charactersRemaining(value, limit);
  }
}
/** Longest word in a text; the first one wins a tie. */
@Pipe({ name: 'longestWord', standalone: true, pure: true })
export class LongestWordPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return longestWord(value);
  }
}
/** Indent every line. */
@Pipe({ name: 'indentLines', standalone: true, pure: true })
export class IndentLinesPipe implements PipeTransform {
  transform(value: MaybeText, spaces = 2): string {
    return indentLines(value, spaces);
  }
}
/** Remove the indentation shared by all lines. */
@Pipe({ name: 'dedentLines', standalone: true, pure: true })
export class DedentLinesPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return dedentLines(value);
  }
}
/** Number every line. */
@Pipe({ name: 'numberLines', standalone: true, pure: true })
export class NumberLinesPipe implements PipeTransform {
  transform(value: MaybeText, start = 1, separator = '. '): string {
    return numberLines(value, start, separator);
  }
}
/** Remove blank lines. */
@Pipe({ name: 'removeBlankLines', standalone: true, pure: true })
export class RemoveBlankLinesPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return removeBlankLines(value);
  }
}
/** Keep the first of each repeated line. */
@Pipe({ name: 'uniqueLines', standalone: true, pure: true })
export class UniqueLinesPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return uniqueLines(value);
  }
}
/** Sort lines alphabetically with natural number order. */
@Pipe({ name: 'sortLines', standalone: true, pure: true })
export class SortLinesPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return sortLines(value);
  }
}
/** First lines of a longer text. */
@Pipe({ name: 'firstLines', standalone: true, pure: true })
export class FirstLinesPipe implements PipeTransform {
  transform(value: MaybeText, count = 1): string {
    return firstLines(value, count);
  }
}
/** Join lines into one, replacing breaks with a separator. */
@Pipe({ name: 'joinLines', standalone: true, pure: true })
export class JoinLinesPipe implements PipeTransform {
  transform(value: MaybeText, separator = ' '): string {
    return joinLines(value, separator);
  }
}
/** Plural of a regular English noun. */
@Pipe({ name: 'pluralizeWord', standalone: true, pure: true })
export class PluralizeWordPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return pluralizeWord(value);
  }
}
/** English possessive form of a name. */
@Pipe({ name: 'possessive', standalone: true, pure: true })
export class PossessivePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return possessive(value);
  }
}
/** Put "a" or "an" in front of an English word, judged by its first letter. */
@Pipe({ name: 'withArticle', standalone: true, pure: true })
export class WithArticlePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return withArticle(value);
  }
}
/** Acronym from the first letter of each word. */
@Pipe({ name: 'acronym', standalone: true, pure: true })
export class AcronymPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return acronym(value);
  }
}
/** Shift Latin letters along the alphabet; 13 gives ROT13. */
@Pipe({ name: 'shiftLetters', standalone: true, pure: true })
export class ShiftLettersPipe implements PipeTransform {
  transform(value: MaybeText, shift = 13): string {
    return shiftLetters(value, shift);
  }
}
/** Morse code for Latin letters and digits. */
@Pipe({ name: 'toMorseCode', standalone: true, pure: true })
export class ToMorseCodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return toMorseCode(value);
  }
}
/** Text from Morse code. */
@Pipe({ name: 'fromMorseCode', standalone: true, pure: true })
export class FromMorseCodePipe implements PipeTransform {
  transform(value: MaybeText): string {
    return fromMorseCode(value);
  }
}
/** Spell Latin letters with the NATO phonetic alphabet. */
@Pipe({ name: 'natoSpelling', standalone: true, pure: true })
export class NatoSpellingPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return natoSpelling(value);
  }
}
/** Single-character edits between two texts of up to 1,000 characters. */
@Pipe({ name: 'editDistanceTo', standalone: true, pure: true })
export class EditDistanceToPipe implements PipeTransform {
  transform(value: MaybeText, other: string): number | null {
    return editDistanceTo(value, other);
  }
}
/** Similarity of two short texts, from 0 to 100 percent. */
@Pipe({ name: 'similarityTo', standalone: true, pure: true })
export class SimilarityToPipe implements PipeTransform {
  transform(value: MaybeText, other: string): number | null {
    return similarityTo(value, other);
  }
}
/** Whether text contains other text, ignoring case by default. */
@Pipe({ name: 'containsText', standalone: true, pure: true })
export class ContainsTextPipe implements PipeTransform {
  transform(value: MaybeText, search: string, caseSensitive = false): boolean {
    return containsText(value, search, caseSensitive);
  }
}
/** Whether text reads the same backwards, ignoring case and punctuation. */
@Pipe({ name: 'isPalindrome', standalone: true, pure: true })
export class IsPalindromePipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isPalindrome(value);
  }
}
/** Whether text is empty or only whitespace; null counts as not blank text. */
@Pipe({ name: 'isBlank', standalone: true, pure: true })
export class IsBlankPipe implements PipeTransform {
  transform(value: MaybeText): boolean {
    return isBlank(value);
  }
}
/** Curly quotes, proper apostrophes, dashes and ellipses. */
@Pipe({ name: 'smartPunctuation', standalone: true, pure: true })
export class SmartPunctuationPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return smartPunctuation(value);
  }
}
/** Keep the last two words together so a heading never ends in a lone word. */
@Pipe({ name: 'preventOrphan', standalone: true, pure: true })
export class PreventOrphanPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return preventOrphan(value);
  }
}
/** Hide the middle of an email address. */
@Pipe({ name: 'maskEmail', standalone: true, pure: true })
export class MaskEmailPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return maskEmail(value);
  }
}
/** Show only the last four digits of a card number. */
@Pipe({ name: 'maskCardNumber', standalone: true, pure: true })
export class MaskCardNumberPipe implements PipeTransform {
  transform(value: MaybeText): string {
    return maskCardNumber(value);
  }
}
/** Fallback for empty or missing text. */
@Pipe({ name: 'fallbackText', standalone: true, pure: true })
export class FallbackTextPipe implements PipeTransform {
  transform(value: MaybeText, fallback = '—'): string {
    return fallbackText(value, fallback);
  }
}
/** Estimated speaking time in seconds. */
@Pipe({ name: 'speakingSeconds', standalone: true, pure: true })
export class SpeakingSecondsPipe implements PipeTransform {
  transform(value: MaybeText, wordsPerMinute = 130): number | null {
    return speakingSeconds(value, wordsPerMinute);
  }
}
/** Approximate syllables in English text. */
@Pipe({ name: 'syllableCount', standalone: true, pure: true })
export class SyllableCountPipe implements PipeTransform {
  transform(value: MaybeText): number | null {
    return syllableCount(value);
  }
}
/** Words with how often they appear, most frequent first, ignoring case. */
@Pipe({ name: 'wordFrequency', standalone: true, pure: true })
export class WordFrequencyPipe implements PipeTransform {
  transform(value: MaybeText, maximum = 10): { word: string; count: number }[] {
    return wordFrequency(value, maximum);
  }
}
