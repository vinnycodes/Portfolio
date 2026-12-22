import {
  Anton,
  Host_Grotesk,
  Instrument_Serif,
  Inter_Tight,
} from 'next/font/google';

export const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-serif',
});

export const interTight = Inter_Tight({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter-tight',
});

/**
 * The StevensNotes demo's faces, after steven.com: Anton for its poster
 * headings and numbers, Host Grotesk for the rest. Not preloaded; the demo
 * sits far down the page.
 */
export const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-anton',
});

export const hostGrotesk = Host_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-host-grotesk',
});

export const fontVariables = [instrumentSerif, interTight, anton, hostGrotesk]
  .map((font) => font.variable)
  .join(' ');
