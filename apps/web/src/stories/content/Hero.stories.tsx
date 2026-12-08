import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Hero } from '@/components/sections/Hero';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const meta = {
  title: 'Content/Hero',
  component: Hero,
  args: {
    profile: mockPortfolioContent.profile,
    site: mockPortfolioContent.site,
  },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongContent: Story = {
  args: {
    profile: {
      ...mockPortfolioContent.profile,
      headline:
        'Lost in the art of building thoughtful digital experiences that make ambitious ideas feel clear.',
      introduction:
        'This intentionally long supporting paragraph verifies that the composition remains readable when reviewed content needs more room than the ideal reference copy.',
    },
  },
};

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};
