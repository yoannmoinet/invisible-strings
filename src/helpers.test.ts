import { STANDARD_CHARS } from './constants';
import {
    getDictionary,
    getReverseDictionary,
    toInvisible,
    fromInvisible,
    shuffleArray,
} from './helpers';

describe('Helper Functions', () => {
    test('shuffleArray should return a shuffled copy of the input array', () => {
        const array = ['a', 'b', 'c', 'd', 'e'];
        const shuffled = shuffleArray(array);

        // The shuffled array should have the same length as the original
        expect(shuffled.length).toBe(array.length);

        // The shuffled array should contain all the elements from the original
        array.forEach((item) => {
            expect(shuffled).toContain(item);
        });

        // Note: There's a small chance the shuffled array could be the same as the original
        // by random chance, but it's extremely unlikely with sufficient elements.
    });

    test('getDictionary should create a valid mapping for all standard characters', () => {
        const dictionary = getDictionary();

        // Each standard character should have a mapping
        STANDARD_CHARS.forEach((char) => {
            expect(dictionary.has(char)).toBeTruthy();

            const mapping = dictionary.get(char);
            expect(mapping).toBeDefined();
            expect(typeof mapping?.translation).toBe('string');
            expect(typeof mapping?.code).toBe('number');
            expect(mapping?.code).toBe(char.charCodeAt(0));
        });
    });

    test('getReverseDictionary should reverse a dictionary mapping', () => {
        const dictionary = getDictionary();
        const reversed = getReverseDictionary(dictionary);

        // Check a few entries to ensure the mapping is reversed correctly
        for (const [char, { translation }] of dictionary.entries()) {
            const reversedEntry = reversed.get(translation);
            expect(reversedEntry).toBeDefined();
            expect(reversedEntry?.translation).toBe(char);
        }
    });

    test('toInvisible and fromInvisible should be inverse operations', () => {
        const dictionary = getDictionary();
        const reverseDictionary = getReverseDictionary(dictionary);

        const testStrings = [
            'Hello World',
            'Special chars: " # \n',
            '0123456789',
            '@!_+=-,.;:',
            '(test) [code] {sample}',
        ];

        for (const testString of testStrings) {
            const invisible = toInvisible(dictionary, testString);
            const visible = fromInvisible(reverseDictionary, invisible);

            // Converting to invisible and back should yield the original string
            expect(visible).toBe(testString);
        }
    });
});
