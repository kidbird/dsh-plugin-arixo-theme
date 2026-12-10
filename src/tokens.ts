import type { TokenMap } from './types';
import { L, D, t } from './palette';

/* --------------------------------------------------------------- aliases */

const BASE_TOKENS: TokenMap = {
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

export { BASE_TOKENS };
