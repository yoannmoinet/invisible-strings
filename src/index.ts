import { DEFAULT_DICTIONARY } from './constants';
import { getDictionary, getReverseDictionary, toInvisible, fromInvisible } from './helpers';
import type { Dictionary, Factory } from './types';

/**
 * Factory function type for creating instances with a custom dictionary.
 * @param initialDictionary Optional initial dictionary to use for character mapping.
 * @returns The instance created.
 */
export const factory: Factory = function factory(initialDictionary?: Dictionary) {
    const dictionary = initialDictionary || getDictionary();
    const reverseDictionary = getReverseDictionary(dictionary);
    return {
        dictionary,
        toInvisible: (input: string) => toInvisible(dictionary, input),
        fromInvisible: (input: string) => fromInvisible(reverseDictionary, input),
        invisible: (strings: TemplateStringsArray, ...values: string[]) => {
            const raw = String.raw({ raw: strings }, ...values);
            return fromInvisible(reverseDictionary, raw);
        },
        visible: (strings: TemplateStringsArray, ...values: string[]) => {
            const raw = String.raw({ raw: strings }, ...values);
            return toInvisible(dictionary, raw);
        },
    };
};

/**
 * The default instance created with the default dictionary.
 * This instance can be used directly without needing to call the factory.
 */
export default factory(DEFAULT_DICTIONARY);

/**
 * Helper functions for character mapping and conversion.
 * These can be used independently of the factory or instance.
 */
export const helpers = {
    getDictionary,
    getReverseDictionary,
    toInvisible,
    fromInvisible,
};
