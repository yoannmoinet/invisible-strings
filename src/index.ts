import {
    DELIMITER,
    INVISIBLE_NUMBERS,
    STANDARD_CHARS,
    UNKNOWN_CHARACTER,
    UNKNOWN_INVISIBLE,
} from './constants';
import type { Dictionary } from './types';

/**
 * Shuffles an array of strings.
 * @param array The array to shuffle
 * @returns A new shuffled array
 */
export function shuffleArray(array: string[]): string[] {
    return [...array].sort(() => Math.random() - 0.5);
}

/**
 * Get a random dictionary.
 * @returns A map of characters from/to invisible characters.
 */
export function getDictionary(): Dictionary {
    const toInvisibleMapping: Dictionary = new Map();
    const reference = shuffleArray(INVISIBLE_NUMBERS);
    for (const char of STANDARD_CHARS) {
        // Decompose the standard character into its invisible counterpart.
        const code = char.charCodeAt(0);
        toInvisibleMapping.set(char, {
            translation: code
                .toString()
                .split('')
                .map((digit) => reference[Number(digit)])
                .join(''),
            code,
        });
    }

    return toInvisibleMapping;
}

/**
 * Reverses the character mapping dictionary.
 * @param dictionary The character mapping dictionary to reverse
 * @returns A new dictionary with the translations and codes reversed
 */
export function getReverseDictionary(dictionary: Dictionary): Dictionary {
    const reversedMapping: Dictionary = new Map();
    for (const [char, { translation, code }] of dictionary.entries()) {
        reversedMapping.set(translation, { translation: char, code });
    }
    return reversedMapping;
}

/**
 * Converts a normal string into a string of invisible characters
 * @param input The string to be converted
 * @returns String with characters converted to invisible Unicode characters
 */
export function toInvisible(dictionary: Dictionary, input: string): string {
    return input
        .split('')
        .map((char) => dictionary.get(char)?.translation || UNKNOWN_INVISIBLE)
        .join(DELIMITER);
}

/**
 * Converts a string of invisible characters back to a normal string
 * @param input The string of invisible characters to convert back
 * @returns The decoded normal string
 */
export function fromInvisible(reverseDictionary: Dictionary, input: string): string {
    return input
        .split(DELIMITER)
        .map((char) => {
            const translation = reverseDictionary.get(char);
            // We may have a non invisible part of the string.
            if (!translation) {
                if (char.length) {
                    const newString = char
                        .split('')
                        .map((c) => {
                            if (STANDARD_CHARS.includes(c)) {
                                return c;
                            }
                        })
                        .join('');
                    // If we were able to find a standard characters, we return them.
                    return newString.length ? newString : UNKNOWN_CHARACTER;
                }
                return UNKNOWN_CHARACTER;
            }
            return translation.translation;
        })
        .join('');
}

export default function defaultExport(initialDictionary?: Dictionary) {
    const dictionary = initialDictionary || getDictionary();
    const reverseDictionary = getReverseDictionary(dictionary);
    return {
        
        dictionary,
        toInvisible: (input: string) => toInvisible(dictionary, input),
        fromInvisible: (input: string) => fromInvisible(reverseDictionary, input),
        /**
         * Tagged template string helper to convert a string into invisible characters
         * @param strings The template string parts
         * @param values The values to be interpolated into the template string
         * @returns String with characters converted to invisible Unicode characters
         */
        invisible: (strings: TemplateStringsArray, ...values: string[]) => {
            const raw = String.raw({ raw: strings }, ...values);
            return fromInvisible(reverseDictionary, raw);
        },
        /**
         * Tagged template string helper to convert invisible characters back to a normal string
         * @param strings The template string parts
         * @param values The values to be interpolated into the template string
         * @returns The decoded normal string
         */
        visible: (strings: TemplateStringsArray, ...values: string[]) => {
            const raw = String.raw({ raw: strings }, ...values);
            return toInvisible(dictionary, raw);
        },
    };
}
