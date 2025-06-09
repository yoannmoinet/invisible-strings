/**
 * List of characters flagged by eslint's 'no-irregular-whitespace' rule.
 * cf. https://eslint.org/docs/latest/rules/no-irregular-whitespace#rule-details

\u000B - Line Tabulation (\v) - <VT>
\u000C - Form Feed (\f) - <FF>
\u00A0 - No-Break Space - <NBSP>
\u0085 - Next Line - <NEL>
\u1680 - Ogham Space Mark - <OGSP>
\u180E - Mongolian Vowel Separator - <MVS>
\ufeff - Zero Width No-Break Space - <BOM>
\u2000 - En Quad - <NQSP>
\u2001 - Em Quad - <MQSP>
\u2002 - En Space - <ENSP>
\u2003 - Em Space - <EMSP>
\u2004 - Three-Per-Em - <THPMSP> - <3/MSP>
\u2005 - Four-Per-Em - <FPMSP> - <4/MSP>
\u2006 - Six-Per-Em - <SPMSP> - <6/MSP>
\u2007 - Figure Space - <FSP>
\u2008 - Punctuation Space - <PUNCSP>
\u2009 - Thin Space - <THSP>
\u200A - Hair Space - <HSP>
\u200B - Zero Width Space - <ZWSP>
\u2028 - Line Separator - <LS> - <LSEP>
\u2029 - Paragraph Separator - <PS> - <PSEP>
\u202F - Narrow No-Break Space - <NNBSP>
\u205f - Medium Mathematical Space - <MMSP>
\u3000 - Ideographic Space - <IDSP>

 */

import type { Tuple } from './types';

/**
 * Remaining list of invisible characters.
 * These are not useable for encoding.
 */
export const REMAINING_INVISIBLE_CHARS: string[] = [
    // These two are flagged by eslint's 'no-irregular-whitespace' rule.
    // cf. https://eslint.org/docs/latest/rules/no-irregular-whitespace#rule-details
    '\u180E',
    '\u200B',
    // This one is lost when copy/pasted.
    '\uFEFF',
    // After this point, the characters are displayed in VSCode with and without the "Invisible Characters" setting.
    '\u200E',
    '\u200F',
    '\u2066',
    '\u2067',
    '\u2068',
    '\u2069',
] as const;
/**
 * Invisible character used to separate encoded characters.
 * This is used to separate the invisible characters from each other.
 */
export const DELIMITER = '\u2060' as const;
/**
 * Invisible character used to mark the start of an encoded string.
 */
export const BEGIN = '\u200C' as const;
/**
 * Invisible character used to mark the end of an encoded string.
 */
export const END = '\u200D' as const;

/**
 * Unknown invisible character.
 * This is used when we can't find an invisible character.
 */
export const UNKNOWN_INVISIBLE = '\u180E' as const;
/**
 * Unknown character.
 * This is used when we can't find a standard character.
 */
export const UNKNOWN_CHARACTER = '¿' as const;

// Must be exactly 10, because we use this to encode charCode [0-9]+.
export const INVISIBLE_NUMBERS: Tuple<string, 10> = [
    '\u2061',
    '\u2062',
    '\u2063',
    '\u2064',
    '\u206A',
    '\u206B',
    '\u206C',
    '\u206D',
    '\u206E',
    '\u206F',
] as const;

// List of the standard characters.
export const STANDARD_CHARS: string[] = [
    'a',
    'b',
    'c',
    'd',
    'e',
    'f',
    'g',
    'h',
    'i',
    'j',
    'k',
    'l',
    'm',
    'n',
    'o',
    'p',
    'q',
    'r',
    's',
    't',
    'u',
    'v',
    'w',
    'x',
    'y',
    'z',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    ' ',
    '!',
    '"',
    '#',
    '$',
    '%',
    '&',
    "'",
    '(',
    ')',
    '*',
    '+',
    ',',
    '-',
    '.',
    '/',
    ':',
    ';',
    '<',
    '=',
    '>',
    '?',
    '@',
    '[',
    '\\',
    ']',
    '^',
    '_',
    '`',
    '{',
    '|',
    '}',
    '~',
    '\n',
    '\t',
    '\r',
    'é',
    'ë',
    'ì',
    'á',
    'à',
    'â',
    'ä',
    'å',
    'æ',
    'ç',
    'ê',
    'ë',
    'ì',
    'í',
    'î',
    'ï',
    'ð',
    'ñ',
    'ò',
    'ó',
    'ô',
    'õ',
    'ö',
] as const;
