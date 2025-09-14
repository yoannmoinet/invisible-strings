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

import type { Dictionary, Tuple } from './types';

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

// A default dictionary that can be used in tests and with the default export.
export const DEFAULT_DICTIONARY: Dictionary = new Map(
    Object.entries({
        '0': {
            translation: '⁭⁣',
            code: 48,
        },
        '1': {
            translation: '⁭⁪',
            code: 49,
        },
        '2': {
            translation: '⁯⁡',
            code: 50,
        },
        '3': {
            translation: '⁯⁢',
            code: 51,
        },
        '4': {
            translation: '⁯⁤',
            code: 52,
        },
        '5': {
            translation: '⁯⁮',
            code: 53,
        },
        '6': {
            translation: '⁯⁭',
            code: 54,
        },
        '7': {
            translation: '⁯⁯',
            code: 55,
        },
        '8': {
            translation: '⁯⁫',
            code: 56,
        },
        '9': {
            translation: '⁯⁬',
            code: 57,
        },
        a: {
            translation: '⁪⁬',
            code: 97,
        },
        b: {
            translation: '⁪⁣',
            code: 98,
        },
        c: {
            translation: '⁪⁪',
            code: 99,
        },
        d: {
            translation: '⁢⁡⁡',
            code: 100,
        },
        e: {
            translation: '⁢⁡⁢',
            code: 101,
        },
        f: {
            translation: '⁢⁡⁤',
            code: 102,
        },
        g: {
            translation: '⁢⁡⁮',
            code: 103,
        },
        h: {
            translation: '⁢⁡⁭',
            code: 104,
        },
        i: {
            translation: '⁢⁡⁯',
            code: 105,
        },
        j: {
            translation: '⁢⁡⁫',
            code: 106,
        },
        k: {
            translation: '⁢⁡⁬',
            code: 107,
        },
        l: {
            translation: '⁢⁡⁣',
            code: 108,
        },
        m: {
            translation: '⁢⁡⁪',
            code: 109,
        },
        n: {
            translation: '⁢⁢⁡',
            code: 110,
        },
        o: {
            translation: '⁢⁢⁢',
            code: 111,
        },
        p: {
            translation: '⁢⁢⁤',
            code: 112,
        },
        q: {
            translation: '⁢⁢⁮',
            code: 113,
        },
        r: {
            translation: '⁢⁢⁭',
            code: 114,
        },
        s: {
            translation: '⁢⁢⁯',
            code: 115,
        },
        t: {
            translation: '⁢⁢⁫',
            code: 116,
        },
        u: {
            translation: '⁢⁢⁬',
            code: 117,
        },
        v: {
            translation: '⁢⁢⁣',
            code: 118,
        },
        w: {
            translation: '⁢⁢⁪',
            code: 119,
        },
        x: {
            translation: '⁢⁤⁡',
            code: 120,
        },
        y: {
            translation: '⁢⁤⁢',
            code: 121,
        },
        z: {
            translation: '⁢⁤⁤',
            code: 122,
        },
        A: {
            translation: '⁫⁯',
            code: 65,
        },
        B: {
            translation: '⁫⁫',
            code: 66,
        },
        C: {
            translation: '⁫⁬',
            code: 67,
        },
        D: {
            translation: '⁫⁣',
            code: 68,
        },
        E: {
            translation: '⁫⁪',
            code: 69,
        },
        F: {
            translation: '⁬⁡',
            code: 70,
        },
        G: {
            translation: '⁬⁢',
            code: 71,
        },
        H: {
            translation: '⁬⁤',
            code: 72,
        },
        I: {
            translation: '⁬⁮',
            code: 73,
        },
        J: {
            translation: '⁬⁭',
            code: 74,
        },
        K: {
            translation: '⁬⁯',
            code: 75,
        },
        L: {
            translation: '⁬⁫',
            code: 76,
        },
        M: {
            translation: '⁬⁬',
            code: 77,
        },
        N: {
            translation: '⁬⁣',
            code: 78,
        },
        O: {
            translation: '⁬⁪',
            code: 79,
        },
        P: {
            translation: '⁣⁡',
            code: 80,
        },
        Q: {
            translation: '⁣⁢',
            code: 81,
        },
        R: {
            translation: '⁣⁤',
            code: 82,
        },
        S: {
            translation: '⁣⁮',
            code: 83,
        },
        T: {
            translation: '⁣⁭',
            code: 84,
        },
        U: {
            translation: '⁣⁯',
            code: 85,
        },
        V: {
            translation: '⁣⁫',
            code: 86,
        },
        W: {
            translation: '⁣⁬',
            code: 87,
        },
        X: {
            translation: '⁣⁣',
            code: 88,
        },
        Y: {
            translation: '⁣⁪',
            code: 89,
        },
        Z: {
            translation: '⁪⁡',
            code: 90,
        },
        ' ': {
            translation: '⁮⁤',
            code: 32,
        },
        '!': {
            translation: '⁮⁮',
            code: 33,
        },
        '"': {
            translation: '⁮⁭',
            code: 34,
        },
        '#': {
            translation: '⁮⁯',
            code: 35,
        },
        $: {
            translation: '⁮⁫',
            code: 36,
        },
        '%': {
            translation: '⁮⁬',
            code: 37,
        },
        '&': {
            translation: '⁮⁣',
            code: 38,
        },
        "'": {
            translation: '⁮⁪',
            code: 39,
        },
        '(': {
            translation: '⁭⁡',
            code: 40,
        },
        ')': {
            translation: '⁭⁢',
            code: 41,
        },
        '*': {
            translation: '⁭⁤',
            code: 42,
        },
        '+': {
            translation: '⁭⁮',
            code: 43,
        },
        ',': {
            translation: '⁭⁭',
            code: 44,
        },
        '-': {
            translation: '⁭⁯',
            code: 45,
        },
        '.': {
            translation: '⁭⁫',
            code: 46,
        },
        '/': {
            translation: '⁭⁬',
            code: 47,
        },
        ':': {
            translation: '⁯⁣',
            code: 58,
        },
        ';': {
            translation: '⁯⁪',
            code: 59,
        },
        '<': {
            translation: '⁫⁡',
            code: 60,
        },
        '=': {
            translation: '⁫⁢',
            code: 61,
        },
        '>': {
            translation: '⁫⁤',
            code: 62,
        },
        '?': {
            translation: '⁫⁮',
            code: 63,
        },
        '@': {
            translation: '⁫⁭',
            code: 64,
        },
        '[': {
            translation: '⁪⁢',
            code: 91,
        },
        '\\': {
            translation: '⁪⁤',
            code: 92,
        },
        ']': {
            translation: '⁪⁮',
            code: 93,
        },
        '^': {
            translation: '⁪⁭',
            code: 94,
        },
        _: {
            translation: '⁪⁯',
            code: 95,
        },
        '`': {
            translation: '⁪⁫',
            code: 96,
        },
        '{': {
            translation: '⁢⁤⁮',
            code: 123,
        },
        '|': {
            translation: '⁢⁤⁭',
            code: 124,
        },
        '}': {
            translation: '⁢⁤⁯',
            code: 125,
        },
        '~': {
            translation: '⁢⁤⁫',
            code: 126,
        },
        '\n': {
            translation: '⁢⁡',
            code: 10,
        },
        '\t': {
            translation: '⁪',
            code: 9,
        },
        '\r': {
            translation: '⁢⁮',
            code: 13,
        },
        é: {
            translation: '⁤⁮⁮',
            code: 233,
        },
        ë: {
            translation: '⁤⁮⁯',
            code: 235,
        },
        ì: {
            translation: '⁤⁮⁫',
            code: 236,
        },
        á: {
            translation: '⁤⁤⁯',
            code: 225,
        },
        à: {
            translation: '⁤⁤⁭',
            code: 224,
        },
        â: {
            translation: '⁤⁤⁫',
            code: 226,
        },
        ä: {
            translation: '⁤⁤⁣',
            code: 228,
        },
        å: {
            translation: '⁤⁤⁪',
            code: 229,
        },
        æ: {
            translation: '⁤⁮⁡',
            code: 230,
        },
        ç: {
            translation: '⁤⁮⁢',
            code: 231,
        },
        ê: {
            translation: '⁤⁮⁭',
            code: 234,
        },
        í: {
            translation: '⁤⁮⁬',
            code: 237,
        },
        î: {
            translation: '⁤⁮⁣',
            code: 238,
        },
        ï: {
            translation: '⁤⁮⁪',
            code: 239,
        },
        ð: {
            translation: '⁤⁭⁡',
            code: 240,
        },
        ñ: {
            translation: '⁤⁭⁢',
            code: 241,
        },
        ò: {
            translation: '⁤⁭⁤',
            code: 242,
        },
        ó: {
            translation: '⁤⁭⁮',
            code: 243,
        },
        ô: {
            translation: '⁤⁭⁭',
            code: 244,
        },
        õ: {
            translation: '⁤⁭⁯',
            code: 245,
        },
        ö: {
            translation: '⁤⁭⁫',
            code: 246,
        },
    }),
);
