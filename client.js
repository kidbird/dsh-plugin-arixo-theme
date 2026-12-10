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
window.__ModuleLoader__.load({
  id: 'dsh-plugin-arixo-theme',
  factory(require) {
    /* ---------------------------------------------------------------- roles */

    const L = {
      page: '#EEE8D5',
      card: '#FAF4E5',
      input: '#F3EDDF',
      sidebar: '#F2ECD9',
      hover: '#EFE9D7',
      cardHover: '#F4EFE1',
      raised: '#F6F1E4',
      sunk: '#E8E2D0',

      text: '#435155',
      text2: '#525E60',
      text3: '#5F6A6B',
      text4: '#7B8687',

      border1: '#EBE7D9',
      border2: '#DDDACE',
      border3: '#D4D2C6',
      border4: '#CECDC2',

      ink: '#B34213',
      fill: '#CB4B16',
      fillHover: '#B34213',
      onAccent: '#FFFFFF',

      success: '#5D6B00',
      warning: '#806300',
      danger: '#BB2A28',
      info: '#1E706A',

      eth: '#1C689E',
      usb: '#806300',
      air: '#5D6B00',
      wan: '#B34213',
    };

    const D = {
      page: '#141617',
      card: '#1C1D1C',
      input: '#20211F',
      sidebar: '#121414',
      hover: '#242422',
      cardHover: '#242422',
      raised: '#2A2B28',
      sunk: '#181917',

      text: '#D4BE98',
      text2: '#AE9C7E',
      text3: '#9C8E75',
      text4: '#7A6E59',

      border1: '#1E1E1D',
      border2: '#272724',
      border3: '#2E2C27',
      border4: '#35332D',

      ink: '#E78A4E',
      fill: '#E78A4E',
      fillHover: '#E99660',
      onAccent: '#1C1D1C',

      success: '#A9B665',
      warning: '#D8A657',
      danger: '#EA6962',
      info: '#7DAEA3',

      eth: '#7DAEA3',
      usb: '#D8A657',
      air: '#A9B665',
      wan: '#E78A4E',
    };

    /** One token, one value per colour scheme. */
    const t = (light, dark) => ({ light, dark });

    /* --------------------------------------------------------------- aliases */

    const TOKENS = {
      // surfaces
      '--dsw-alias-bg-base': t(L.page, D.page),
      '--dsw-alias-bg-layer-1': t(L.card, D.card),
      '--dsw-alias-bg-layer-2': t(L.card, D.card),
      '--dsw-alias-bg-layer-3': t(L.input, D.input),
      '--dsw-alias-bg-layer-4': t(L.raised, D.raised),
      '--dsw-alias-bg-overlay': t(L.raised, D.raised),
      '--dsw-alias-bg-module-platform': t(L.input, D.input),
      '--dsw-alias-bg-multi-select': t(L.input, D.input),
      '--dsw-alias-bg-skeleton': t('rgba(74, 60, 34, 0.06)', 'rgba(212, 190, 152, 0.08)'),
      '--dsw-alias-bg-l1': t(L.page, D.page),
      '--dsw-alias-bg-l2': t(L.card, D.card),

      // masks / scrims
      '--dsw-alias-bg-mask-1': t('rgba(74, 60, 34, 0.24)', 'rgba(0, 0, 0, 0.50)'),
      '--dsw-alias-bg-mask-2': t('rgba(74, 60, 34, 0.12)', 'rgba(0, 0, 0, 0.20)'),
      '--dsw-alias-bg-mask-3': t('rgba(74, 60, 34, 0.48)', 'rgba(0, 0, 0, 0.48)'),
      '--dsw-alias-bg-mask-photo': t('rgba(0, 0, 0, 0.88)', 'rgba(0, 0, 0, 0.88)'),
      '--dsw-alias-bg-mask-drop': t('rgba(250, 244, 229, 0.70)', 'rgba(28, 29, 28, 0.70)'),

      // borders
      '--dsw-alias-border-l1': t(L.border1, D.border1),
      '--dsw-alias-border-l2': t(L.border2, D.border2),
      '--dsw-alias-border-l3': t(L.border3, D.border3),
      '--dsw-alias-border-l4': t(L.border4, D.border4),
      '--dsw-alias-border-l2-darkmode-thin': t(L.border1, D.border1),
      '--dsw-alias-border-inverted': t('rgba(0, 0, 0, 0)', 'rgba(212, 190, 152, 0.06)'),
      '--dsw-alias-border-inverted2': t('rgba(0, 0, 0, 0)', 'rgba(212, 190, 152, 0.08)'),
      '--dsw-alias-border-selected': t(L.fill, D.fill),
      '--dsw-alias-separator-primary': t(L.border2, D.border2),

      // text
      '--dsw-alias-label-primary': t(L.text, D.text),
      '--dsw-alias-label-secondary': t(L.text2, D.text2),
      '--dsw-alias-label-tertiary': t(L.text3, D.text3),
      '--dsw-alias-label-quaternary': t(L.text4, D.text4),
      '--dsw-alias-label-caption': t(L.text3, D.text3),
      '--dsw-alias-label-dimmed': t(L.border4, D.text4),
      '--dsw-alias-label-on-color': t(L.onAccent, D.onAccent),
      '--dsw-alias-label-primary-foreground': t(L.onAccent, D.onAccent),
      // Text drawn ON TOP of a `label-primary` fill (the HARNESS wordmark badge,
      // version pills, contrast-fill remove buttons). It must be the OPPOSITE of
      // label-primary, never the same colour — otherwise the glyphs vanish into
      // the fill and the badge collapses into one solid bar.
      '--dsw-alias-label-primary-inverted': t(L.card, D.card),
      '--dsw-alias-label-primary-dimmed': t('#35434A', '#C4B394'),
      '--dsw-alias-label-primary-bluish': t(L.text, D.text),
      '--dsw-alias-label-shimmer': t('rgba(67, 81, 85, 0.30)', 'rgba(212, 190, 152, 0.45)'),
      '--dsw-alias-label-document-preview': t(L.text2, D.text2),
      '--dsw-alias-label-deep-diving': t(L.ink, D.fill),
      '--dsw-alias-label-deep-diving-shimmer': t('rgba(203, 75, 22, 0.35)', 'rgba(231, 138, 78, 0.45)'),
      '--dsw-alias-menu-icon': t(L.text2, D.text2),
      '--dsw-alias-link': t(L.ink, D.fill),

      // brand & buttons
      '--dsw-alias-brand-primary': t(L.fill, D.fill),
      '--dsw-alias-brand-primary-invert': t(L.text, D.text),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': t(L.fill, D.fill),
      '--dsw-alias-brand-text': t(L.ink, D.fill),
      '--dsw-alias-button-primary-fill': t(L.fill, D.fill),
      '--dsw-alias-button-primary-hover': t(L.fillHover, D.fillHover),
      '--dsw-alias-button-primary-dimmed': t('rgba(203, 75, 22, 0.14)', 'rgba(231, 138, 78, 0.18)'),
      '--dsw-alias-button-contrast-fill': t(L.text, D.text),
      '--dsw-alias-button-elevated-fill': t(L.card, D.raised),
      '--dsw-alias-button-floating-fill': t(L.card, D.raised),
      '--dsw-alias-button-floating-hover': t(L.hover, D.hover),
      '--dsw-alias-button-ghost-active-fill': t(L.sunk, D.raised),
      '--dsw-alias-button-ghost-active-hover': t(L.hover, D.hover),
      '--dsw-alias-button-ghost-active-border': t(L.border4, D.border4),
      '--dsw-alias-button-info-fill': t(L.info, D.info),
      '--dsw-alias-button-info-hover': t('#175C57', '#8FBDB2'),
      '--dsw-alias-button-tool-bar-fill': t('rgba(67, 81, 85, 0.50)', 'rgba(52, 51, 45, 0.60)'),
      '--dsw-alias-button-tool-bar-fill-invisible': t('rgba(67, 81, 85, 0.36)', 'rgba(52, 51, 45, 0.45)'),
      '--dsw-alias-button-tool-bar-hover': t('rgba(67, 81, 85, 0.62)', 'rgba(53, 51, 45, 0.72)'),

      // cards
      '--dsw-alias-card-fill': t(L.card, D.card),
      '--dsw-alias-card-fill-hover': t(L.cardHover, D.cardHover),
      '--dsw-alias-card-tile-fill': t('rgba(250, 244, 229, 0.50)', 'rgba(212, 190, 152, 0.05)'),
      '--dsw-alias-settings-card-fill': t(L.card, D.card),
      '--dsw-alias-settings-card-stroke': t(L.border4, D.border4),
      '--dsw-alias-fill-l1': t('rgba(74, 60, 34, 0.04)', 'rgba(212, 190, 152, 0.04)'),
      '--dsw-alias-fill-l2': t('rgba(74, 60, 34, 0.07)', 'rgba(212, 190, 152, 0.07)'),
      '--dsw-alias-fill-tsp-secondary': t('rgba(250, 244, 229, 0.60)', 'rgba(28, 29, 28, 0.60)'),

      // interaction
      '--dsw-alias-interactive-bg-hover': t('rgba(74, 60, 34, 0.06)', 'rgba(212, 190, 152, 0.08)'),
      '--dsw-alias-interactive-bg-active': t('rgba(74, 60, 34, 0.10)', 'rgba(212, 190, 152, 0.14)'),
      '--dsw-alias-interactive-bg-hover-solid': t(L.hover, D.hover),
      '--dsw-alias-interactive-bg-hover-accent': t('rgba(203, 75, 22, 0.14)', 'rgba(231, 138, 78, 0.24)'),
      '--dsw-alias-interactive-bg-hover-danger': t('rgba(187, 42, 40, 0.06)', 'rgba(234, 105, 98, 0.15)'),

      // states
      '--dsw-alias-state-business-primary': t(L.fill, D.fill),
      '--dsw-alias-state-business-tertiary': t('rgba(203, 75, 22, 0.14)', 'rgba(231, 138, 78, 0.16)'),
      '--dsw-alias-state-success-primary': t(L.success, D.success),
      '--dsw-alias-state-success-secondary': t('#6E7F0F', '#B8C77A'),
      '--dsw-alias-state-success-tertiary': t('rgba(93, 107, 0, 0.14)', 'rgba(169, 182, 101, 0.16)'),
      '--dsw-alias-state-warn-primary': t(L.warning, D.warning),
      '--dsw-alias-state-warn-secondary': t('#9A7A0A', '#E0B36C'),
      '--dsw-alias-state-warn-label': t('#6E5600', '#D8A657'),
      '--dsw-alias-state-warn-tertiary': t('rgba(128, 99, 0, 0.14)', 'rgba(216, 166, 87, 0.16)'),
      '--dsw-alias-state-error-primary': t(L.danger, D.danger),
      '--dsw-alias-state-error-secondary': t('#C63B38', '#F07C74'),
      '--dsw-alias-state-idle-primary': t(L.text3, D.text3),
      '--dsw-alias-state-done-primary': t(L.info, D.info),

      // charts / trajectory
      '--dsw-alias-chart-messages': t(L.eth, D.eth),
      '--dsw-alias-chart-system': t(L.text3, D.text3),
      '--dsw-alias-chart-tools': t(L.warning, D.warning),
      '--dsw-alias-trajectory-accent': t(L.fill, D.fill),

      // diffs
      '--dsw-alias-code-diff-added': t('rgba(93, 107, 0, 0.10)', 'rgba(169, 182, 101, 0.14)'),
      '--dsw-alias-code-diff-deleted': t('rgba(187, 42, 40, 0.09)', 'rgba(234, 105, 98, 0.14)'),
      '--dsw-alias-file-diff-added-bg': t('#E4EBD4', '#232B1D'),
      '--dsw-alias-file-diff-added-gutter': t('#EBF0DE', '#1A2116'),
      '--dsw-alias-file-diff-added-marker': t(L.success, D.success),
      '--dsw-alias-file-diff-deleted-bg': t('#F2E0DA', '#33201D'),
      '--dsw-alias-file-diff-deleted-gutter': t('#F7E9E4', '#281A18'),
      '--dsw-alias-file-diff-deleted-marker': t(L.danger, D.danger),

      // json tree
      '--dsw-alias-json-tree-hover': t('rgba(67, 81, 85, 0.04)', 'rgba(212, 190, 152, 0.05)'),
      '--dsw-alias-json-tree-icon': t(L.text3, D.text3),
      '--dsw-alias-json-tree-keyword': t(L.eth, D.eth),
      '--dsw-alias-json-tree-number': t(L.eth, D.usb),
      '--dsw-alias-json-tree-property': t(L.ink, D.fill),
      '--dsw-alias-json-tree-punctuation': t(L.text, D.text),
      '--dsw-alias-json-tree-string': t(L.danger, D.danger),

      // markdown
      '--dsw-alias-markdown-code-block': t(L.input, '#191A19'),
      '--dsw-alias-markdown-code-block-banner': t(L.sidebar, D.border1),
      '--dsw-alias-markdown-code-segment-selected': t(L.card, D.hover),
      '--dsw-alias-markdown-code-segment-unselected': t(L.sidebar, D.card),
      '--dsw-alias-markdown-inline-code': t('#F0EADB', D.hover),
      '--dsw-alias-markdown-citation': t(L.input, D.input),
      '--dsw-alias-markdown-placeholder': t('#E8E2D0', D.input),
      '--dsw-alias-markdown-tag': t('#F0EADB', D.hover),
      '--dsw-alias-turn-trigger-bg': t(L.input, 'rgba(212, 190, 152, 0.08)'),
      '--dsw-alias-turn-trigger-bg-hover': t('rgba(74, 60, 34, 0.06)', 'rgba(212, 190, 152, 0.14)'),

      // scrollbar
      '--dsw-alias-scrollbar-bg-l1': t(L.border4, D.border4),
      '--dsw-alias-scrollbar-bg-l2': t(L.border3, '#3F3C35'),
      '--dsw-alias-scrollbar-hover-l1': t('#C4C2B5', '#4A463C'),
      '--dsw-alias-scrollbar-hover-l2': t('#B9B7AB', '#55503F'),

      // floating surfaces (always the "inverted" dark card)
      '--dsw-alias-hovercard-bg': t('#3E4A4E', D.border4),
      '--dsw-alias-hovercard-label-primary': t(L.card, L.card),
      '--dsw-alias-hovercard-label-secondary': t(L.border4, D.text2),
      '--dsw-alias-hovercard-label-tertiary': t('#A9B0B1', D.text3),
      '--dsw-alias-hovercard-state-done': t('#7DAEA3', '#7DAEA3'),
      '--dsw-alias-hovercard-state-error': t('#EA6962', '#EA6962'),
      '--dsw-alias-toast-bg': t('#3E4A4E', D.border4),
      '--dsw-alias-toast-label': t(L.card, L.card),
      '--dsw-alias-toast-action': t('#E99660', D.fill),
      '--dsw-alias-tooltip-bg': t('#3E4A4E', D.border4),
      '--dsw-alias-tooltip-label': t(L.card, L.card),
      '--dsw-alias-tooltip-key-bg': t(
        'color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)',
        'color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%)',
      ),

      // illustration
      '--dsw-alias-illustration-background': t(L.input, D.input),
      '--dsw-alias-illustration-backing': t(L.border2, D.border4),
      '--dsw-alias-illustration-detail': t(L.border4, '#4A463C'),
      '--dsw-alias-illustration-surface': t(L.card, D.raised),
      '--dsw-alias-illustration-inset': t('var(--dsw-alias-illustration-surface)', 'var(--dsw-alias-illustration-backing)'),
      '--dsw-alias-illustration-shadow': t('var(--dsw-alias-illustration-surface)', 'var(--dsw-alias-illustration-backing)'),

      // switch
      '--dsw-alias-switch-thumb': t(L.card, D.text),

      // document preview
      '--dsw-alias-bg-document-preview': t(L.input, D.page),
      '--dsw-alias-bg-document-selection': t('rgba(203, 75, 22, 0.28)', 'rgba(231, 138, 78, 0.30)'),

      // feature-specific surfaces
      '--dsw-specific-sidebar-fill': t(L.sidebar, D.sidebar),
      '--dsw-specific-sidebar-nav-item-active': t(L.sunk, D.raised),
      '--dsw-specific-sidebar-nav-item-active-accent': t('rgba(203, 75, 22, 0.10)', 'rgba(231, 138, 78, 0.14)'),
      '--dsw-specific-sidebar-right-flash': t(L.fill, L.card),
      '--dsw-specific-input-major': t(L.input, D.input),
      '--dsw-specific-login-input': t(L.input, D.input),
      '--dsw-specific-selector': t(L.input, D.input),
      '--dsw-specific-tip': t(L.input, D.input),
      '--dsw-specific-guide-hero': t('#E4DECD', D.raised),
      '--dsw-specific-bubble': t(L.input, D.input),
      '--dsw-specific-bubble-highlight': t(L.card, D.raised),
      '--dsw-specific-file-upload-track': t('rgba(74, 60, 34, 0.08)', 'rgba(212, 190, 152, 0.08)'),
      '--dsw-menu-surface-fill': t('rgba(250, 244, 229, 0.72)', 'rgba(28, 29, 28, 0.68)'),
      '--dsw-alias-menu-group-header-fill': t('rgba(242, 236, 217, 0.94)', 'rgba(28, 29, 28, 0.94)'),
      '--dsw-specific-menu': t('var(--dsw-menu-surface-fill)', 'var(--dsw-menu-surface-fill)'),

      // onboarding
      '--dsw-alias-onboarding-accent': t(L.fill, D.fill),
      '--dsw-alias-onboarding-card-fill': t('rgba(250, 244, 229, 0.80)', 'rgba(28, 29, 28, 0.80)'),
      '--dsw-alias-onboarding-secondary-fill': t(L.card, D.raised),
      '--dsw-alias-onboarding-checkbox-border': t('rgba(67, 81, 85, 0.20)', 'rgba(212, 190, 152, 0.20)'),
      '--dsw-gradient-onboarding-violet-stops': t(
        '#B34213 33.102%, #E78A4E 50.954%, #F3C89B 85.326%, #B34213',
        '#8A3F14 33.102%, #E78A4E 50.954%, #F3C89B 85.326%, #8A3F14',
      ),
      '--dsw-gradient-onboarding-blue-stops': t(
        '#1C689E 18.75%, #2E8FB8 51.78%, #A8D8E8 86.252%, #1C689E',
        '#1C689E 18.75%, #2E8FB8 51.78%, #A8D8E8 86.252%, #1C689E',
      ),
      '--dsw-gradient-onboarding-cyan-stops': t(
        '#1E706A 21.154%, #2E9B90 50.954%, #A8E0DA 85.326%, #1E706A',
        '#1E706A 21.154%, #2E9B90 50.954%, #A8E0DA 85.326%, #1E706A',
      ),

      /* ------------------------------------------------------- hard-coded bits */

      // focus ring: a translucent orange would be invisible as a 2px outline,
      // so the ring carries the accent and the spec's rgba() wash is used for
      // the soft glow below.
      '--dsw-focus-ring-color': t(L.fill, D.fill),

      // shadows (warm black on paper, pure black on warm grey)
      '--dsw-shadow-lv1': t('0 2px 4px 0 rgba(74, 60, 34, 0.06)', '0 2px 4px 0 rgba(0, 0, 0, 0.40)'),
      '--dsw-shadow-lv1-blur': t('0 4px 12px 0 rgba(74, 60, 34, 0.04)', '0 4px 12px 0 rgba(0, 0, 0, 0.40)'),
      '--dsw-shadow-lv2': t(
        '0 4px 12px 0 rgba(74, 60, 34, 0.05), 0 2px 8px 0 rgba(74, 60, 34, 0.06)',
        '0 4px 12px 0 rgba(0, 0, 0, 0.40), 0 2px 8px 0 rgba(0, 0, 0, 0.45)',
      ),
      '--dsw-shadow-lv3': t(
        '0 0 1px 0 rgba(74, 60, 34, 0.20), 0 0 4px 0 rgba(74, 60, 34, 0.04), 0 12px 32px 0 rgba(74, 60, 34, 0.10)',
        '0 0 1px 0 rgba(0, 0, 0, 0.60), 0 0 4px 0 rgba(0, 0, 0, 0.40), 0 12px 32px 0 rgba(0, 0, 0, 0.55)',
      ),
      '--dsw-elevation-stroke-color': t('var(--dsw-alias-border-l4)', 'var(--dsw-alias-border-l4)'),

      // "thinking" fade gradients
      '--dsw-linear-gradient-think': t(
        'linear-gradient(180deg, #EEE8D5 20.19%, rgba(238, 232, 213, 0) 100%)',
        'linear-gradient(180deg, #141617 20.19%, rgba(20, 22, 23, 0) 100%)',
      ),
      '--dsw-linear-think-select': t(
        'linear-gradient(180deg, #F3EDDF 20.19%, rgba(243, 237, 223, 0) 100%)',
        'linear-gradient(180deg, #20211F 20.19%, rgba(32, 33, 31, 0) 100%)',
      ),

      // shiki syntax highlighting (hard-coded hex, not aliased)
      '--shiki-token-constant': t(L.eth, D.eth),
      '--shiki-token-string': t(L.success, D.success),
      '--shiki-token-comment': t(L.text4, D.text4),
      '--shiki-token-keyword': t(L.ink, D.fill),
      '--shiki-token-parameter': t(L.warning, D.warning),
      '--shiki-token-function': t(L.info, '#89B482'),
      '--shiki-token-string-expression': t('#6E7F0F', D.success),
      '--shiki-token-punctuation': t(L.text2, D.text2),
      '--shiki-token-link': t(L.eth, D.eth),

      // macOS vibrancy sidebar (darwin block; the blue/purple wash goes warm)
      '--dsw-specific-menu': t('rgba(242, 236, 217, 0.94)', 'rgba(28, 29, 28, 0.94)'),
      '--dsw-specific-sidebar-glass-collapsed-fill': t(
        'transparent',
        'var(--dsw-specific-sidebar-glass-fill)',
      ),
      '--dsw-specific-sidebar-glass-collapsed-hover': t(
        'var(--dsw-alias-interactive-bg-hover)',
        'var(--dsw-specific-sidebar-glass-hover)',
      ),
      '--dsw-specific-sidebar-glass-fill': t('rgba(250, 244, 229, 0.55)', 'rgba(212, 190, 152, 0.15)'),
      '--dsw-specific-sidebar-glass-hover': t('rgba(250, 244, 229, 0.30)', 'rgba(212, 190, 152, 0.20)'),
      '--dsw-specific-sidebar-tint': t(
        'color-mix(in srgb, var(--dsw-specific-sidebar-fill) 60%, transparent)',
        'color-mix(in srgb, var(--dsw-specific-sidebar-fill) 50%, transparent)',
      ),
      '--dsw-specific-sidebar-wash-bottom': t('rgba(203, 75, 22, 0.06)', 'rgba(231, 138, 78, 0.05)'),
      '--dsw-specific-sidebar-wash-bottom-clear': t('rgba(203, 75, 22, 0)', 'rgba(231, 138, 78, 0)'),
      '--dsw-specific-sidebar-wash-top': t('rgba(203, 75, 22, 0.07)', 'rgba(231, 138, 78, 0.06)'),
      '--dsw-specific-sidebar-wash-top-clear': t('rgba(203, 75, 22, 0)', 'rgba(231, 138, 78, 0)'),
    };

    /* --------------------------------------------------------- static palette */

    // The raw ramp. Aliases above are authoritative for roles; this layer is for
    // plugins that reference --dsw-static-* directly and for the color-mix()
    // expressions the Harness keeps from the alias layer.
    const RAMP = {
      'neutral-bluish': {
        light: {
          '00': '#FAF4E5', '50': '#F5EFE0', '55': '#F3EDDF', '60': '#F2ECD9',
          '75': '#EFE9D7', '90': '#EBE5D3', '100': '#E8E2D0', '150': '#E4DECD',
          '200': '#DFD9C7', '300': '#D4D2C6', '310': '#CECDC2', '400': '#B9B7AB',
          '500': '#9EA49F', '600': '#7B8687', '700': '#5F6A6B', '750': '#525E60',
          '800': '#4A5658', '850': '#435155', '875': '#3D4A4D', '900': '#384547',
          '950': '#334043', '1000': '#2E3A3D',
        },
        dark: {
          '00': '#FAF4E5', '50': '#F0EADB', '55': '#E8E2D0', '60': '#DFD9C7',
          '75': '#D4BE98', '90': '#C9B48F', '100': '#C0AC88', '150': '#B8A483',
          '200': '#AE9C7E', '300': '#A3936F', '310': '#9C8E75', '400': '#8A7D66',
          '500': '#7A6E59', '600': '#6A604E', '700': '#5A5244', '750': '#4A463C',
          '800': '#3F3C35', '850': '#35332D', '875': '#2A2B28', '900': '#242422',
          '950': '#1C1D1C', '1000': '#121414',
        },
      },
      neutral: {
        light: {
          '00': '#FAF4E5', '50': '#F5EFE0', '100': '#EFE9D7', '150': '#E8E2D0',
          '200': '#DFD9C7', '250': '#D8D3C1', '300': '#D4D2C6', '400': '#B9B7AB',
          '500': '#9EA49F', '550': '#8A9490', '600': '#7B8687', '700': '#5F6A6B',
          '800': '#4A5658', '850': '#435155', '900': '#334043', '1000': '#2E3A3D',
        },
        dark: {
          '00': '#FAF4E5', '50': '#F0EADB', '100': '#D4BE98', '150': '#C9B48F',
          '200': '#AE9C7E', '250': '#A3936F', '300': '#9C8E75', '400': '#8A7D66',
          '500': '#6A604E', '550': '#5A5244', '600': '#4A463C', '700': '#3F3C35',
          '800': '#35332D', '850': '#2A2B28', '900': '#20211F', '1000': '#121414',
        },
      },
      blue: {
        light: {
          '50': '#E8F0F2', '50p': '#E4EEF1', '75': '#DCE8EC', '100': '#CFE0E6',
          '300': '#A8CBD6', '400': '#7FB3C4', '450': '#5C9DB2', '500': '#1C689E',
          '600': '#185A8B', '800': '#123F63', '900': '#0F3452', '950': '#0B2740',
        },
        dark: {
          '50': '#1A2A2C', '50p': '#1A2A2C', '75': '#1E3033', '100': '#22383B',
          '300': '#3A5F63', '400': '#4E7D80', '450': '#5E8F92', '500': '#7DAEA3',
          '600': '#8FBCB2', '800': '#A8CFC6', '900': '#C0DDD6', '950': '#D5EAE5',
        },
      },
      deepseek: {
        light: {
          '50': '#FBEEE6', '100': '#F7E0D0', '200': '#F0C9AC', '300': '#E9B189',
          '400': '#DE9A6C', '450': '#D4824F', '500': '#CB4B16', '600': '#B34213',
          '700-delete': '#9A3A10', '800': '#7E3210', '900': '#6A2C10',
        },
        dark: {
          '50': '#2A211A', '100': '#33281E', '200': '#3F3123', '300': '#4D3B29',
          '400': '#6B5033', '450': '#8A6640', '500': '#E78A4E', '600': '#E99660',
          '700-delete': '#F0A876', '800': '#F5BC94', '900': '#FAD2B4',
        },
      },
      green: {
        light: {
          '100': '#E8EDD4', '400': '#8A9A2E', '500': '#5D6B00',
          '500-a08': 'rgba(93, 107, 0, 0.08)', '500-a12': 'rgba(93, 107, 0, 0.12)',
          '900': '#2A3312',
        },
        dark: {
          '100': '#E4EBC8', '400': '#B8C77A', '500': '#A9B665',
          '500-a08': 'rgba(169, 182, 101, 0.08)', '500-a12': 'rgba(169, 182, 101, 0.12)',
          '900': '#232B1D',
        },
      },
      amber: {
        light: {
          '100': '#F5EBD2', '400': '#9A7A0A', '500': '#806300',
          '600': '#6E5600', '900': '#332B14',
        },
        dark: {
          '100': '#3A3223', '400': '#D8A657', '500': '#D8A657',
          '600': '#E0B36C', '900': '#4A3D24',
        },
      },
      red: {
        light: {
          '50': '#FBEAE8', '100': '#F5D9D6', '400': '#C63B38',
          '400-a12': 'rgba(198, 59, 56, 0.12)', '500': '#BB2A28', '600': '#A32220',
          '600-a08': 'rgba(163, 34, 32, 0.08)', '900': '#4A1412',
        },
        dark: {
          '50': '#2C1A18', '100': '#3A211E', '400': '#EA6962',
          '400-a12': 'rgba(234, 105, 98, 0.12)', '500': '#EA6962', '600': '#F07C74',
          '600-a08': 'rgba(240, 124, 116, 0.08)', '900': '#4A2420',
        },
      },
      violet: {
        light: { '400': '#4E8FA8', '600': '#1E706A' },
        dark: { '400': '#7DAEA3', '600': '#A8CFC6' },
      },
    };

    for (const [family, modes] of Object.entries(RAMP)) {
      for (const [step, light] of Object.entries(modes.light)) {
        const dark = modes.dark[step];
        if (dark === undefined) continue;
        TOKENS[`--dsw-static-${family}-${step}`] = { light, dark };
      }
    }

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
    const CHART = {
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

    for (const [hue, pair] of Object.entries(CHART)) {
      TOKENS[`--color-${hue}-500`] = pair;
    }
    TOKENS['--color-slate-400'] = CHART.slate;
    TOKENS['--color-gray-400'] = CHART.gray;

    /* ------------------------------------------------ element-level shadows */

    // `--dsw-elevation-*` is redeclared on `body, body *`, so a body-level token
    // override cannot reach it. Re-declare the same selectors with warm-black
    // (light) / pure-black (dark) shadows; custom properties only.
    const ELEVATION_CSS = `
body, body * {
  --dsw-elevation-panel: var(--dsw-elevation-stroke), 0 3px 8px 0 rgba(74, 60, 34, 0.05), 0 0 16px 0 rgba(74, 60, 34, 0.04) !important;
  --dsw-elevation-prominent: var(--dsw-elevation-stroke), 0 3px 8px 0 rgba(74, 60, 34, 0.07), 0 0 20px 0 rgba(74, 60, 34, 0.09) !important;
  --dsw-elevation-soft: var(--dsw-elevation-stroke), 0 4px 16px 0 rgba(74, 60, 34, 0.05), 0 0 24px 0 rgba(74, 60, 34, 0.05) !important;
}
body[data-ds-dark-theme], body[data-ds-dark-theme] * {
  --dsw-elevation-panel: var(--dsw-elevation-stroke), 0 3px 8px 0 rgba(0, 0, 0, 0.40), 0 0 16px 0 rgba(0, 0, 0, 0.40) !important;
  --dsw-elevation-prominent: var(--dsw-elevation-stroke), 0 3px 8px 0 rgba(0, 0, 0, 0.45), 0 0 20px 0 rgba(0, 0, 0, 0.50) !important;
  --dsw-elevation-soft: var(--dsw-elevation-stroke), 0 4px 16px 0 rgba(0, 0, 0, 0.40), 0 0 24px 0 rgba(0, 0, 0, 0.40) !important;
}
`;

    /* ---------------------------------------------------------------- width */

    const LOCALE_NS = 'dsh-plugin-arixo-theme';

    /* Flat dotted dictionaries — the shape ctx.locale.register wants (the
     * locale/*.json files are nested for humans and the settings UI). */
    const WIDTH_ZH = {
      'width.title': '内容宽度',
      'width.description': '调整任务内容和输入区的最大宽度。默认保持官方宽度，更宽会减少两侧留白。',
      'width.default': '默认',
      'width.wide': '宽（+20%）',
      'width.wider': '更宽（+40%）',
    };
    const WIDTH_EN = {
      'width.title': 'Content width',
      'width.description': 'Sets the maximum width of the transcript and composer. Default keeps the stock width; wider reduces the side gutters.',
      'width.default': 'Default',
      'width.wide': 'Wide (+20%)',
      'width.wider': 'Wider (+40%)',
    };


    /* The official width axis (ConversationRoot.module.css) is
     *   --dsh-chat-content-width: var(--dsh-chat-user-width,
     *     clamp(680px, var(--dsh-conversation-column-width) * 0.64, 920px))
     * i.e. 64% of the column, hard-capped at 920px. On a typical window that
     * resolves well below the cap, so the transcript floats in a narrow
     * column with wide gutters on both sides. The scale below multiplies
     * whatever the stock formula resolves to; the drag preference stays first
     * in the fallback chain, so the width handles keep working. */
    const WIDTH_PREF_KEY = 'dsh.arixo.contentWidth';
    const WIDTH_MODES = ['default', 'wide', 'wider'];

    /* Every mode — including the stock default — widens the transcript: the
     * stock 920px ceiling is exactly what leaves the ~600px of combined
     * gutter. A mode is "keep this much gutter on each side, but never
     * exceed this ceiling". The drag preference still wins over all of it. */
    const WIDTH_CSS = `
html[data-arixo-width='default'] {
  --arixo-width-gutter: 160px;
  --arixo-width-ceiling: 1080px;
}
html[data-arixo-width='wide'] {
  --arixo-width-gutter: 110px;
  --arixo-width-ceiling: 1280px;
}
html[data-arixo-width='wider'] {
  --arixo-width-gutter: 60px;
  --arixo-width-ceiling: 1500px;
}

html[data-arixo-width] [data-conversation-content] {
  --dsh-chat-content-width: var(
    --dsh-chat-user-width,
    min(
      var(--arixo-width-ceiling, 1080px),
      max(680px, calc(var(--dsh-conversation-column-width, 0px) - 2 * var(--arixo-width-gutter, 160px)))
    )
  );
}

/* The sidebar's embedded Conversation keeps its own narrow axis. */
html[data-arixo-width] [data-sidebar-chat] [data-conversation-content] {
  --dsh-chat-content-width: min(calc(100% - 32px), 920px);
  --dsh-composer-card-max-width: min(calc(100% - 16px), 952px);
}

/* Settings row — mirrors the stock PreferenceRow so it sits flush with the
   neighbouring General rows, but styled from theme tokens. */
.arixo-set-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}
.arixo-set-rowText {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding-right: 48px;
}
.arixo-set-title {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
}
.arixo-set-desc {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}
.arixo-set-selector {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
@media (hover: hover) {
  .arixo-set-selector:hover { background: var(--dsw-alias-interactive-bg-hover); }
}
.arixo-set-chevron { flex: none; }
`;

    /** Read the persisted width mode ('default' when absent or corrupt). */
    function readWidthMode() {
      try {
        const raw = localStorage.getItem(WIDTH_PREF_KEY);
        return WIDTH_MODES.includes(raw) ? raw : 'default';
      } catch {
        return 'default';
      }
    }

    /** Publish the mode onto <html>; the CSS above keys off that attribute. */
    function applyWidthMode(mode) {
      document.documentElement.setAttribute('data-arixo-width', mode);
    }

    /** Persist a mode the user picked and make it visible immediately. */
    function selectWidthMode(mode) {
      try {
        localStorage.setItem(WIDTH_PREF_KEY, mode);
        /* An explicit pick supersedes an earlier manual drag: the drag
         * preference would otherwise shadow the new ceiling forever. */
        localStorage.removeItem('dsh.conversation.contentWidth');
      } catch {
        /* private mode / quota — the attribute below still applies this session */
      }
      applyWidthMode(mode);
      for (const el of document.querySelectorAll('[data-conversation-content]')) {
        const target = el.parentElement;
        if (target !== null) target.style.removeProperty('--dsh-chat-user-width');
      }
    }

    return {
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.theme.overrideTokens('dsh-plugin-arixo-theme', TOKENS),
          'arixo: palette overrides',
        );

        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-arixo-theme', '');
          style.textContent = ELEVATION_CSS;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        }, 'arixo: elevation shadows');

        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-arixo-width-css', '');
          style.textContent = WIDTH_CSS;
          document.head.appendChild(style);
          applyWidthMode(readWidthMode());
          return () => {
            style.remove();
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

        const React = require('react');
        const primitives = require('@deepseek-ai/dsh-client-ui-primitives');

        /* One General Settings row: title + description + a Menu selector,
         * the same shape as the stock composer/enter-behaviour row. */
        function WidthRow(props) {
          const t = props.t;
          const [open, setOpen] = React.useState(false);
          const [mode, setMode] = React.useState(props.value);
          const options = [
            { id: 'default', label: t('width.default') },
            { id: 'wide', label: t('width.wide') },
            { id: 'wider', label: t('width.wider') },
          ];
          const selected = options.find(option => option.id === mode) ?? options[0];
          return React.createElement(
            'div',
            { className: 'arixo-set-row' },
            React.createElement(
              'div',
              { className: 'arixo-set-rowText' },
              React.createElement('div', { className: 'arixo-set-title' }, t('width.title')),
              React.createElement('div', { className: 'arixo-set-desc' }, t('width.description')),
            ),
            React.createElement(primitives.Menu, {
              open,
              onClose: () => { setOpen(false); },
              items: options,
              selectedId: mode,
              onSelect: (id) => {
                setOpen(false);
                setMode(id);
                props.onSelect(id);
              },
              align: 'end',
              portal: true,
              anchor: React.createElement(
                'button',
                {
                  type: 'button',
                  className: 'arixo-set-selector',
                  'aria-haspopup': 'menu',
                  'aria-expanded': open,
                  onClick: () => { setOpen(value => !value); },
                },
                selected.label,
                React.createElement(primitives.IconChevronDownOutlineRegular, {
                  className: 'arixo-set-chevron',
                }),
              ),
            }),
          );
        }

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'arixo-content-width',
          order: 13,
          locale: LOCALE_NS,
          inject: () => ({ value: readWidthMode(), onSelect: selectWidthMode }),
        }, WidthRow));
      },
    };
  },
});
/* h2 1796840201912 */
