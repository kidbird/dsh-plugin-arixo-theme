/**
 * Stylesheet payloads injected by the plugin.
 *
 * Kept as plain template literals (no interpolation, no runtime CSS-in-JS) so
 * the exact bytes that reach the document are reviewable in the source. Both
 * blocks are scoped under `body` / `html[data-arixo-width]` and only ever touch
 * arixo-owned properties, so they can be appended to `<head>` unconditionally.
 */

/** Elevation is theme data: shadows are warm-black on paper, pure black on dark. */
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

/** The content-width axis; `width.ts` selects the mode, this shapes it. */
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

export { ELEVATION_CSS, WIDTH_CSS };
