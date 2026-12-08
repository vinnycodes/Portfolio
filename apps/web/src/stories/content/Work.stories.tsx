import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Work } from '@/components/sections/Work';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const { work, projects } = mockPortfolioContent;

const meta = {
  title: 'Content/Work',
  component: Work,
  args: { copy: work, projects },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Work>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A project without screenshots shows the dashed placeholders. */
export const WithoutScreenshots: Story = {
  args: { projects: projects.slice(0, 1) },
};

export const LongContent: Story = {
  args: {
    copy: {
      title: 'Selected work and the long story behind it',
      intro:
        'This intentionally long introduction checks that the measure holds when reviewed copy needs more room than the reference text.',
    },
    projects: [
      {
        ...projects[1],
        title: 'A project with a much longer name than usual',
        summary:
          'A long summary that wraps over several lines to confirm the sticky details column stays readable beside the screenshot grid.',
      },
    ],
  },
};

export const NoIntro: Story = { args: { copy: { title: 'Work' } } };

export const Narrow: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
