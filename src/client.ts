/**
 * Arixo — Solarized Light / Gruvbox Material for DeepSeek Harness.
 *
 * The whole palette is delivered as one `theme.overrideTokens()` layer with a
 * `{ light, dark }` pair per token, so the built-in Light / Dark / System
 * preference keeps working and BOTH palettes are replaced:
 *
 *   light → Solarized Light on paper   (page #EEE8D5, ink #B34213)
 *   dark  → Gruvbox Material warm grey (page #141617, accent #E78A4E)
 *
 * Two token families are covered, because the Harness reads both:
 *   --dsw-alias-*   role tokens (146) — the bulk of the UI
 *   --dsw-static-*  the raw palette (82) — referenced directly by a few
 *                   plugins and by the color-mix() derived aliases
 * plus the hard-coded pieces that live outside those two layers: shiki syntax
 * colours, macOS sidebar vibrancy, focus ring, shadows and gradients.
 */

import { ELEVATION_CSS, WIDTH_CSS } from './css';
import type { PrimitivesLike, PluginContext, ReactLike } from './runtime';
import { createWidthRow } from './settings-row';
import { buildTokens } from './theme-tokens';
import type { WidthMode } from './types';
import {
  LOCALE_NS,
  WIDTH_EN,
  WIDTH_ZH,
  applyWidthMode,
  readWidthMode,
  selectWidthMode,
} from './width';

/** Must match the package name: it keys the loader entry and the token layer. */
const PLUGIN_ID = 'dsh-plugin-arixo-theme';

/** Appended to `<head>` once; torn down by the owning effect. */
function appendStyle(attribute: string, textContent: string): () => void {
  const style = document.createElement('style');
  style.setAttribute(attribute, '');
  style.textContent = textContent;
  document.head.appendChild(style);
  return () => {
    style.remove();
  };
}

window.__ModuleLoader__.load({
  id: PLUGIN_ID,

  factory(require) {
    const TOKENS = buildTokens();

    return {
      inject: ['theme', 'slots', 'locale'],

      apply(ctx: PluginContext): void {
        ctx.effect(
          () => ctx.theme.overrideTokens(PLUGIN_ID, TOKENS),
          'arixo: palette overrides',
        );

        ctx.effect(
          () => appendStyle('data-arixo-theme', ELEVATION_CSS),
          'arixo: elevation shadows',
        );

        ctx.effect(() => {
          const removeStyle = appendStyle('data-arixo-width-css', WIDTH_CSS);
          applyWidthMode(readWidthMode());
          return () => {
            removeStyle();
            document.documentElement.removeAttribute('data-arixo-width');
          };
        }, 'arixo: content width axis');

        ctx.effect(
          () => ctx.locale.register(LOCALE_NS, 'zh', WIDTH_ZH),
          'arixo: width dictionary (zh)',
        );
        ctx.effect(
          () => ctx.locale.register(LOCALE_NS, 'en', WIDTH_EN),
          'arixo: width dictionary (en)',
        );

        const React = require('react') as ReactLike;
        const primitives = require('@deepseek-ai/dsh-client-ui-primitives') as PrimitivesLike;
        const WidthRow = createWidthRow(React, primitives);

        ctx.slots.inject('settings.general.item', () =>
          ctx.slots.register(
            {
              name: 'settings.general.item',
              id: 'arixo-content-width',
              order: 13,
              locale: LOCALE_NS,
              inject: () => ({ value: readWidthMode(), onSelect: selectWidthMode }),
            },
            WidthRow,
          ),
        );
      },
    };
  },
});

export type { WidthMode };
