import { Instrument_Serif, Inter_Tight } from 'next/font/google';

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

export const fontVariables = `${instrumentSerif.variable} ${interTight.variable}`;
