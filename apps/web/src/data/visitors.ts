import type { Visitor } from '@/types/content';

import { mockVisitors } from './mock/visitors';

/**
 * Visitors from the last 24 hours, including the current viewer.
 * Mock data until the live visitor service exists; callers stay the same
 * when it is swapped in.
 */
export async function getRecentVisitors(): Promise<Visitor[]> {
  return mockVisitors();
}
