import { BASE_TOKENS } from './tokens';
import { applyRamp } from './ramp';
import { applyChart } from './chart';
import type { TokenMap } from './types';

/**
 * Assemble the full override table.
 *
 * Three layers, in order of authority:
 *   1. `--dsw-alias-*` role tokens (+ the hard-coded extras that live outside
 *      the alias layer: focus ring, shadows, thinking gradients)
 *   2. `--dsw-static-*` raw ramp, for plugins that reference it directly and
 *      for the `color-mix()` expressions the Harness derives from it
 *   3. `--color-*-500`, overriding the Tailwind palette a precompiled
 *      third-party bundle installs on `:root`
 *
 * Later layers only add keys, never replace an alias, so the table stays a
 * plain `Record<string, TokenPair>` that `theme.overrideTokens` accepts.
 */
export function buildTokens(): TokenMap {
  const tokens: TokenMap = { ...BASE_TOKENS };
  applyRamp(tokens);
  applyChart(tokens);
  return tokens;
}
