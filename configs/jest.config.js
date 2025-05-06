module.exports = {
    // Automatically clear mock calls and instances between every test
    clearMocks: true,
    preset: 'ts-jest/presets/js-with-ts',
    roots: ['<rootDir>/../'],
    testEnvironment: 'node',
    testMatch: ['**/*.test.*'],
    testTimeout: 5000,
};
