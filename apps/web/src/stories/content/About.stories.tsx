import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { About } from '@/components/sections/About';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const { about, profile, experience, awards } = mockPortfolioContent;

const meta = {
  title: 'Content/About',
  component: About,
  args: { copy: about, profile, experience, awards },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof About>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** No awards yet: the group is left out. */
export const NoAwards: Story = { args: { awards: [] } };

/** Two roles fit without scrolling. */
export const ShortExperience: Story = {
  args: { experience: experience.slice(0, 2) },
};

export const Narrow: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
