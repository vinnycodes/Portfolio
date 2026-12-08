import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Play } from '@/components/sections/Play';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const { play, sideProjects, featuredSideProject, inspiration, reading } =
  mockPortfolioContent;

const meta = {
  title: 'Content/Play',
  component: Play,
  args: { copy: play, sideProjects, featuredSideProject, inspiration, reading },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Play>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Picking a build piece presses it and shows its note. */
export const NotePicked: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const piece = canvas.getByRole('button', { name: 'Webhooks' });
    await userEvent.click(piece);
    await expect(piece).toHaveAttribute('aria-pressed', 'true');
    await expect(
      canvas.getByText(featuredSideProject.notes[1].note)
    ).toBeVisible();
  },
};

export const NoIntro: Story = { args: { copy: { title: 'Play' } } };

export const Narrow: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
