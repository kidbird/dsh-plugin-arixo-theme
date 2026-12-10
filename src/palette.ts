import type { RolePalette, TokenPair } from './types';

/* ---------------------------------------------------------------- roles */

const L: RolePalette = {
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

const D: RolePalette = {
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
export const t = (light: string, dark: string): TokenPair => ({ light, dark });

export { L, D };
