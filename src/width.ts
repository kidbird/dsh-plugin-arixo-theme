import type { LocaleDict, WidthMode } from './types';

export const LOCALE_NS = 'dsh-plugin-arixo-theme';

/* Flat dotted dictionaries — the shape ctx.locale.register wants (the
 * locale/*.json files are nested for humans and the settings UI). */
export const WIDTH_ZH: LocaleDict = {
  'width.title': '内容宽度',
  'width.description': '调整任务内容和输入区的最大宽度。默认保持官方宽度，更宽会减少两侧留白。',
  'width.default': '默认',
  'width.wide': '宽（+20%）',
  'width.wider': '更宽（+40%）',
};

export const WIDTH_EN: LocaleDict = {
  'width.title': 'Content width',
  'width.description':
    'Sets the maximum width of the transcript and composer. Default keeps the stock width; wider reduces the side gutters.',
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
export const WIDTH_PREF_KEY = 'dsh.arixo.contentWidth';

export const WIDTH_MODES: readonly WidthMode[] = ['default', 'wide', 'wider'];

/** The user's persisted choice, or `default` when unset / unavailable. */
export function readWidthMode(): WidthMode {
  try {
    const raw = localStorage.getItem(WIDTH_PREF_KEY);
    return WIDTH_MODES.find(mode => mode === raw) ?? 'default';
  } catch {
    return 'default';
  }
}

/** Publish the mode onto <html>; the CSS above keys off that attribute. */
export function applyWidthMode(mode: WidthMode): void {
  document.documentElement.setAttribute('data-arixo-width', mode);
}

/** Persist a mode the user picked and make it visible immediately. */
export function selectWidthMode(mode: WidthMode): void {
  try {
    localStorage.setItem(WIDTH_PREF_KEY, mode);
    /* An explicit pick supersedes an earlier manual drag: the drag
     * preference would otherwise shadow the new ceiling forever. */
    localStorage.removeItem('dsh.conversation.contentWidth');
  } catch {
    /* private mode / quota — the attribute below still applies this session */
  }
  applyWidthMode(mode);
  for (const el of document.querySelectorAll<HTMLElement>('[data-conversation-content]')) {
    const target = el.parentElement;
    if (target !== null) target.style.removeProperty('--dsh-chat-user-width');
  }
}
