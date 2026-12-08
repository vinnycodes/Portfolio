import type { Visitor } from '@/types/content';

const HOUR = 60 * 60 * 1000;

/**
 * Stand-in for the visitor service: recent visits relative to `now`, the
 * first being the current viewer.
 */
export function mockVisitors(now = Date.now()): Visitor[] {
  const at = (hoursAgo: number) =>
    new Date(now - hoursAgo * HOUR).toISOString();
  return [
    {
      id: 'v1',
      location: 'Los Angeles, CA',
      countryCode: 'US',
      lastSeen: at(0),
      isCurrent: true,
    },
    { id: 'v2', location: 'London', countryCode: 'GB', lastSeen: at(0.4) },
    { id: 'v3', location: 'Nairobi', countryCode: 'KE', lastSeen: at(3) },
    { id: 'v4', location: 'Toronto, ON', countryCode: 'CA', lastSeen: at(9) },
    { id: 'v5', location: 'Berlin', countryCode: 'DE', lastSeen: at(20) },
  ];
}
