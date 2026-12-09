import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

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

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};

/** The phone menu, open over a page so the glass has something behind it. */
export const MobileMenuOpen: Story = {
  ...Narrow,
  decorators: [
    (Story) => (
      <>
        <Story />
        <p className="prtfo-h1 p-6">
          <span className="text-violet">Background</span> you can still see
        </p>
        <div aria-hidden="true" className="mx-6 h-24 bg-pink" />
      </>
    ),
  ],
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).queryByRole('button', {
      name: 'Menu',
    });
    // Test runs ignore the viewport above, and wider screens have no menu.
    if (button) await userEvent.click(button);
  },
};

/** Opening the contact menu, then Escape closes it and restores focus. */
export const ContactMenuOpen: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: /work together/i });

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(
      canvas.getByRole('button', { name: /copy email/i })
    ).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'GitHub' })).toBeVisible();

    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
  },
};

/** The theme toggle flips <html data-theme>. */
export const ThemeToggled: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', {
      name: /toggle light and dark/i,
    });
    const before = document.documentElement.dataset.theme ?? 'light';

    await userEvent.click(toggle);
    // The View Transition applies the theme asynchronously.
    await waitFor(() =>
      expect(document.documentElement.dataset.theme).not.toBe(before)
    );

    await userEvent.click(toggle);
  },
};
