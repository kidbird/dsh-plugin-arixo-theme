/** One design token, resolved separately for each colour scheme. */
export interface TokenPair {
  readonly light: string;
  readonly dark: string;
}

/** A `--dsw-*` custom property table handed to `theme.overrideTokens`. */
export type TokenMap = Record<string, TokenPair>;

/** The role palette: semantic names the token table is written against. */
export interface RolePalette {
  page: string;
  card: string;
  input: string;
  sidebar: string;
  hover: string;
  cardHover: string;
  raised: string;
  sunk: string;

  text: string;
  text2: string;
  text3: string;
  text4: string;

  border1: string;
  border2: string;
  border3: string;
  border4: string;

  ink: string;
  fill: string;
  fillHover: string;
  onAccent: string;

  success: string;
  warning: string;
  danger: string;
  info: string;

  eth: string;
  usb: string;
  air: string;
  wan: string;
}

/** Width of the transcript / composer column. */
export type WidthMode = 'default' | 'wide' | 'wider';

/** Dictionary handed to `locale.register` — flat dotted keys. */
export type LocaleDict = Record<string, string>;
