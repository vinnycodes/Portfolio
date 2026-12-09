import type { Visitor } from '@/types/content';

import { mockVisitors } from './mock/visitors';

/**
 * Recent viewers, including the current one. Mock data until the live
 * service exists; callers stay the same when it is swapped in. The live
 * service must keep to the coarse {@link Visitor} shape (country only)
 * and may pad real visits with mock ones.
 */
export async function getRecentVisitors(): Promise<Visitor[]> {
  return mockVisitors();
}
