import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Header } from '@/components/layout/Header';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const meta = {
  title: 'Navigation/Header',
  component: Header,
  args: {
    site: mockPortfolioContent.site,
  },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ActiveWork: Story = {
  args: { activeId: 'work' },
};

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};
