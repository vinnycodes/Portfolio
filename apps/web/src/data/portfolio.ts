import type { PortfolioContent } from '@/types/content';

import { mockPortfolioContent } from './mock/portfolio';

export async function getPortfolioContent(): Promise<PortfolioContent> {
  return mockPortfolioContent;
}
