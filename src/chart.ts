import type { TokenMap, TokenPair } from './types';
import { t } from './palette';

/* ------------------------------------------- third-party chart palette */

// The `dsh-context` panel is a precompiled Tailwind v4 bundle that ships its
// OWN `:root { --color-*-500: oklch(...) }` palette, so its donut / stacked
// bars / timeline ignore every `--dsw-*` token and paint stock Tailwind
// violet-blue-cyan onto the warm page. It declares those vars on `:root`
// (html) only, and the Harness writes tokens onto `body`, so a body-level
// override wins for the whole subtree — no `!important` needed.
//
// These are not UI accents, they are chart categories, and a 7-way donut
// needs more hue separation than an accent palette can carry. So this is a
// deliberately desaturated "chart ramp" in the same temperature as the
// pages: warm greys, olive, ochre, muted plum — no cold saturation.
const CHART: Record<string, TokenPair> = {
  red: t('#BB2A28', '#EA6962'),
  orange: t('#CB4B16', '#E78A4E'),
  amber: t('#806300', '#D8A657'),
  green: t('#5D6B00', '#A9B665'),
  teal: t('#1E706A', '#89B482'),
  // Blue carries the largest single band in the context timeline, so it has
  // to be the *warmest* cool hue we own, not a slate. Gruvbox Material's
  // aqua (#7DAEA3) is exactly that: readable as "blue" against the olive
  // and ochre series, but it sits in the same temperature as the page.
  blue: t('#3A7A74', '#7DAEA3'),
  indigo: t('#7B8687', '#9C8E75'),
  violet: t('#8A5470', '#C98FA6'),
  purple: t('#8A5470', '#C98FA6'),
  pink: t('#A34A6B', '#D3869B'),
  slate: t('#8A9490', '#9C8E75'),
  neutral: t('#9EA49F', '#8A7D66'),
  gray: t('#B9B7AB', '#8A7D66'),
};

/** Fold the chart ramp into the token table as Tailwind's `--color-*` scale. */
export function applyChart(target: TokenMap): void {
  for (const [hue, pair] of Object.entries(CHART)) {
    target[`--color-${hue}-500`] = pair;
  }
  const slate = CHART.slate;
  const gray = CHART.gray;
  if (slate !== undefined) target['--color-slate-400'] = slate;
  if (gray !== undefined) target['--color-gray-400'] = gray;
}
