import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Footer } from '@/components/layout/Footer';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const meta = {
  title: 'Content/Footer',
  component: Footer,
  args: { site: mockPortfolioContent.site },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};
