// @ts-check

import commonjs from '@rollup/plugin-commonjs';
import esmShim from '@rollup/plugin-esm-shim';
import json from '@rollup/plugin-json';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import modulePackage from 'module';
import path from 'path';
import dts from 'rollup-plugin-dts';
import esbuild from 'rollup-plugin-esbuild';

import localPackageJson from '../package.json' with { type: 'json' };

/**
 * @typedef {{
 *      module: string;
 *      main: string;
 *      name: string;
 *      peerDependencies: Record<string,string>;
 *      dependencies: Record<string,string>
 * }} PackageJson
 * @typedef {import('rollup').InputPluginOption} InputPluginOption
 * @typedef {import('rollup').Plugin} Plugin
 * @typedef {import('rollup').RollupOptions} RollupOptions
 * @typedef {import('rollup').OutputOptions} OutputOptions
 */

/**
 * @param {PackageJson} packageJson
 * @param {RollupOptions} config
 * @returns {RollupOptions}
 */
export const bundle = (packageJson, config) => {
    const external = [
        // We never want to include Node.js built-in modules in the bundle.
        ...modulePackage.builtinModules,
    ];
    if (packageJson.peerDependencies) {
        // All peer dependencies are external dependencies.
        external.push(...Object.keys(packageJson.peerDependencies));
    }
    if (packageJson.dependencies) {
        // All dependencies are external dependencies.
        external.push(...Object.keys(packageJson.dependencies));
    }
    if (config.external && Array.isArray(config.external)) {
        // All external dependencies are external dependencies.
        external.push(.../** @type {Array<any>}  */ (config.external));
    }

    return {
        input: 'src/index.ts',
        ...config,
        external,
        onwarn(warning, warn) {
            // Ignore warnings about undefined `this`.
            if (warning.code === 'THIS_IS_UNDEFINED') {
                return;
            }
            warn(warning);
        },
        plugins: [
            json(),
            commonjs(),
            nodeResolve({ preferBuiltins: true }),
            ...(Array.isArray(config.plugins) ? config.plugins : []),
        ],
    };
};

/**
 * @param {PackageJson} packageJson
 * @param {Partial<OutputOptions>} overrides
 * @returns {OutputOptions}
 */
const getOutput = (packageJson, overrides = {}) => {
    const filename = overrides.format === 'esm' ? packageJson.module : packageJson.main;
    const plugins = [terser()];

    // Inject ESM shims to support __dirname and co.
    if (overrides.format === 'esm') {
        plugins.push(esmShim());
    }

    return {
        exports: 'named',
        sourcemap: true,
        entryFileNames: `[name]${path.extname(filename)}`,
        dir: path.dirname(filename),
        plugins,
        format: 'cjs',
        globals: {
            globalThis: 'window',
        },
        // No chunks.
        manualChunks: () => '[name]',
        ...overrides,
    };
};

/**
 * @param {PackageJson} packageJson
 * @returns {Promise<RollupOptions[]>}
 */
export const getDefaultBuildConfigs = async (packageJson) => {
    const configs = [
        // Main bundle.
        bundle(packageJson, {
            plugins: [esbuild()],
            input: {
                index: 'src/index.ts',
            },
            output: [
                getOutput(packageJson, { format: 'esm' }),
                getOutput(packageJson, { format: 'cjs' }),
            ],
        }),
        // Bundle type definitions.
        bundle(packageJson, {
            plugins: [dts()],
            output: {
                dir: 'dist/src',
            },
        }),
    ];
    return configs;
};

export default getDefaultBuildConfigs(/** @type {any} */ (localPackageJson));
