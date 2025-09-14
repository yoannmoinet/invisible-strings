# Contributing to Invisible Strings

Thank you for your interest in contributing to Invisible Strings! This document provides guidelines and instructions for contributing to the project.

## Development Setup

1. Clone the repository:
```bash
git clone https://github.com/yoannmoinet/invisible-strings.git
cd invisible-strings
```

2. Install dependencies:
```bash
yarn install
```

3. Build the project:
```bash
yarn build
```

## Available Scripts

The project includes several scripts to help with development:

- `yarn build` - Builds the library for production
- `yarn clean` - Removes the dist directory
- `yarn format` - Formats code using ESLint and Prettier
- `yarn lint` - Lints the code using ESLint
- `yarn test` - Runs the test suite
- `yarn typecheck` - Runs TypeScript type checking

## Project Structure

- `src/` - Source files
  - `index.ts` - Main library entry point
  - `helpers.ts` - Core helper functions for encoding/decoding
  - `constants.ts` - Constants used throughout the library
  - `types.ts` - TypeScript type definitions
  - `index.test.ts` - Tests for the main API
  - `helpers.test.ts` - Tests for the helper functions
- `configs/` - Configuration files for build tools
- `dist/` - Compiled output (generated during build)

## Helper Functions

The library includes several helper functions in the `helpers.ts` module that can be used independently or accessed through the main API via the `helpers` property. Here's a detailed explanation of each:

### `shuffleArray(array: string[]): string[]`

This function creates a randomly shuffled copy of the input array.

```typescript
/**
 * Shuffles an array of strings.
 * @param array The array to shuffle
 * @returns A new shuffled array
 */
export function shuffleArray(array: string[]): string[] {
    return [...array].sort(() => Math.random() - 0.5);
}
```

Note: This implementation uses a simple randomization method that's suitable for non-cryptographic applications.

### `getDictionary(): Dictionary`

Generates a random dictionary that maps standard characters to invisible Unicode characters.

```typescript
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
```

The function works by:
1. Creating a shuffled array of invisible Unicode characters
2. For each standard character, getting its Unicode code point
3. Converting each digit of the code point to a corresponding invisible character
4. Storing the mapping in a Map object

### `getReverseDictionary(dictionary: Dictionary): Dictionary`

Creates a reverse mapping of the provided dictionary, allowing for decoding.

```typescript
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
```

This function flips the key-value pairs in the dictionary to convert from invisible characters back to standard characters.

### `toInvisible(dictionary: Dictionary, input: string): string`

Converts a normal string into invisible characters using the provided dictionary.

```typescript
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
```

The function:
1. Splits the input string into individual characters
2. Maps each character to its invisible counterpart using the dictionary
3. Joins the invisible characters with a delimiter

### `fromInvisible(reverseDictionary: Dictionary, input: string): string`

Converts invisible characters back to normal text.

```typescript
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
```

The function:
1. Splits the input string by the delimiter
2. Maps each invisible character sequence back to its original character
3. Handles cases where characters aren't in the dictionary
4. Joins the decoded characters into a string

## Constants

The `constants.ts` file contains various constants used by the library:

- `INVISIBLE_NUMBERS` - A tuple of 10 invisible Unicode characters used for encoding
- `STANDARD_CHARS` - An array of standard characters that can be encoded
- `DELIMITER` - An invisible character used to separate encoded characters
- `BEGIN` and `END` - Characters that can be used to mark the start and end of an encoded string
- `UNKNOWN_INVISIBLE` - Used when a character can't be encoded
- `UNKNOWN_CHARACTER` - Used when a character can't be decoded

## Types

The `types.ts` file contains TypeScript type definitions:

```typescript
/**
 * Type tuples more precisely.
 * This is used to define the length of the tuple.
 * @param TItem The type of the items in the tuple
 * @param TLength The length of the tuple
 * @returns A tuple of the specified length
 */
export type Tuple<TItem, TLength extends number> = [TItem, ...TItem[]] & { length: TLength };

/**
 * Type for character mappings.
 */
export type Dictionary = Map<string, { translation: string; code: number }>;
```

## Pull Requests

When submitting a pull request:

1. Update the tests to cover your changes
2. Ensure all tests pass (`yarn test`)
3. Update documentation if necessary
4. Follow the existing code style

## Testing

The library uses Jest for testing. You can run tests with:

```bash
yarn test
```

Look at `index.test.ts` for examples of how to test your changes.

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.
