import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Footer } from '@/components/layout/Footer';
import { mockPortfolioContent } from '@/data/mock/portfolio';

const meta = {
  title: 'Content/Footer',
  component: Footer,
  args: { site: mockPortfolioContent.site, faq: mockPortfolioContent.faq },
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const { entries, fallback } = mockPortfolioContent.faq;

/** A suggested question adds its answer to the log and goes away. */
export const SuggestionAnswered: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: entries[0].question })
    );
    // Answers fade in.
    const answer = await canvas.findByText(entries[0].answer);
    await waitFor(() => expect(answer).toBeVisible());
    // It's answered, so it's no longer on offer.
    await expect(
      canvas.queryByRole('button', { name: entries[0].question })
    ).not.toBeInTheDocument();
  },
};

/** A typed question with no entry gets the fallback; newest is on top. */
export const TypedQuestion: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Ask a question' });
    await userEvent.type(input, entries[1].question.toUpperCase());
    await userEvent.click(canvas.getByRole('button', { name: 'Ask' }));
    await userEvent.type(input, 'Do you like coffee?{Enter}');
    const answer = await canvas.findByText(fallback);
    await waitFor(() => expect(answer).toBeVisible());
    await expect(canvas.getByText(entries[1].answer)).toBeVisible();
    await expect(input).toHaveValue('');
  },
};

/** No entries: only the form shows, and every question gets the fallback. */
export const NoEntries: Story = {
  args: { faq: { ...mockPortfolioContent.faq, entries: [] } },
};

export const Narrow: Story = {
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
};
