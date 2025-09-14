import { DEFAULT_DICTIONARY } from './constants';
import { getDictionary, getReverseDictionary, toInvisible, fromInvisible } from './helpers';
import type { Dictionary } from './types';

function factory(initialDictionary?: Dictionary) {
    const dictionary = initialDictionary || getDictionary();
    const reverseDictionary = getReverseDictionary(dictionary);
    return {
        /**
         * The dictionary used for character mapping in this instance.
         * @type {Dictionary}
         */
        dictionary,
        /**
         * Converts a normal string into a string of invisible characters
         * @param input The string to be converted
         * @returns String with characters converted to invisible Unicode characters
         */
        toInvisible: (input: string) => toInvisible(dictionary, input),
        /**
         * Converts a string of invisible characters back to a normal string
         * @param input The string of invisible characters to convert back
         * @returns The decoded normal string
         */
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

/**
 * Export the factory function, a default instance and helper functions.
 * @type {typeof factory & ReturnType<typeof factory> & { helpers: typeof import('./helpers') }}
 */
export default Object.assign(
    {},
    // Factory function to create a new instance with a custom dictionary.
    factory,
    // Default instance using the default dictionary.
    factory(DEFAULT_DICTIONARY),
    // Re-exporting the helper function for convenience.
    {
        helpers: {
            getDictionary,
            getReverseDictionary,
            toInvisible,
            fromInvisible,
        },
    },
);
