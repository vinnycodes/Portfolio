import type { Visitor } from '@/types/content';

type Sample = Omit<Visitor, 'id' | 'isExample'>;

/** Sample viewers (design: EX, six picked from the example pool). */
const samples: Sample[] = [
  { kind: 'bot', source: 'facebook', countryCode: 'US', avatarSeed: 12_877 },
  { kind: 'bot', source: 'meta', countryCode: 'US', avatarSeed: 90_455 },
  { kind: 'person', source: 'chatgpt', countryCode: 'US', avatarSeed: 3_302 },
  { kind: 'person', source: 'claude', countryCode: 'GB', avatarSeed: 66_019 },
  { kind: 'person', countryCode: 'JP', avatarSeed: 24_571 },
  { kind: 'person', countryCode: 'BR', avatarSeed: 81_946 },
];

/**
 * Stand-in for the live viewer service: the current viewer and a few
 * stand-ins for other live viewers, then sample viewers that pad the row.
 * Samples are labelled as not real traffic and left out of the count.
 *
 * @see data/visitors.ts — the boundary the live service will replace
 */
export function mockVisitors(): Visitor[] {
  return [
    {
      id: 'you',
      kind: 'person',
      countryCode: 'US',
      avatarSeed: 41_207,
      isCurrent: true,
    },
    {
      id: 'live-1',
      kind: 'person',
      source: 'linkedin',
      countryCode: 'KE',
      avatarSeed: 7_310,
    },
    { id: 'live-2', kind: 'person', countryCode: 'IT', avatarSeed: 58_114 },
    {
      id: 'live-3',
      kind: 'bot',
      source: 'google',
      countryCode: 'US',
      avatarSeed: 0,
    },
    ...samples.map((sample, index) => ({
      ...sample,
      id: `example-${index + 1}`,
      isExample: true,
    })),
  ];
}
