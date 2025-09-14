describe('Invisible String Helpers', () => {
    test.each([
        {
            description: 'a sentence with spaces',
            input: 'Hello World',
            expected: '⁭⁣⁠⁢⁡⁢⁠⁢⁡⁮⁠⁢⁡⁮⁠⁢⁢⁢⁠⁤⁣⁠⁮⁭⁠⁢⁢⁢⁠⁢⁢⁪⁠⁢⁡⁮⁠⁢⁡⁡',
        },
        {
            description: 'a pangram',
            input: 'The quick brown fox jumps over the lazy dog.',
            expected:
                '⁮⁪⁠⁢⁡⁪⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁤⁠⁢⁢⁭⁠⁢⁡⁫⁠⁯⁯⁠⁢⁡⁭⁠⁤⁣⁠⁯⁮⁠⁢⁢⁪⁠⁢⁢⁢⁠⁢⁢⁯⁠⁢⁢⁡⁠⁤⁣⁠⁢⁡⁣⁠⁢⁢⁢⁠⁢⁣⁡⁠⁤⁣⁠⁢⁡⁬⁠⁢⁢⁭⁠⁢⁡⁯⁠⁢⁢⁣⁠⁢⁢⁫⁠⁤⁣⁠⁢⁢⁢⁠⁢⁢⁮⁠⁢⁡⁢⁠⁢⁢⁪⁠⁤⁣⁠⁢⁢⁬⁠⁢⁡⁪⁠⁢⁡⁢⁠⁤⁣⁠⁢⁡⁮⁠⁯⁭⁠⁢⁣⁣⁠⁢⁣⁢⁠⁤⁣⁠⁢⁡⁡⁠⁢⁢⁢⁠⁢⁡⁤⁠⁪⁬',
        },
        {
            description: 'a string with special characters',
            input: 'Special chars: " # \n',
            expected: '⁮⁤⁠⁢⁢⁣⁠⁢⁡⁢⁠⁯⁯⁠⁢⁡⁫⁠⁯⁭⁠⁢⁡⁮⁠⁤⁣⁠⁯⁯⁠⁢⁡⁪⁠⁯⁭⁠⁢⁢⁪⁠⁢⁢⁫⁠⁫⁮⁠⁤⁣⁠⁤⁪⁠⁤⁣⁠⁤⁫⁠⁤⁣⁠⁢⁡',
        },
        {
            description: 'a numeric string',
            input: '0123456789',
            expected: '⁪⁮⁠⁪⁯⁠⁫⁡⁠⁫⁢⁠⁫⁣⁠⁫⁤⁠⁫⁪⁠⁫⁫⁠⁫⁬⁠⁫⁭',
        },
        {
            description: 'a string with symbols',
            input: '@!_+=-,.;:',
            expected: '⁬⁪⁠⁤⁤⁠⁯⁫⁠⁪⁤⁠⁬⁢⁠⁪⁫⁠⁪⁪⁠⁪⁬⁠⁫⁯⁠⁫⁮',
        },
        {
            description: 'a string with brackets and braces',
            input: '(test) [code] {sample}',
            expected:
                '⁪⁡⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁪⁢⁠⁤⁣⁠⁯⁢⁠⁯⁯⁠⁢⁢⁢⁠⁢⁡⁡⁠⁢⁡⁢⁠⁯⁤⁠⁤⁣⁠⁢⁣⁤⁠⁢⁢⁫⁠⁯⁭⁠⁢⁡⁯⁠⁢⁢⁣⁠⁢⁡⁮⁠⁢⁡⁢⁠⁢⁣⁫',
        },
        {
            description: 'a string with newlines and tabs',
            input: 'Line 1\nLine 2\tTabbed',
            expected: '⁭⁬⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁢⁠⁤⁣⁠⁪⁯⁠⁢⁡⁠⁭⁬⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁢⁠⁤⁣⁠⁫⁡⁠⁯⁠⁮⁪⁠⁯⁭⁠⁯⁮⁠⁯⁮⁠⁢⁡⁢⁠⁢⁡⁡',
        },
        {
            description: 'a more complex string',
            input: `Testing ${'test'} and ${'wat'} plus \n some ${1} \t new lines and stuffs.
This is a test string with some special characters: @!_+=-,.;éëì: and brackets (test) [code] {sample} and some numbers 0123456789.

Maybe even more new lines.`,
            expected:
                '⁮⁪⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁤⁠⁤⁣⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁯⁠⁯⁭⁠⁢⁢⁬⁠⁤⁣⁠⁢⁢⁣⁠⁢⁡⁮⁠⁢⁢⁭⁠⁢⁢⁫⁠⁤⁣⁠⁢⁡⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁢⁠⁢⁡⁯⁠⁢⁡⁢⁠⁤⁣⁠⁪⁯⁠⁤⁣⁠⁯⁠⁤⁣⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁯⁠⁤⁣⁠⁢⁡⁮⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁫⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁬⁠⁢⁢⁭⁠⁢⁡⁣⁠⁢⁡⁣⁠⁢⁢⁫⁠⁪⁬⁠⁢⁡⁠⁮⁪⁠⁢⁡⁪⁠⁢⁡⁫⁠⁢⁢⁫⁠⁤⁣⁠⁢⁡⁫⁠⁢⁢⁫⁠⁤⁣⁠⁯⁭⁠⁤⁣⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁬⁠⁢⁢⁪⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁤⁠⁤⁣⁠⁢⁢⁯⁠⁢⁡⁫⁠⁢⁢⁬⁠⁢⁡⁪⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁢⁠⁢⁡⁯⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁣⁠⁢⁡⁢⁠⁯⁯⁠⁢⁡⁫⁠⁯⁭⁠⁢⁡⁮⁠⁤⁣⁠⁯⁯⁠⁢⁡⁪⁠⁯⁭⁠⁢⁢⁪⁠⁯⁭⁠⁯⁯⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁪⁠⁢⁢⁫⁠⁫⁮⁠⁤⁣⁠⁬⁪⁠⁤⁤⁠⁯⁫⁠⁪⁤⁠⁬⁢⁠⁪⁫⁠⁪⁪⁠⁪⁬⁠⁫⁯⁠⁣⁤⁤⁠⁣⁤⁫⁠⁣⁤⁬⁠⁫⁮⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁯⁮⁠⁢⁢⁪⁠⁯⁭⁠⁯⁯⁠⁢⁡⁭⁠⁢⁡⁢⁠⁢⁢⁬⁠⁢⁢⁫⁠⁤⁣⁠⁪⁡⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁪⁢⁠⁤⁣⁠⁯⁢⁠⁯⁯⁠⁢⁢⁢⁠⁢⁡⁡⁠⁢⁡⁢⁠⁯⁤⁠⁤⁣⁠⁢⁣⁤⁠⁢⁢⁫⁠⁯⁭⁠⁢⁡⁯⁠⁢⁢⁣⁠⁢⁡⁮⁠⁢⁡⁢⁠⁢⁣⁫⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁢⁠⁢⁡⁯⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁡⁠⁢⁢⁭⁠⁢⁡⁯⁠⁯⁮⁠⁢⁡⁢⁠⁢⁢⁪⁠⁢⁢⁫⁠⁤⁣⁠⁪⁮⁠⁪⁯⁠⁫⁡⁠⁫⁢⁠⁫⁣⁠⁫⁤⁠⁫⁪⁠⁫⁫⁠⁫⁬⁠⁫⁭⁠⁪⁬⁠⁢⁡⁠⁢⁡⁠⁭⁭⁠⁯⁭⁠⁢⁣⁢⁠⁯⁮⁠⁢⁡⁢⁠⁤⁣⁠⁢⁡⁢⁠⁢⁢⁮⁠⁢⁡⁢⁠⁢⁢⁡⁠⁤⁣⁠⁢⁡⁯⁠⁢⁢⁢⁠⁢⁢⁪⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁯⁠⁤⁣⁠⁢⁡⁮⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁫⁠⁪⁬',
        },
    ])('Should encode and decode $description.', async ({ input, expected }) => {
        const invisibleStrings = await import('.');
        const { toInvisible, fromInvisible } = invisibleStrings.default;

        const invisible = toInvisible(input);
        const visible = fromInvisible(invisible);

        // The encoded string should match the expected invisible string
        expect(invisible).toBe(expected);

        // When decoded, it should match the original input
        expect(visible).toBe(input);
    });

    test('Should encode and decode with tagged template helpers.', async () => {
        const invisibleStrings = await import('.');
        const { invisible, visible } = invisibleStrings.default;

        const var1 = 'variable1';
        const var2 = 'variable2';
        const input = `Testing ${'test'} and ${'wat'} plus \n some ${1} \t new lines and stuffs using variables too ${var1} and ${var2}.
This is a test string with some special characters: @!_+=-,.;éëì: and brackets (test) [code] {sample} and some numbers 0123456789.

Maybe even more new lines.`;

        const invisibleString = invisible`${input}`;
        const visibleString = visible`${invisibleString}`;

        // The encoded string should match the expected invisible string
        expect(invisibleString).toBe(
            '⁮⁪⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁤⁠⁤⁣⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁯⁠⁯⁭⁠⁢⁢⁬⁠⁤⁣⁠⁢⁢⁣⁠⁢⁡⁮⁠⁢⁢⁭⁠⁢⁢⁫⁠⁤⁣⁠⁢⁡⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁢⁠⁢⁡⁯⁠⁢⁡⁢⁠⁤⁣⁠⁪⁯⁠⁤⁣⁠⁯⁠⁤⁣⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁯⁠⁤⁣⁠⁢⁡⁮⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁫⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁬⁠⁢⁢⁭⁠⁢⁡⁣⁠⁢⁡⁣⁠⁢⁢⁫⁠⁤⁣⁠⁢⁢⁭⁠⁢⁢⁫⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁤⁠⁤⁣⁠⁢⁢⁮⁠⁯⁭⁠⁢⁢⁪⁠⁢⁡⁫⁠⁯⁭⁠⁯⁮⁠⁢⁡⁮⁠⁢⁡⁢⁠⁢⁢⁫⁠⁤⁣⁠⁢⁢⁬⁠⁢⁢⁢⁠⁢⁢⁢⁠⁤⁣⁠⁢⁢⁮⁠⁯⁭⁠⁢⁢⁪⁠⁢⁡⁫⁠⁯⁭⁠⁯⁮⁠⁢⁡⁮⁠⁢⁡⁢⁠⁪⁯⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁮⁠⁯⁭⁠⁢⁢⁪⁠⁢⁡⁫⁠⁯⁭⁠⁯⁮⁠⁢⁡⁮⁠⁢⁡⁢⁠⁫⁡⁠⁪⁬⁠⁢⁡⁠⁮⁪⁠⁢⁡⁪⁠⁢⁡⁫⁠⁢⁢⁫⁠⁤⁣⁠⁢⁡⁫⁠⁢⁢⁫⁠⁤⁣⁠⁯⁭⁠⁤⁣⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁬⁠⁢⁢⁪⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁤⁠⁤⁣⁠⁢⁢⁯⁠⁢⁡⁫⁠⁢⁢⁬⁠⁢⁡⁪⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁢⁠⁢⁡⁯⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁣⁠⁢⁡⁢⁠⁯⁯⁠⁢⁡⁫⁠⁯⁭⁠⁢⁡⁮⁠⁤⁣⁠⁯⁯⁠⁢⁡⁪⁠⁯⁭⁠⁢⁢⁪⁠⁯⁭⁠⁯⁯⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁪⁠⁢⁢⁫⁠⁫⁮⁠⁤⁣⁠⁬⁪⁠⁤⁤⁠⁯⁫⁠⁪⁤⁠⁬⁢⁠⁪⁫⁠⁪⁪⁠⁪⁬⁠⁫⁯⁠⁣⁤⁤⁠⁣⁤⁫⁠⁣⁤⁬⁠⁫⁮⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁯⁮⁠⁢⁢⁪⁠⁯⁭⁠⁯⁯⁠⁢⁡⁭⁠⁢⁡⁢⁠⁢⁢⁬⁠⁢⁢⁫⁠⁤⁣⁠⁪⁡⁠⁢⁢⁬⁠⁢⁡⁢⁠⁢⁢⁫⁠⁢⁢⁬⁠⁪⁢⁠⁤⁣⁠⁯⁢⁠⁯⁯⁠⁢⁢⁢⁠⁢⁡⁡⁠⁢⁡⁢⁠⁯⁤⁠⁤⁣⁠⁢⁣⁤⁠⁢⁢⁫⁠⁯⁭⁠⁢⁡⁯⁠⁢⁢⁣⁠⁢⁡⁮⁠⁢⁡⁢⁠⁢⁣⁫⁠⁤⁣⁠⁯⁭⁠⁢⁢⁡⁠⁢⁡⁡⁠⁤⁣⁠⁢⁢⁫⁠⁢⁢⁢⁠⁢⁡⁯⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁡⁠⁢⁢⁭⁠⁢⁡⁯⁠⁯⁮⁠⁢⁡⁢⁠⁢⁢⁪⁠⁢⁢⁫⁠⁤⁣⁠⁪⁮⁠⁪⁯⁠⁫⁡⁠⁫⁢⁠⁫⁣⁠⁫⁤⁠⁫⁪⁠⁫⁫⁠⁫⁬⁠⁫⁭⁠⁪⁬⁠⁢⁡⁠⁢⁡⁠⁭⁭⁠⁯⁭⁠⁢⁣⁢⁠⁯⁮⁠⁢⁡⁢⁠⁤⁣⁠⁢⁡⁢⁠⁢⁢⁮⁠⁢⁡⁢⁠⁢⁢⁡⁠⁤⁣⁠⁢⁡⁯⁠⁢⁢⁢⁠⁢⁢⁪⁠⁢⁡⁢⁠⁤⁣⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁯⁠⁤⁣⁠⁢⁡⁮⁠⁢⁡⁫⁠⁢⁢⁡⁠⁢⁡⁢⁠⁢⁢⁫⁠⁪⁬',
        );

        // When decoded, it should match the original input
        expect(visibleString).toBe(input);
    });

    test('Should access helper functions through the main export', async () => {
        const invisibleStrings = await import('.');

        // Check that all helper functions are exported
        expect(typeof invisibleStrings.helpers).toBe('object');
        expect(typeof invisibleStrings.helpers.getDictionary).toBe('function');
        expect(typeof invisibleStrings.helpers.getReverseDictionary).toBe('function');
        expect(typeof invisibleStrings.helpers.toInvisible).toBe('function');
        expect(typeof invisibleStrings.helpers.fromInvisible).toBe('function');
    });
});
