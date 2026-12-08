import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Hero } from '@/components/sections/Hero';
import { mockPortfolioContent } from '@/data/mock/portfolio';
import { mockVisitors } from '@/data/mock/visitors';

const { profile, site } = mockPortfolioContent;

const meta = {
  title: 'Content/Hero',
  component: Hero,
  args: { profile, site, visitors: mockVisitors() },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Clicking the italic word cycles through the headline words. */
export const WordSwap: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const word = canvas.getByRole('button', {
      name: profile.headline.words[0],
    });
    await userEvent.click(word);
    await expect(word).toHaveTextContent(profile.headline.words[1]);
  },
};

/** Focusing the visitor count reveals the location list. */
export const VisitorsOpen: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const count = await canvas.findByText(/here today/i);
    count.parentElement?.focus();
    // The tooltip fades in (180ms), as in the design.
    await waitFor(() => expect(canvas.getByRole('tooltip')).toBeVisible());
  },
};

/** No recent visitors: the widget is omitted. */
export const NoVisitors: Story = { args: { visitors: [] } };

export const LongContent: Story = {
  args: {
    profile: {
      ...profile,
      headline: {
        before: 'I’m Vinny Nyamu, a',
        words: ['thoroughly over-caffeinated software engineer'],
        after: 'lost in the art of building thoughtful things for the web.',
      },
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
