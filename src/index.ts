import {
    DELIMITER,
    STANDARD_CHARS,
    UNKNOWN_CHARACTER,
    UNKNOWN_INVISIBLE,
    invisibleAlphabet,
    reverseAlphabet,
} from './constants';

/**
 * Converts a normal string into a string of invisible characters
 * @param input The string to be converted
 * @returns String with characters converted to invisible Unicode characters
 */
export function toInvisible(input: string): string {
    return input
        .split('')
        .map((char) => invisibleAlphabet.get(char)?.translation || UNKNOWN_INVISIBLE)
        .join(DELIMITER);
}

/**
 * Converts a string of invisible characters back to a normal string
 * @param input The string of invisible characters to convert back
 * @returns The decoded normal string
 */
export function fromInvisible(input: string): string {
    return input
        .split(DELIMITER)
        .map((char) => {
            const translation = reverseAlphabet.get(char);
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

/**
 * Tagged template string helper to convert a string into invisible characters
 * @param strings The template string parts
 * @param values The values to be interpolated into the template string
 * @returns String with characters converted to invisible Unicode characters
 */
export function invisible(strings: TemplateStringsArray, ...values: string[]) {
    const raw = String.raw({ raw: strings }, ...values);
    return toInvisible(raw);
}

/**
 * Tagged template string helper to convert invisible characters back to a normal string
 * @param strings The template string parts
 * @param values The values to be interpolated into the template string
 * @returns The decoded normal string
 */
export function visible(strings: TemplateStringsArray, ...values: string[]) {
    const raw = String.raw({ raw: strings }, ...values);
    return fromInvisible(raw);
}
