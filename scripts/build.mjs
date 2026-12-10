/**
 * Build the client bundle.
 *
 * The Harness loads a plugin's client half as a plain script that registers a
 * factory with `window.__ModuleLoader__`. So the output has to be:
 *
 *   - a single self-contained file (no sibling chunks — the loader serves one
 *     `client.js` per package and nothing else),
 *   - an IIFE, not an ES module,
 *   - and it must leave `require('react')` / `require('@deepseek-ai/...')`
 *     untouched: those resolve against the loader's own `require` argument at
 *     plugin start, not against anything we can bundle.
 *
 * `external` plus the fact that `require` is a parameter of the factory (a
 * local binding, not the free global) keeps esbuild from touching those calls.
 */

import { build } from 'esbuild';

const EXTERNAL = ['react', '@deepseek-ai/dsh-client-ui-primitives'];

/**
 * Fail loudly when the invariants above are violated, rather than shipping a
 * bundle that only breaks once a user loads it.
 *
 * esbuild reserves the identifier `require` and renames the factory parameter
 * to keep its own CommonJS shim from being shadowed, so the checks below match
 * any identifier calling into those specifiers instead of the literal name.
 */
function assertOutputFormat(source) {
  const callsWith = specifier =>
    new RegExp(`\\b[A-Za-z_$][\\w$]*\\("${specifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\)`).test(
      source,
    );

  const checks = [
    ['registers with the module loader', source.includes('window.__ModuleLoader__.load')],
    ['keeps a call into "react"', callsWith('react')],
    [
      'keeps a call into "@deepseek-ai/dsh-client-ui-primitives"',
      callsWith('@deepseek-ai/dsh-client-ui-primitives'),
    ],
    ["did not fall back to esbuild's __require shim", !source.includes('__require')],
    ['contains the palette', source.includes('#B34213') && source.includes('#E78A4E')],
    ['contains the width axis', source.includes('data-arixo-width')],
  ];
  const failed = checks.filter(([, ok]) => !ok).map(([label]) => label);
  if (failed.length > 0) {
    throw new Error(`client bundle invariants violated:\n  - ${failed.join('\n  - ')}`);
  }
}

await build({
  entryPoints: ['src/client.ts'],
  outfile: 'client.js',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2022',
  external: EXTERNAL,
  legalComments: 'inline',
  charset: 'utf8',
  // Deliberately unminified: the file is ~40 KB, ships inside the package, and
  // keeping it readable is worth more than the few KB minification would save.
  minify: false,
  logLevel: 'info',
});

const { readFile } = await import('node:fs/promises');
assertOutputFormat(await readFile('client.js', 'utf8'));
