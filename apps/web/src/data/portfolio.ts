import { cache } from 'react';

import type { PortfolioContent } from '@/types/content';

import { mockPortfolioContent } from './mock/portfolio';

export const getPortfolioContent = cache(
  async (): Promise<PortfolioContent> => {
    return mockPortfolioContent;
  }
);
